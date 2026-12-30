<?php

namespace App\Http\Requests\Auth;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules;

class RegisterRequest extends FormRequest
{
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

        if ($this->has('nik') && is_string($this->input('nik'))) {
            $updates['nik'] = trim($this->input('nik'));
        }

        if ($this->has('nokk') && is_string($this->input('nokk'))) {
            $updates['nokk'] = trim($this->input('nokk'));
        }

        if ($this->has('email') && is_string($this->input('email'))) {
            $normalizedEmail = trim($this->input('email'));
            $updates['email'] = $normalizedEmail === '' ? null : mb_strtolower($normalizedEmail);
        }

        if ($updates !== []) {
            $this->merge($updates);
        }
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:255'],
            'nik' => ['required', 'string', 'regex:/\A\d{16}\z/', Rule::unique('users', 'nik')],
            'email' => ['nullable', 'string', 'lowercase', 'email', 'max:255', Rule::unique('users', 'email')],
            'password' => ['required', 'confirmed', Rules\Password::defaults()],
            'nokk' => ['required', 'digits:16'],
        ];
    }

    /**
     * Get custom messages for validator errors.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'name.required' => 'Nama lengkap wajib diisi.',
            'name.string' => 'Nama lengkap harus berupa teks.',
            'name.max' => 'Nama lengkap tidak boleh lebih dari 255 karakter.',
            'nik.required' => 'NIK wajib diisi.',
            'nik.string' => 'NIK harus berupa teks.',
            'nik.regex' => 'NIK harus terdiri dari 16 angka.',
            'nik.unique' => 'NIK sudah terdaftar.',
            'email.string' => 'Alamat email harus berupa teks.',
            'email.lowercase' => 'Alamat email harus menggunakan huruf kecil.',
            'email.email' => 'Format alamat email tidak valid.',
            'email.max' => 'Alamat email tidak boleh lebih dari 255 karakter.',
            'email.unique' => 'Alamat email sudah terdaftar.',
            'password.required' => 'Kata sandi wajib diisi.',
            'password.confirmed' => 'Konfirmasi kata sandi tidak cocok.',
            'nokk.required' => 'Nomor KK wajib diisi.',
            'nokk.digits' => 'Nomor KK harus terdiri dari 16 digit.',
        ];
    }
}
