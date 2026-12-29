<?php

namespace App\Http\Requests;

use App\Models\JenisSurat;
use App\Models\PengajuanSurat;
use App\Support\SuratTemplateRegistry;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Validator;

class PengajuanSuratRequest extends FormRequest
{
    private const APPLICANT_DATA_KEYS = [
        'nama',
        'nik',
        'nokk',
        'alamat',
        'jenis_kelamin',
        'tempat_lahir',
        'tanggal_lahir',
        'agama',
        'pekerjaan',
        'tujuan_surat',
        'keterangan',
    ];

    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        $user = $this->user();

        if ($user === null) {
            return false;
        }

        $application = $this->route('pengajuan');

        if ($application instanceof PengajuanSurat) {
            return $user->id === $application->user_id;
        }

        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $isSubmitting = $this->routeIs('pengajuan.submit');
        $isCreating = $this->routeIs('pengajuan.store');
        $fieldPresence = $isSubmitting ? ['required'] : ['sometimes', 'nullable'];

        $allowedKeys = array_unique([
            ...self::APPLICANT_DATA_KEYS,
            ...SuratTemplateRegistry::allExtraFieldKeys(),
        ]);

        $rules = [
            'jenis_surat_id' => [$isCreating ? 'required' : 'sometimes', 'integer', 'exists:jenis_surats,id'],
            'data_pemohon' => [
                $isSubmitting ? 'required' : 'sometimes',
                'array:'.implode(',', $allowedKeys),
            ],
            'step' => ['sometimes', 'string', 'in:biodata,persyaratan,tinjauan'],
            'data_pemohon.nama' => [...$fieldPresence, 'string', 'max:255'],
            'data_pemohon.nik' => [...$fieldPresence, 'digits:16'],
            'data_pemohon.nokk' => [...$fieldPresence, 'digits:16'],
            'data_pemohon.alamat' => [...$fieldPresence, 'string', 'max:2000'],
            'data_pemohon.jenis_kelamin' => [...$fieldPresence, 'in:L,P'],
            'data_pemohon.tempat_lahir' => [...$fieldPresence, 'string', 'max:255'],
            'data_pemohon.tanggal_lahir' => [...$fieldPresence, 'date_format:Y-m-d', 'before_or_equal:today'],
            'data_pemohon.agama' => [...$fieldPresence, 'string', 'max:100'],
            'data_pemohon.pekerjaan' => [...$fieldPresence, 'string', 'max:255'],
            'data_pemohon.tujuan_surat' => [...$fieldPresence, 'string', 'max:2000'],
            'data_pemohon.keterangan' => ['sometimes', 'nullable', 'string', 'max:2000'],
        ];

        foreach (SuratTemplateRegistry::all() as $template) {
            foreach ($template['extra_fields'] as $field) {
                $ruleKey = 'data_pemohon.'.$field['key'];
                if (isset($rules[$ruleKey])) {
                    continue;
                }

                if ($field['type'] === 'date') {
                    $rules[$ruleKey] = ['sometimes', 'nullable', 'date_format:Y-m-d'];
                } elseif ($field['type'] === 'select' && is_array($field['options'])) {
                    $allowedOptions = array_column($field['options'], 'value');
                    $rules[$ruleKey] = ['sometimes', 'nullable', 'string', Rule::in($allowedOptions)];
                } elseif (in_array($field['key'], ['nik_ayah', 'nik_ibu'], true)) {
                    $rules[$ruleKey] = ['sometimes', 'nullable', 'digits:16'];
                } else {
                    $rules[$ruleKey] = ['sometimes', 'nullable', 'string', 'max:'.($field['max_length'] ?? 255)];
                }
            }
        }

        if ($isSubmitting) {
            $rules['berkas'] = ['prohibited'];
        } else {
            $rules['berkas'] = ['sometimes', 'array'];
            $rules['berkas.*'] = ['file', 'mimes:pdf,jpg,jpeg,png', 'max:5120'];
        }

        return $rules;
    }

    /**
     * Add validation that depends on the selected letter type.
     *
     * @return array<int, \Closure>
     */
    public function after(): array
    {
        return [
            function (Validator $validator): void {
                if ($this->routeIs('pengajuan.submit') || ! $this->hasFile('berkas') || $validator->errors()->has('berkas')) {
                    return;
                }

                $application = $this->route('pengajuan');

                if ($application instanceof PengajuanSurat && ! $application->isEditableByOwner()) {
                    return;
                }

                $letterTypeId = $application instanceof PengajuanSurat
                    ? $application->jenis_surat_id
                    : $this->input('jenis_surat_id');

                if (! is_numeric($letterTypeId) || $validator->errors()->has('jenis_surat_id')) {
                    return;
                }

                $allowedIds = JenisSurat::query()
                    ->find((int) $letterTypeId)
                    ?->persyaratans()
                    ->pluck('persyaratans.id')
                    ->map(fn ($id): string => (string) $id)
                    ->all() ?? [];

                foreach (array_keys($this->file('berkas', [])) as $requirementId) {
                    if (! in_array((string) $requirementId, $allowedIds, true)) {
                        $validator->errors()->add(
                            "berkas.{$requirementId}",
                            'Persyaratan berkas tidak sesuai dengan jenis surat yang dipilih.',
                        );
                    }
                }
            },
            function (Validator $validator): void {
                if (! $this->routeIs('pengajuan.submit')) {
                    return;
                }

                $application = $this->route('pengajuan');

                if (! $application instanceof PengajuanSurat || ! $application->isEditableByOwner()) {
                    return;
                }

                // Eager load required relationships for validation
                $application->loadMissing('jenisSurat.persyaratans', 'berkas');

                if (! $application->jenisSurat) {
                    return;
                }

                $requiredRequirements = $application->jenisSurat->persyaratans;
                $uploadedRequirementIds = $application->berkas->pluck('persyaratan_id');

                $missingRequirements = $requiredRequirements
                    ->whereNotIn('id', $uploadedRequirementIds)
                    ->pluck('name')
                    ->values()
                    ->all();

                if (! empty($missingRequirements)) {
                    $missingNames = implode(', ', $missingRequirements);
                    $validator->errors()->add(
                        'berkas',
                        "Persyaratan wajib berikut belum dilengkapi: {$missingNames}",
                    );
                }
            },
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
            'jenis_surat_id.required' => 'Jenis surat wajib dipilih.',
            'jenis_surat_id.exists' => 'Jenis surat yang dipilih tidak tersedia.',
            'data_pemohon.array' => 'Data pemohon tidak sesuai format.',
            'data_pemohon.nama.required' => 'Nama pemohon wajib diisi sebelum pengajuan dikirim.',
            'data_pemohon.nik.required' => 'NIK wajib diisi sebelum pengajuan dikirim.',
            'data_pemohon.nik.digits' => 'NIK harus terdiri dari 16 angka.',
            'data_pemohon.nokk.required' => 'Nomor KK wajib diisi sebelum pengajuan dikirim.',
            'data_pemohon.nokk.digits' => 'Nomor KK harus terdiri dari 16 angka.',
            'data_pemohon.alamat.required' => 'Alamat wajib diisi sebelum pengajuan dikirim.',
            'data_pemohon.alamat.max' => 'Alamat tidak boleh lebih dari 2000 karakter.',
            'data_pemohon.jenis_kelamin.required' => 'Jenis kelamin wajib dipilih.',
            'data_pemohon.jenis_kelamin.in' => 'Jenis kelamin harus L atau P.',
            'data_pemohon.tempat_lahir.required' => 'Tempat lahir wajib diisi sebelum pengajuan dikirim.',
            'data_pemohon.tempat_lahir.max' => 'Tempat lahir tidak boleh lebih dari 255 karakter.',
            'data_pemohon.tanggal_lahir.required' => 'Tanggal lahir wajib diisi sebelum pengajuan dikirim.',
            'data_pemohon.tanggal_lahir.date_format' => 'Tanggal lahir harus menggunakan format tahun-bulan-tanggal.',
            'data_pemohon.tanggal_lahir.before_or_equal' => 'Tanggal lahir tidak boleh melebihi hari ini.',
            'data_pemohon.agama.required' => 'Agama wajib diisi sebelum pengajuan dikirim.',
            'data_pemohon.agama.max' => 'Agama tidak boleh lebih dari 100 karakter.',
            'data_pemohon.pekerjaan.required' => 'Pekerjaan wajib diisi sebelum pengajuan dikirim.',
            'data_pemohon.pekerjaan.max' => 'Pekerjaan tidak boleh lebih dari 255 karakter.',
            'data_pemohon.tujuan_surat.required' => 'Tujuan surat wajib diisi.',
            'berkas.prohibited' => 'Berkas harus diunggah terlebih dahulu sebelum pengajuan dikirim.',
            'berkas.array' => 'Format berkas tidak valid.',
            'berkas.*.file' => 'Setiap berkas harus berupa file yang valid.',
            'berkas.*.mimes' => 'Berkas harus berupa PDF, JPG, atau PNG.',
            'berkas.*.max' => 'Ukuran setiap berkas maksimal 5 MB.',
        ];
    }
}
