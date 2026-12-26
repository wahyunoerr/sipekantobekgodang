<?php

namespace App\Http\Requests;

use App\Models\JenisSurat;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class JenisSuratRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return $this->user()?->hasRole('admin') ?? false;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $letterType = $this->route('letterType');
        $letterTypeId = $letterType instanceof JenisSurat ? $letterType->id : $letterType;

        return [
            'name' => ['required', 'string', 'max:255', Rule::unique('jenis_surats', 'name')->ignore($letterTypeId)],
            'form_id' => ['required', 'integer', 'exists:jenis_forms,id'],
            'persyaratan_ids' => ['nullable', 'array'],
            'persyaratan_ids.*' => ['integer', 'distinct', 'exists:persyaratans,id'],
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
            'name.required' => 'Nama jenis surat wajib diisi.',
            'name.string' => 'Nama jenis surat harus berupa teks.',
            'name.max' => 'Nama jenis surat maksimal 255 karakter.',
            'name.unique' => 'Nama jenis surat sudah digunakan.',
            'form_id.required' => 'Form wajib diisi.',
            'form_id.exists' => 'Form tidak valid.',
            'persyaratan_ids.array' => 'Daftar persyaratan tidak sesuai format.',
            'persyaratan_ids.*.integer' => 'Persyaratan tidak valid.',
            'persyaratan_ids.*.distinct' => 'Persyaratan tidak boleh duplikat.',
            'persyaratan_ids.*.exists' => 'Persyaratan yang dipilih tidak tersedia.',
        ];
    }
}
