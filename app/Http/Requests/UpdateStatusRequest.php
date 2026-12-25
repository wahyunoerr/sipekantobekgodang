<?php

namespace App\Http\Requests;

use App\Models\PengajuanSurat;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Validator as ValidatorFacade;
use Illuminate\Validation\Validator;

class UpdateStatusRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->hasRole('admin') ?? false;
    }

    public function rules(): array
    {
        return [
            'status' => ['required', 'string', 'in:processing,approved,rejected'],
            'catatan_admin' => ['nullable', 'required_if:status,rejected', 'string', 'max:2000'],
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
            'status.required' => 'Status wajib diisi.',
            'status.string' => 'Status harus berupa teks.',
            'status.in' => 'Status tidak valid.',
            'catatan_admin.required_if' => 'Alasan penolakan wajib diisi saat status ditolak.',
            'catatan_admin.max' => 'Catatan admin tidak boleh lebih dari 2000 karakter.',
        ];
    }

    /**
     * Add validation that depends on the target status and current application state.
     *
     * @return array<int, \Closure>
     */
    public function after(): array
    {
        return [
            function (Validator $validator): void {
                $application = $this->route('pengajuan');
                if (! $application instanceof PengajuanSurat || $validator->errors()->has('status')) {
                    return;
                }

                foreach ($this->stateValidationErrors($application, (string) $this->input('status')) as $field => $message) {
                    $validator->errors()->add($field, $message);
                }
            },
        ];
    }

    /**
     * Validate workflow invariants against the supplied, current application state.
     *
     * @return array<string, string>
     */
    public function stateValidationErrors(PengajuanSurat $application, string $newStatus): array
    {
        $errors = [];
        $allowedTransitions = [
            'submitted' => ['processing'],
            'processing' => ['approved', 'rejected'],
        ];
        $currentStatus = $application->status;

        if (! in_array($newStatus, $allowedTransitions[$currentStatus] ?? [], true)) {
            $errors['status'] = "Tidak dapat mengubah status dari {$currentStatus} ke {$newStatus}.";
        }

        if ($newStatus !== 'approved') {
            return $errors;
        }

        $applicantData = $application->data_pemohon ?? [];
        if (! is_array($applicantData)) {
            $errors['data_pemohon'] = 'Data pemohon belum lengkap atau tidak valid.';

            return $errors;
        }

        $requiredFields = [
            'nama' => ['required', 'string', 'max:255'],
            'nik' => ['required', 'digits:16'],
            'nokk' => ['required', 'digits:16'],
            'alamat' => ['required', 'string', 'max:2000'],
            'jenis_kelamin' => ['required', 'in:L,P'],
            'tempat_lahir' => ['required', 'string', 'max:255'],
            'tanggal_lahir' => ['required', 'date_format:Y-m-d', 'before_or_equal:today'],
            'agama' => ['required', 'string', 'max:100'],
            'pekerjaan' => ['required', 'string', 'max:255'],
            'tujuan_surat' => ['required', 'string', 'max:2000'],
        ];

        $dataValidator = ValidatorFacade::make(
            ['data_pemohon' => $applicantData],
            collect($requiredFields)
                ->mapWithKeys(fn (array $rules, string $field): array => ["data_pemohon.{$field}" => $rules])
                ->all(),
        );

        foreach (array_keys($dataValidator->errors()->messages()) as $field) {
            $errors[$field] = 'Data pemohon belum lengkap atau tidak valid.';
        }

        return $errors;
    }
}
