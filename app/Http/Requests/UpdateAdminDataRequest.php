<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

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
        return [
            'data_pemohon' => [
                'required',
                'array:'.implode(',', self::APPLICANT_DATA_KEYS),
            ],
            'data_pemohon.nama' => ['sometimes', 'nullable', 'string', 'max:255'],
            'data_pemohon.nik' => ['sometimes', 'nullable', 'digits:16'],
            'data_pemohon.nokk' => ['sometimes', 'nullable', 'digits:16'],
            'data_pemohon.alamat' => ['sometimes', 'nullable', 'string', 'max:2000'],
            'data_pemohon.jenis_kelamin' => ['sometimes', 'nullable', 'in:L,P'],
            'data_pemohon.tempat_lahir' => ['sometimes', 'nullable', 'string', 'max:255'],
            'data_pemohon.tanggal_lahir' => ['sometimes', 'nullable', 'date_format:Y-m-d', 'before_or_equal:today'],
            'data_pemohon.agama' => ['sometimes', 'nullable', 'string', 'max:100'],
            'data_pemohon.pekerjaan' => ['sometimes', 'nullable', 'string', 'max:255'],
            'data_pemohon.tujuan_surat' => ['sometimes', 'nullable', 'string', 'max:2000'],
            'data_pemohon.keterangan' => ['sometimes', 'nullable', 'string', 'max:2000'],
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
            'data_pemohon.required' => 'Data pemohon wajib diisi.',
            'data_pemohon.array' => 'Data pemohon tidak sesuai format.',
            'data_pemohon.nik.digits' => 'NIK harus terdiri dari 16 angka.',
            'data_pemohon.nokk.digits' => 'Nomor KK harus terdiri dari 16 angka.',
            'data_pemohon.jenis_kelamin.in' => 'Jenis kelamin harus L atau P.',
            'data_pemohon.tanggal_lahir.date_format' => 'Tanggal lahir harus menggunakan format tahun-bulan-tanggal.',
            'data_pemohon.tanggal_lahir.before_or_equal' => 'Tanggal lahir tidak boleh melebihi hari ini.',
        ];
    }
}
