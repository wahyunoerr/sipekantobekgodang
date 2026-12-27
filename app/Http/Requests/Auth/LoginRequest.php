<?php

namespace App\Http\Requests\Auth;

use App\Models\User;
use Illuminate\Auth\Events\Lockout;
use Illuminate\Contracts\Validation\Rule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class LoginRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Prepare input fields before validation.
     */
    protected function prepareForValidation(): void
    {
        $updates = [];

        foreach (['nik', 'email', 'identifier'] as $field) {
            if ($this->has($field) && is_string($this->input($field))) {
                $trimmed = trim($this->input($field));
                $updates[$field] = $trimmed === ''
                    ? null
                    : ($field === 'email' ? mb_strtolower($trimmed) : $trimmed);
            }
        }

        if ($updates !== []) {
            $this->merge($updates);
        }
    }

    /**
     * Resolve login mode, normalized identifier, and validation error key.
     *
     * @return array{mode: 'nik'|'email', identifier: string, errorKey: 'nik'|'email'|'identifier'}
     */
    public function resolveLoginModeAndIdentifier(): array
    {
        $loginType = $this->input('login_type');
        $nikInput = is_string($this->input('nik')) ? trim($this->input('nik')) : '';
        $emailInput = is_string($this->input('email')) ? trim($this->input('email')) : '';
        $identifierInput = is_string($this->input('identifier')) ? trim($this->input('identifier')) : '';

        if ($loginType === 'nik') {
            if ($nikInput !== '') {
                return ['mode' => 'nik', 'identifier' => $nikInput, 'errorKey' => 'nik'];
            }

            if ($identifierInput !== '') {
                return ['mode' => 'nik', 'identifier' => $identifierInput, 'errorKey' => 'identifier'];
            }

            if ($emailInput !== '') {
                return ['mode' => 'nik', 'identifier' => $emailInput, 'errorKey' => 'email'];
            }

            $errorKey = $this->has('identifier') && ! $this->has('nik') ? 'identifier' : 'nik';

            return ['mode' => 'nik', 'identifier' => '', 'errorKey' => $errorKey];
        }

        if ($loginType === 'email') {
            if ($emailInput !== '') {
                return ['mode' => 'email', 'identifier' => mb_strtolower($emailInput), 'errorKey' => 'email'];
            }

            if ($identifierInput !== '') {
                return ['mode' => 'email', 'identifier' => mb_strtolower($identifierInput), 'errorKey' => 'identifier'];
            }

            $errorKey = $this->has('identifier') && ! $this->has('email') ? 'identifier' : 'email';

            return ['mode' => 'email', 'identifier' => '', 'errorKey' => $errorKey];
        }

        if ($nikInput !== '' && $emailInput === '') {
            return ['mode' => 'nik', 'identifier' => $nikInput, 'errorKey' => 'nik'];
        }

        if ($identifierInput !== '') {
            if (preg_match('/\A\d{16}\z/', $identifierInput) === 1) {
                return ['mode' => 'nik', 'identifier' => $identifierInput, 'errorKey' => 'identifier'];
            }

            return ['mode' => 'email', 'identifier' => mb_strtolower($identifierInput), 'errorKey' => 'identifier'];
        }

        $errorKey = $this->has('identifier') && ! $this->has('email') ? 'identifier' : 'email';

        return ['mode' => 'email', 'identifier' => mb_strtolower($emailInput), 'errorKey' => $errorKey];
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, Rule|array|string>
     */
    public function rules(): array
    {
        $resolved = $this->resolveLoginModeAndIdentifier();
        $errorKey = $resolved['errorKey'];

        $rules = [
            'login_type' => ['sometimes', 'string', 'in:nik,email'],
            'nik' => ['nullable', 'string'],
            'email' => ['nullable', 'string'],
            'identifier' => ['nullable', 'string'],
            'password' => ['required', 'string'],
        ];

        $rules[$errorKey] = $resolved['mode'] === 'nik'
            ? ['required', 'string', 'regex:/\A\d{16}\z/']
            : ['required', 'string', 'email'];

        return $rules;
    }

    /**
     * Get custom messages for validator errors.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        $mode = $this->resolveLoginModeAndIdentifier()['mode'];

        return [
            'login_type.in' => 'Metode masuk tidak valid.',
            'nik.required' => 'NIK wajib diisi.',
            'nik.string' => 'NIK harus berupa teks.',
            'nik.regex' => 'NIK harus terdiri dari 16 angka.',
            'email.required' => 'Alamat email wajib diisi.',
            'email.string' => 'Alamat email harus berupa teks.',
            'email.email' => 'Format alamat email tidak valid.',
            'email.regex' => 'NIK harus terdiri dari 16 angka.',
            'identifier.required' => $mode === 'nik' ? 'NIK wajib diisi.' : 'NIK atau alamat email wajib diisi.',
            'identifier.string' => 'NIK atau alamat email harus berupa teks.',
            'identifier.regex' => 'NIK harus terdiri dari 16 angka.',
            'identifier.email' => 'Format alamat email tidak valid.',
            'password.required' => 'Kata sandi wajib diisi.',
            'password.string' => 'Kata sandi harus berupa teks.',
        ];
    }

    /**
     * Attempt to authenticate the request's credentials.
     *
     * @throws ValidationException
     */
    public function authenticate(): void
    {
        $this->ensureIsNotRateLimited();

        ['mode' => $mode, 'identifier' => $identifier, 'errorKey' => $errorKey] = $this->resolveLoginModeAndIdentifier();
        $password = (string) $this->input('password');
        $remember = $this->boolean('remember');

        $authenticated = $mode === 'nik'
            ? Auth::attemptWhen(
                ['nik' => $identifier, 'password' => $password],
                fn (User $user): bool => ! $user->hasRole('admin'),
                $remember,
            )
            : Auth::attemptWhen(
                ['email' => $identifier, 'password' => $password],
                fn (User $user): bool => $user->hasRole('admin'),
                $remember,
            );

        if (! $authenticated) {
            RateLimiter::hit($this->throttleKey());
            RateLimiter::hit($this->identifierThrottleKey());

            throw ValidationException::withMessages([
                $errorKey => trans('auth.failed'),
            ]);
        }

        RateLimiter::clear($this->throttleKey());
        RateLimiter::clear($this->identifierThrottleKey());
    }

    /**
     * Ensure the login request is not rate limited.
     *
     * @throws ValidationException
     */
    public function ensureIsNotRateLimited(): void
    {
        $ipKey = $this->throttleKey();
        $identifierKey = $this->identifierThrottleKey();

        $tooManyPerIp = RateLimiter::tooManyAttempts($ipKey, 5);
        $tooManyPerIdentifier = RateLimiter::tooManyAttempts($identifierKey, 10);

        if (! $tooManyPerIp && ! $tooManyPerIdentifier) {
            return;
        }

        event(new Lockout($this));

        $seconds = max(
            $tooManyPerIp ? RateLimiter::availableIn($ipKey) : 0,
            $tooManyPerIdentifier ? RateLimiter::availableIn($identifierKey) : 0,
        );
        $errorKey = $this->resolveLoginModeAndIdentifier()['errorKey'];

        throw ValidationException::withMessages([
            $errorKey => trans('auth.throttle', [
                'seconds' => $seconds,
                'minutes' => ceil($seconds / 60),
            ]),
        ]);
    }

    /**
     * Get the IP-scoped rate limiting throttle key for the request.
     */
    public function throttleKey(): string
    {
        $identifier = $this->resolveLoginModeAndIdentifier()['identifier'];

        return Str::transliterate($identifier.'|'.$this->ip());
    }

    /**
     * Get the identifier-scoped rate limiting throttle key for the request.
     */
    public function identifierThrottleKey(): string
    {
        $identifier = $this->resolveLoginModeAndIdentifier()['identifier'];

        return Str::transliterate('login-id:'.$identifier);
    }
}
