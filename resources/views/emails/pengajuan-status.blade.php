@component('mail::message')
# Perubahan Status Pengajuan Surat

Halo **{{ $pengajuan->user?->name ?? 'Pemohon' }}**,

Status pengajuan surat Anda telah berubah.

**Detail Pengajuan:**
@if (! empty($pengajuan->nomor_surat))
- **Nomor Surat:** {{ $pengajuan->nomor_surat }}
@endif
- **Jenis Surat:** {{ $pengajuan->jenisSurat?->name ?? '-' }}
- **Status Baru:** **{{ $statusLabel }}**
@if (! empty($pengajuan->catatan_admin))
- **Catatan Admin:** {{ $pengajuan->catatan_admin }}
@endif

---

@component('mail::button', ['url' => route('pengajuan.show', $pengajuan)])
Lihat Detail Pengajuan
@endcomponent

---

Jika Anda memiliki pertanyaan, silakan hubungi admin.

Terima kasih,<br>
{{ config('app.name') }}
@endcomponent