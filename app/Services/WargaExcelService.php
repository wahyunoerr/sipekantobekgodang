<?php

namespace App\Services;

use App\Models\User;
use Carbon\CarbonImmutable;
use DateTimeInterface;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\QueryException;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\ValidationException;
use OpenSpout\Common\Entity\Row;
use OpenSpout\Reader\XLSX\Reader;
use OpenSpout\Writer\XLSX\Writer;
use Spatie\Permission\Models\Role;
use Throwable;
use ZipArchive;

class WargaExcelService
{
    public const MAX_ROWS = 100;

    private const MAX_SCANNED_ROWS = 1000;

    private const MAX_ZIP_ENTRIES = 50;

    private const MAX_ZIP_ENTRY_BYTES = 15_728_640; // 15 MB

    private const MAX_ZIP_TOTAL_BYTES = 31_457_280; // 30 MB

    private const MAX_ZIP_COMPRESSION_RATIO = 25;

    /**
     * Canonical Excel column headers for resident import and export.
     *
     * @var array<int, string>
     */
    public const HEADERS = [
        'nik',
        'name',
        'nokk',
        'jenis_kelamin',
        'tempat_lahir',
        'tanggal_lahir',
        'agama',
        'pekerjaan',
        'alamat',
        'email',
    ];

    /**
     * Neutralize spreadsheet formula injection characters before writing a cell.
     */
    public function sanitizeCell(mixed $value): string
    {
        $text = (string) ($value ?? '');

        if ($text !== '' && preg_match('/^(?:[\t\r\n\x0b\x0c]|[\s\p{Z}]*[=+\-@])/u', $text) === 1) {
            return "'".$text;
        }

        return $text;
    }

    /**
     * Write an XLSX import template with column headers and one example row.
     */
    public function writeTemplate(string $filePath): void
    {
        $writer = new Writer;
        $writer->openToFile($filePath);

        try {
            $writer->addRow(Row::fromValues(self::HEADERS));
            $writer->addRow(Row::fromValues([
                '1471010101900001',
                'Contoh Nama Warga',
                '1471010101900002',
                'L',
                'Pekanbaru',
                '1990-01-15',
                'Islam',
                'Wiraswasta',
                'Jl. HR. Soebrantas No. 1, Tobek Godang',
                '',
            ]));
        } finally {
            $writer->close();
        }
    }

    /**
     * Stream all matching residents into an XLSX file.
     *
     * @param  Builder<User>  $query
     */
    public function writeExport(Builder $query, string $filePath): void
    {
        $writer = new Writer;
        $writer->openToFile($filePath);

        try {
            $writer->addRow(Row::fromValues(self::HEADERS));

            $query->orderBy('id')->chunkById(200, function ($residents) use ($writer): void {
                foreach ($residents as $resident) {
                    $writer->addRow(Row::fromValues([
                        $this->sanitizeCell($resident->nik),
                        $this->sanitizeCell($resident->name),
                        $this->sanitizeCell($resident->nokk),
                        $this->sanitizeCell($resident->jenis_kelamin),
                        $this->sanitizeCell($resident->tempat_lahir),
                        $this->sanitizeCell($resident->tanggal_lahir),
                        $this->sanitizeCell($resident->agama),
                        $this->sanitizeCell($resident->pekerjaan),
                        $this->sanitizeCell($resident->alamat),
                        $this->sanitizeCell($resident->email),
                    ]));
                }
            });
        } finally {
            $writer->close();
        }
    }

    /**
     * Import resident accounts from an XLSX file.
     * Duplicate NIKs or emails are skipped without modifying existing accounts.
     *
     * @return array{
     *     created: int,
     *     skipped: int,
     *     failed: int,
     *     errors: array<int, array{row: int, message: string}>
     * }
     *
     * @throws ValidationException
     */
    public function importFromFile(UploadedFile $file): array
    {
        $reader = new Reader;
        $summary = [
            'created' => 0,
            'skipped' => 0,
            'failed' => 0,
            'errors' => [],
        ];

        $residentRole = Role::findOrCreate('warga', 'web');
        $seenNiks = [];
        $seenEmails = [];
        $columnMap = null;
        $processedDataRows = 0;

        $filePath = $file->getRealPath() ?: $file->getPathname();
        $this->assertSafeXlsxArchive($filePath);

        try {
            $reader->open($filePath);
        } catch (Throwable) {
            throw ValidationException::withMessages([
                'file' => 'Berkas Excel tidak dapat dibaca. Pastikan berkas berformat .xlsx yang valid.',
            ]);
        }

        try {
            foreach ($reader->getSheetIterator() as $sheet) {
                $rowNumber = 0;

                foreach ($sheet->getRowIterator() as $row) {
                    $rowNumber++;

                    if ($rowNumber > self::MAX_SCANNED_ROWS) {
                        $summary['failed']++;
                        $summary['errors'][] = [
                            'row' => $rowNumber,
                            'message' => 'Jumlah baris yang dipindai melebihi batas aman ('.self::MAX_SCANNED_ROWS.' baris).',
                        ];

                        break;
                    }

                    $cells = $row->toArray();

                    if ($this->isEmptyRow($cells)) {
                        continue;
                    }

                    if ($columnMap === null) {
                        $columnMap = $this->parseHeaderMap($cells);

                        if (! isset($columnMap['nik'], $columnMap['name'])) {
                            throw ValidationException::withMessages([
                                'file' => 'Header Excel wajib memiliki kolom "nik" dan "name". Gunakan template yang disediakan.',
                            ]);
                        }

                        continue;
                    }

                    $processedDataRows++;

                    if ($processedDataRows > self::MAX_ROWS) {
                        $summary['failed']++;
                        $summary['errors'][] = [
                            'row' => $rowNumber,
                            'message' => 'Batas maksimal '.self::MAX_ROWS.' baris per unggahan tercapai. Baris sisanya dilewati.',
                        ];

                        break;
                    }

                    $payload = $this->extractRowPayload($cells, $columnMap);
                    $validator = Validator::make($payload, [
                        'nik' => ['required', 'string', 'regex:/\A\d{16}\z/'],
                        'name' => ['required', 'string', 'max:255'],
                        'nokk' => ['nullable', 'string', 'regex:/\A\d{16}\z/'],
                        'jenis_kelamin' => ['nullable', 'string', 'in:L,P'],
                        'tempat_lahir' => ['nullable', 'string', 'max:255'],
                        'tanggal_lahir' => ['nullable', 'date_format:Y-m-d', 'before_or_equal:today'],
                        'agama' => ['nullable', 'string', 'max:255'],
                        'pekerjaan' => ['nullable', 'string', 'max:255'],
                        'alamat' => ['nullable', 'string', 'max:2000'],
                        'email' => ['nullable', 'email', 'string', 'max:255'],
                    ], [
                        'nik.required' => 'NIK wajib diisi.',
                        'nik.regex' => 'NIK harus terdiri dari tepat 16 angka (simpan sebagai teks di Excel).',
                        'name.required' => 'Nama wajib diisi.',
                        'name.max' => 'Nama maksimal 255 karakter.',
                        'nokk.regex' => 'No KK harus terdiri dari tepat 16 angka (simpan sebagai teks di Excel).',
                        'jenis_kelamin.in' => 'Jenis kelamin harus bernilai L atau P.',
                        'tanggal_lahir.date_format' => 'Tanggal lahir harus berformat YYYY-MM-DD.',
                        'tanggal_lahir.before_or_equal' => 'Tanggal lahir tidak boleh melebihi hari ini.',
                        'email.email' => 'Format alamat email tidak valid.',
                    ]);

                    if ($validator->fails()) {
                        $summary['failed']++;
                        $summary['errors'][] = [
                            'row' => $rowNumber,
                            'message' => $validator->errors()->first(),
                        ];

                        continue;
                    }

                    $nik = $payload['nik'];
                    $email = $payload['email'];

                    if (isset($seenNiks[$nik])) {
                        $summary['skipped']++;
                        $summary['errors'][] = [
                            'row' => $rowNumber,
                            'message' => 'NIK duplikat di dalam berkas Excel, baris dilewati.',
                        ];

                        continue;
                    }

                    if ($email !== null && isset($seenEmails[$email])) {
                        $summary['skipped']++;
                        $summary['errors'][] = [
                            'row' => $rowNumber,
                            'message' => 'Email duplikat di dalam berkas Excel, baris dilewati.',
                        ];

                        continue;
                    }

                    $seenNiks[$nik] = true;
                    if ($email !== null) {
                        $seenEmails[$email] = true;
                    }

                    try {
                        $status = DB::transaction(function () use ($payload, $nik, $email, $residentRole): string {
                            if (User::query()->where('nik', $nik)->exists()) {
                                return 'skipped_nik';
                            }

                            if ($email !== null && User::query()->where('email', $email)->exists()) {
                                return 'skipped_email';
                            }

                            $user = User::create([
                                'name' => $payload['name'],
                                'email' => $email,
                                'password' => Hash::make($nik),
                                'nik' => $nik,
                                'nokk' => $payload['nokk'],
                                'jenis_kelamin' => $payload['jenis_kelamin'],
                                'tempat_lahir' => $payload['tempat_lahir'],
                                'tanggal_lahir' => $payload['tanggal_lahir'],
                                'agama' => $payload['agama'],
                                'pekerjaan' => $payload['pekerjaan'],
                                'alamat' => $payload['alamat'],
                            ]);

                            $user->assignRole($residentRole);

                            return 'created';
                        });
                    } catch (QueryException $exception) {
                        $errorMessage = mb_strtolower($exception->getMessage());
                        $isUniqueViolation = str_contains($errorMessage, 'unique')
                            || str_contains($errorMessage, 'duplicate entry');

                        if ($isUniqueViolation && str_contains($errorMessage, 'email')) {
                            $status = 'skipped_email';
                        } elseif ($isUniqueViolation) {
                            $status = 'skipped_nik';
                        } else {
                            Log::warning('Warga Excel import query failed', [
                                'row' => $rowNumber,
                                'sqlstate' => $exception->getCode(),
                            ]);
                            $status = 'failed_db';
                        }
                    }

                    if ($status === 'created') {
                        $summary['created']++;
                    } elseif ($status === 'skipped_email') {
                        $summary['skipped']++;
                        $summary['errors'][] = [
                            'row' => $rowNumber,
                            'message' => 'Email sudah terdaftar di sistem, baris dilewati.',
                        ];
                    } elseif ($status === 'failed_db') {
                        $summary['failed']++;
                        $summary['errors'][] = [
                            'row' => $rowNumber,
                            'message' => 'Gagal menyimpan baris karena kesalahan basis data.',
                        ];
                    } else {
                        $summary['skipped']++;
                        $summary['errors'][] = [
                            'row' => $rowNumber,
                            'message' => 'NIK sudah terdaftar di sistem, baris dilewati.',
                        ];
                    }
                }

                break;
            }
        } finally {
            $reader->close();
        }

        if ($columnMap === null) {
            throw ValidationException::withMessages([
                'file' => 'Berkas Excel kosong. Gunakan template yang disediakan.',
            ]);
        }

        return $summary;
    }

    /**
     * @param  array<int, mixed>  $cells
     */
    private function isEmptyRow(array $cells): bool
    {
        foreach ($cells as $cell) {
            if ($cell instanceof DateTimeInterface) {
                return false;
            }

            if (trim((string) ($cell ?? '')) !== '') {
                return false;
            }
        }

        return true;
    }

    /**
     * @param  array<int, mixed>  $headerCells
     * @return array<string, int>
     */
    private function parseHeaderMap(array $headerCells): array
    {
        $map = [];

        foreach ($headerCells as $index => $cell) {
            $normalized = mb_strtolower(trim((string) ($cell ?? '')));
            if ($normalized !== '' && in_array($normalized, self::HEADERS, true)) {
                $map[$normalized] = $index;
            }
        }

        return $map;
    }

    /**
     * @param  array<int, mixed>  $cells
     * @param  array<string, int>  $columnMap
     * @return array<string, string|null>
     */
    private function extractRowPayload(array $cells, array $columnMap): array
    {
        $payload = [];

        foreach (self::HEADERS as $header) {
            $index = $columnMap[$header] ?? null;
            $rawValue = $index !== null ? ($cells[$index] ?? null) : null;

            if ($header === 'tanggal_lahir') {
                $payload[$header] = $this->normalizeDateCell($rawValue);

                continue;
            }

            $value = $this->normalizeScalarCell($rawValue);

            if ($header === 'jenis_kelamin' && $value !== null) {
                $value = strtoupper($value);
            } elseif ($header === 'email' && $value !== null) {
                $value = mb_strtolower($value);
            }

            $payload[$header] = $value;
        }

        return $payload;
    }

    private function normalizeScalarCell(mixed $value): ?string
    {
        if ($value === null) {
            return null;
        }

        if ($value instanceof DateTimeInterface) {
            return $value->format('Y-m-d');
        }

        if (is_int($value)) {
            $text = (string) $value;
        } elseif (is_float($value)) {
            if ($value > 9007199254740992 || $value < -9007199254740992) {
                return null;
            }
            $text = number_format($value, 0, '', '');
        } else {
            $text = trim((string) $value);
        }

        $text = (string) (preg_replace("/^'(?=[=+\-@\t\r\n])/", '', $text) ?? $text);
        $text = trim($text);

        return $text === '' ? null : $text;
    }

    /**
     * Reject suspicious XLSX archives (zip bombs / excessive entries) before OpenSpout parses them.
     *
     * @throws ValidationException
     */
    private function assertSafeXlsxArchive(string $filePath): void
    {
        $zip = new ZipArchive;
        if ($zip->open($filePath) !== true) {
            throw ValidationException::withMessages([
                'file' => 'Berkas Excel tidak dapat dibuka. Pastikan berkas berformat .xlsx yang valid.',
            ]);
        }

        try {
            if ($zip->numFiles > self::MAX_ZIP_ENTRIES) {
                throw ValidationException::withMessages([
                    'file' => 'Berkas Excel memiliki terlalu banyak komponen internal dan ditolak demi keamanan.',
                ]);
            }

            $totalUncompressed = 0;

            for ($index = 0; $index < $zip->numFiles; $index++) {
                $stat = $zip->statIndex($index);
                if (! is_array($stat)) {
                    continue;
                }

                $uncompressed = (int) ($stat['size'] ?? 0);
                $compressed = (int) ($stat['comp_size'] ?? 0);

                if ($uncompressed > self::MAX_ZIP_ENTRY_BYTES) {
                    throw ValidationException::withMessages([
                        'file' => 'Ukuran isi berkas Excel melebihi batas aman.',
                    ]);
                }

                if ($compressed > 0 && ($uncompressed / $compressed) > self::MAX_ZIP_COMPRESSION_RATIO && $uncompressed > 1_048_576) {
                    throw ValidationException::withMessages([
                        'file' => 'Rasio kompresi berkas Excel tidak wajar dan ditolak demi keamanan.',
                    ]);
                }

                $totalUncompressed += $uncompressed;

                if ($totalUncompressed > self::MAX_ZIP_TOTAL_BYTES) {
                    throw ValidationException::withMessages([
                        'file' => 'Total ukuran data Excel setelah diekstrak melebihi batas aman.',
                    ]);
                }
            }
        } finally {
            $zip->close();
        }
    }

    private function normalizeDateCell(mixed $value): ?string
    {
        if ($value === null) {
            return null;
        }

        if ($value instanceof DateTimeInterface) {
            return $value->format('Y-m-d');
        }

        if ((is_int($value) || is_float($value)) && $value >= 1 && $value <= 100000) {
            $days = (int) floor($value);

            return CarbonImmutable::create(1899, 12, 30)->addDays($days)->format('Y-m-d');
        }

        $text = $this->normalizeScalarCell($value);
        if ($text === null) {
            return null;
        }

        if (preg_match('/\A\d{4}-\d{2}-\d{2}\z/', $text) === 1) {
            return $text;
        }

        try {
            return CarbonImmutable::parse($text)->format('Y-m-d');
        } catch (Throwable) {
            return $text;
        }
    }
}
