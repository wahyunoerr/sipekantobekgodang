<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class UploadResultDocumentRequest extends FormRequest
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
        return [
            'hasil_surat' => ['required', 'file', 'mimes:pdf', 'max:5120'],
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
            'hasil_surat.required' => 'Berkas surat hasil wajib dipilih.',
            'hasil_surat.file' => 'Surat hasil harus berupa file yang valid.',
            'hasil_surat.mimes' => 'Surat hasil harus berformat PDF.',
            'hasil_surat.max' => 'Ukuran berkas surat hasil maksimal 5 MB.',
        ];
    }
}
