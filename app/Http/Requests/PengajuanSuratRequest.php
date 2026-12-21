<?php

namespace App\Http\Requests;

use App\Models\JenisSurat;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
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
        return $this->user() !== null;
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

        $rules = [
            'jenis_surat_id' => [$isCreating ? 'required' : 'sometimes', 'integer', 'exists:jenis_surats,id'],
            'data_pemohon' => [
                $isSubmitting ? 'required' : 'sometimes',
                'array:'.implode(',', self::APPLICANT_DATA_KEYS),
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

        if ($this->hasFile('berkas')) {
            $rules['berkas'] = ['array'];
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
                if (! $this->hasFile('berkas') || $validator->errors()->has('berkas')) {
                    return;
                }

                $jenisSuratId = $this->input('jenis_surat_id')
                    ?? $this->route('pengajuan')?->jenis_surat_id;

                if (! is_numeric($jenisSuratId) || $validator->errors()->has('jenis_surat_id')) {
                    return;
                }

                $allowedIds = JenisSurat::query()
                    ->find((int) $jenisSuratId)
                    ?->persyaratans()
                    ->pluck('persyaratans.id')
                    ->map(fn ($id): string => (string) $id)
                    ->all() ?? [];

                foreach (array_keys($this->file('berkas', [])) as $persyaratanId) {
                    if (! in_array((string) $persyaratanId, $allowedIds, true)) {
                        $validator->errors()->add(
                            "berkas.{$persyaratanId}",
                            'Persyaratan berkas tidak sesuai dengan jenis surat yang dipilih.',
                        );
                    }
                }
            },
            function (Validator $validator): void {
                if (! $this->routeIs('pengajuan.submit')) {
                    return;
                }

                $pengajuan = $this->route('pengajuan');

                if (! $pengajuan) {
                    return;
                }

                // Eager load required relationships for validation
                $pengajuan->loadMissing('jenisSurat.persyaratans', 'berkas');

                if (! $pengajuan->jenisSurat) {
                    return;
                }

                $requiredPersyaratans = $pengajuan->jenisSurat->persyaratans;
                $uploadedPersyaratanIds = $pengajuan->berkas()->pluck('persyaratan_id');

                $missingPersyaratans = $requiredPersyaratans
                    ->whereNotIn('id', $uploadedPersyaratanIds)
                    ->pluck('name')
                    ->values()
                    ->all();

                if (! empty($missingPersyaratans)) {
                    $missingNames = implode(', ', $missingPersyaratans);
                    $validator->errors()->add(
                        'berkas',
                        "Persyaratan wajib berikut belum dilengkapi: {$missingNames}",
                    );
                }
            },
        ];
    }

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
            'data_pemohon.jenis_kelamin.required' => 'Jenis kelamin wajib dipilih.',
            'data_pemohon.tanggal_lahir.date_format' => 'Tanggal lahir harus menggunakan format tahun-bulan-tanggal.',
            'data_pemohon.tujuan_surat.required' => 'Tujuan surat wajib diisi.',
            'berkas.*.mimes' => 'Berkas harus berupa PDF, JPG, atau PNG.',
            'berkas.*.max' => 'Ukuran setiap berkas maksimal 5 MB.',
        ];
    }
}
