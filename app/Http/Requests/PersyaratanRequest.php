<?php

namespace App\Http\Requests;

use App\Models\Persyaratan;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class PersyaratanRequest extends FormRequest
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
        $requirement = $this->route('requirement');
        $requirementId = $requirement instanceof Persyaratan ? $requirement->id : $requirement;

        return [
            'name' => ['required', 'string', 'max:100', Rule::unique('persyaratans', 'name')->ignore($requirementId)],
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
            'name.required' => 'Nama persyaratan wajib diisi.',
            'name.string' => 'Nama persyaratan harus berupa teks.',
            'name.max' => 'Nama persyaratan maksimal 100 karakter.',
            'name.unique' => 'Nama persyaratan sudah terdaftar.',
        ];
    }
}
