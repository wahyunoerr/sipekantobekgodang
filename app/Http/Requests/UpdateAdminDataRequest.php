<?php

namespace App\Http\Requests;

use App\Support\SuratTemplateRegistry;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateAdminDataRequest extends FormRequest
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

    public function authorize(): bool
    {
        return $this->user()?->hasRole('admin') ?? false;
    }

    public function rules(): array
    {
        $allowedKeys = array_unique([
            ...self::APPLICANT_DATA_KEYS,
            ...SuratTemplateRegistry::allExtraFieldKeys(),
        ]);

        $rules = [
            'data_pemohon' => [
                'required',
                'array:'.implode(',', $allowedKeys),
            ],
            'data_pemohon.nama' => ['sometimes', 'required', 'string', 'max:255'],
            'data_pemohon.nik' => ['sometimes', 'required', 'digits:16'],
            'data_pemohon.nokk' => ['sometimes', 'required', 'digits:16'],
            'data_pemohon.alamat' => ['sometimes', 'required', 'string', 'max:2000'],
            'data_pemohon.jenis_kelamin' => ['sometimes', 'required', 'in:L,P'],
            'data_pemohon.tempat_lahir' => ['sometimes', 'required', 'string', 'max:255'],
            'data_pemohon.tanggal_lahir' => ['sometimes', 'required', 'date_format:Y-m-d', 'before_or_equal:today'],
            'data_pemohon.agama' => ['sometimes', 'required', 'string', 'max:100'],
            'data_pemohon.pekerjaan' => ['sometimes', 'required', 'string', 'max:255'],
            'data_pemohon.tujuan_surat' => ['sometimes', 'required', 'string', 'max:2000'],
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

        return $rules;
    }

    /**
     * Get custom messages for validator errors.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'data_pemohon.required' => 'Data pemohon wajib diisi.',
            'data_pemohon.array' => 'Data pemohon tidak sesuai format.',
            'data_pemohon.nama.required' => 'Nama pemohon wajib diisi.',
            'data_pemohon.nik.required' => 'NIK wajib diisi.',
            'data_pemohon.nik.digits' => 'NIK harus terdiri dari 16 angka.',
            'data_pemohon.nokk.required' => 'Nomor KK wajib diisi.',
            'data_pemohon.nokk.digits' => 'Nomor KK harus terdiri dari 16 angka.',
            'data_pemohon.alamat.required' => 'Alamat wajib diisi.',
            'data_pemohon.jenis_kelamin.required' => 'Jenis kelamin wajib dipilih.',
            'data_pemohon.jenis_kelamin.in' => 'Jenis kelamin harus L atau P.',
            'data_pemohon.tempat_lahir.required' => 'Tempat lahir wajib diisi.',
            'data_pemohon.tanggal_lahir.required' => 'Tanggal lahir wajib diisi.',
            'data_pemohon.tanggal_lahir.date_format' => 'Tanggal lahir harus menggunakan format tahun-bulan-tanggal.',
            'data_pemohon.tanggal_lahir.before_or_equal' => 'Tanggal lahir tidak boleh melebihi hari ini.',
            'data_pemohon.agama.required' => 'Agama wajib diisi.',
            'data_pemohon.pekerjaan.required' => 'Pekerjaan wajib diisi.',
            'data_pemohon.tujuan_surat.required' => 'Tujuan surat wajib diisi.',
        ];
    }
}
