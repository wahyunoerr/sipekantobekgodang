@component('mail::message')
# Perubahan Status Pengajuan Surat

Halo **{{ $pengajuan->user->name }}**,

Status pengajuan surat Anda telah berubah.

**Detail Pengajuan:**
- **Jenis Surat:** {{ $pengajuan->jenisSurat?->nama ?? '-' }}
- **Status Baru:** **{{ $statusLabel }}**
{{ $pengajuan->catatan_admin ? "- **Catatan Admin:** {$pengajuan->catatan_admin}" : '' }}

---

@component('mail::button', ['url' => route('pengajuan.show', $pengajuan)])
Lihat Detail Pengajuan
@endcomponent

---

Jika Anda memiliki pertanyaan, silakan hubungi admin.

Terima kasih,<br>
{{ config('app.name') }}
@endcomponent