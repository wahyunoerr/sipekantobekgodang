<?php

namespace App\Http\Requests;

use App\Models\PengajuanSurat;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Validator as ValidatorFacade;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Validator;

class UpdateStatusRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->hasRole('admin') ?? false;
    }

    public function rules(): array
    {
        $allowedTargets = array_values(array_unique(array_merge(...array_values(PengajuanSurat::ALLOWED_TRANSITIONS))));

        return [
            'status' => ['required', 'string', Rule::in($allowedTargets)],
            'catatan_admin' => [
                'nullable',
                Rule::requiredIf(fn (): bool => in_array($this->input('status'), [
                    PengajuanSurat::STATUS_REJECTED,
                    PengajuanSurat::STATUS_REVISION,
                ], true)),
                'string',
                'max:2000',
            ],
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
            'catatan_admin.required' => 'Catatan admin wajib diisi saat status ditolak atau diminta revisi.',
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
        $currentStatus = $application->status;

        if (! in_array($newStatus, PengajuanSurat::ALLOWED_TRANSITIONS[$currentStatus] ?? [], true)) {
            $currentLabel = PengajuanSurat::labelForStatus($currentStatus);
            $newLabel = PengajuanSurat::labelForStatus($newStatus);
            $errors['status'] = "Tidak dapat mengubah status dari {$currentLabel} ke {$newLabel}.";
        }

        if ($newStatus !== PengajuanSurat::STATUS_APPROVED) {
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

        $application->loadMissing('jenisSurat.persyaratans', 'berkas');
        $requiredRequirements = $application->jenisSurat?->persyaratans ?? collect();
        $uploadedRequirementIds = $application->berkas->pluck('persyaratan_id');

        $missingRequirements = $requiredRequirements
            ->whereNotIn('id', $uploadedRequirementIds)
            ->pluck('name')
            ->values()
            ->all();

        if ($missingRequirements !== []) {
            $errors['berkas'] = 'Persyaratan wajib berikut belum dilengkapi: '.implode(', ', $missingRequirements);
        }

        return $errors;
    }
}
