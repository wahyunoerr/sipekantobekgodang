@php
    $escapeMarkdownText = static fn (?string $value): string => str_replace(
        ['[', ']', '(', ')'],
        ['\[', '\]', '\(', '\)'],
        (string) $value,
    );
@endphp
@component('mail::message')
# Perubahan Status Pengajuan Surat

Halo **{{ $escapeMarkdownText($recipientName) }}**,

Status pengajuan surat Anda telah berubah dari **{{ $oldStatusLabel }}** menjadi **{{ $statusLabel }}**.

**Detail Pengajuan:**
@if (! empty($nomorSurat))
- **Nomor Surat:** {{ $escapeMarkdownText($nomorSurat) }}
@endif
- **Jenis Surat:** {{ $escapeMarkdownText($jenisSuratName) }}
- **Status Sebelumnya:** {{ $oldStatusLabel }}
- **Status Baru:** **{{ $statusLabel }}**
@if (! empty($adminNote))
- **Catatan Admin:** {{ $escapeMarkdownText($adminNote) }}
@endif

---

@component('mail::button', ['url' => $detailUrl])
Lihat Detail Pengajuan
@endcomponent

---

Jika Anda memiliki pertanyaan, silakan hubungi admin.

Terima kasih,<br>
{{ config('app.name') }}
@endcomponent