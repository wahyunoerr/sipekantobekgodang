<?php

namespace App\Http\Requests;

use App\Models\User;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UserRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return $this->user()?->hasRole('admin') ?? false;
    }

    /**
     * Prepare input fields before validation.
     */
    protected function prepareForValidation(): void
    {
        $updates = [];

        if ($this->has('email') && is_string($this->input('email'))) {
            $normalizedEmail = trim($this->input('email'));
            $updates['email'] = $normalizedEmail === '' ? null : mb_strtolower($normalizedEmail);
        }

        if ($this->has('nik') && is_string($this->input('nik'))) {
            $normalizedNik = trim($this->input('nik'));
            $updates['nik'] = $normalizedNik === '' ? null : $normalizedNik;
        }

        if ($updates !== []) {
            $this->merge($updates);
        }
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $targetUser = $this->route('uuid')
            ? User::query()->where('uuid', $this->route('uuid'))->first(['id', 'nik'])
            : null;
        $userId = $targetUser?->id;
        $biodataRequirement = $this->isMethod('post') ? 'required' : 'nullable';
        $isAdminRole = $this->input('role') === 'admin';
        $hasExistingNik = $targetUser !== null && filled($targetUser->nik);
        $hasEmail = filled($this->input('email'));
        $nikRequirement = (! $isAdminRole && ! $hasEmail && (! $hasExistingNik || $this->exists('nik')))
            ? 'required_without:email'
            : $biodataRequirement;

        return [
            'name' => 'required|string|max:255',
            'email' => [
                $isAdminRole ? 'required' : 'nullable',
                'email',
                'string',
                'max:255',
                Rule::unique('users', 'email')->ignore($userId),
            ],
            'password' => [$this->isMethod('post') ? 'required' : 'nullable', 'string', 'min:8'],
            'role' => 'required|string|exists:roles,name',
            'nik' => [$nikRequirement, 'digits:16', Rule::unique('users', 'nik')->ignore($userId)],
            'nokk' => [$biodataRequirement, 'digits:16'],
            'alamat' => [$biodataRequirement, 'string'],
            'foto' => 'nullable|string',
            'jenis_kelamin' => [$biodataRequirement, 'in:L,P'],
            'fotocopy_kk' => 'nullable|string',
            'fotocopy_ktp' => 'nullable|string',
            'tempat_lahir' => [$biodataRequirement, 'string'],
            'tanggal_lahir' => [$biodataRequirement, 'date', 'before_or_equal:today'],
            'agama' => [$biodataRequirement, 'string'],
            'pekerjaan' => [$biodataRequirement, 'string'],
        ];
    }

    /**
     * Get the validation messages that apply to the request.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'name.required' => 'Nama wajib diisi.',
            'name.string' => 'Nama harus berupa teks.',
            'name.max' => 'Nama tidak boleh lebih dari 255 karakter.',
            'email.required' => 'Email wajib diisi untuk akun admin.',
            'email.email' => 'Email tidak valid.',
            'email.string' => 'Email harus berupa teks.',
            'email.max' => 'Email tidak boleh lebih dari 255 karakter.',
            'email.unique' => 'Email sudah terdaftar.',
            'password.required' => 'Password wajib diisi.',
            'password.string' => 'Password harus berupa teks.',
            'password.min' => 'Password minimal 8 karakter.',
            'role.required' => 'Peran wajib diisi.',
            'role.string' => 'Peran harus berupa teks.',
            'role.exists' => 'Peran tidak valid.',
            'nik.required' => 'NIK wajib diisi.',
            'nik.required_without' => 'NIK wajib diisi apabila alamat email dikosongkan.',
            'nik.digits' => 'NIK harus terdiri dari 16 angka.',
            'nik.unique' => 'NIK sudah terdaftar.',
            'nokk.required' => 'No KK wajib diisi.',
            'nokk.digits' => 'No KK harus terdiri dari 16 angka.',
            'alamat.required' => 'Alamat wajib diisi.',
            'alamat.string' => 'Alamat harus berupa teks.',
            'foto.string' => 'Foto harus berupa teks.',
            'jenis_kelamin.required' => 'Jenis kelamin wajib diisi.',
            'jenis_kelamin.in' => 'Jenis kelamin tidak valid.',
            'fotocopy_kk.string' => 'Fotocopy KK harus berupa teks.',
            'fotocopy_ktp.string' => 'Fotocopy KTP harus berupa teks.',
            'tempat_lahir.required' => 'Tempat lahir wajib diisi.',
            'tempat_lahir.string' => 'Tempat lahir harus berupa teks.',
            'tanggal_lahir.required' => 'Tanggal lahir wajib diisi.',
            'tanggal_lahir.date' => 'Tanggal lahir tidak valid.',
            'tanggal_lahir.before_or_equal' => 'Tanggal lahir tidak boleh melebihi hari ini.',
            'agama.required' => 'Agama wajib diisi.',
            'agama.string' => 'Agama harus berupa teks.',
            'pekerjaan.required' => 'Pekerjaan wajib diisi.',
            'pekerjaan.string' => 'Pekerjaan harus berupa teks.',
        ];
    }
}
