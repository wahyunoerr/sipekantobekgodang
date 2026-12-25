<?php

namespace App\Http\Requests;

use App\Models\JenisForm;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class JenisFormRequest extends FormRequest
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
        $formType = $this->route('formType');
        $formTypeId = $formType instanceof JenisForm ? $formType->id : $formType;

        return [
            'name' => ['required', 'string', 'max:100', Rule::unique('jenis_forms', 'name')->ignore($formTypeId)],
        ];
    }

    /**
     * Get the custom validation messages that apply to the request.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'name.required' => 'Nama wajib diisi.',
            'name.string' => 'Nama harus berupa teks.',
            'name.max' => 'Nama tidak boleh lebih dari 100 karakter.',
            'name.unique' => 'Nama jenis form sudah terdaftar.',
        ];
    }
}
