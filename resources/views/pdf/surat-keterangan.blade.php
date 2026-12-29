<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <title>{{ $documentTitle }} — {{ $officialNumber }}</title>
    <style>
        @page {
            size: A4 portrait;
            margin: 1.5cm 2cm 1.8cm 2cm;
        }
        body {
            font-family: "DejaVu Serif", "Times New Roman", serif;
            font-size: 11pt;
            line-height: 1.45;
            color: #000000;
            margin: 0;
            padding: 0;
        }
        .kop-table {
            width: 100%;
            border-collapse: collapse;
            border-bottom: 3px double #000000;
            padding-bottom: 6px;
            margin-bottom: 14px;
        }
        .kop-logo {
            width: 68px;
            vertical-align: middle;
            text-align: center;
        }
        .kop-logo img {
            width: 58px;
            height: auto;
        }
        .kop-text {
            text-align: center;
            vertical-align: middle;
            padding-right: 40px;
        }
        .kop-line-1 { font-size: 13pt; font-weight: bold; margin: 0; letter-spacing: 0.4px; }
        .kop-line-2 { font-size: 13pt; font-weight: bold; margin: 0; letter-spacing: 0.4px; }
        .kop-line-3 { font-size: 15pt; font-weight: bold; margin: 1px 0; letter-spacing: 0.6px; }
        .kop-line-4 { font-size: 9.5pt; margin: 1px 0 0 0; }
        .title-block {
            text-align: center;
            margin: 12px 0 14px 0;
        }
        .doc-title {
            font-size: 12.5pt;
            font-weight: bold;
            text-decoration: underline;
            margin: 0;
            text-transform: uppercase;
        }
        .doc-number {
            font-size: 11pt;
            margin: 3px 0 0 0;
        }
        .model-label {
            font-size: 9.5pt;
            text-align: right;
            font-weight: bold;
            margin: 0 0 4px 0;
        }
        .meta-block {
            font-size: 9.5pt;
            margin: 0 0 8px 0;
        }
        .meta-table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 10px;
            font-size: 10.5pt;
        }
        .meta-table td {
            padding: 1px 2px;
            vertical-align: top;
        }
        .data-table {
            width: 100%;
            border-collapse: collapse;
            margin: 8px 0 10px 18px;
        }
        .data-table td {
            padding: 2px 4px;
            vertical-align: top;
        }
        .data-label { width: 195px; }
        .data-colon { width: 12px; }
        .paragraph {
            text-align: justify;
            margin: 8px 0;
        }
        .indent {
            text-indent: 28px;
        }
        .conditions {
            margin: 6px 0 10px 28px;
            padding: 0;
        }
        .conditions li {
            margin-bottom: 3px;
            text-align: justify;
        }
        .section-heading {
            font-weight: bold;
            margin: 10px 0 4px 0;
        }
        .signature-wrap {
            width: 100%;
            margin-top: 24px;
            border-collapse: collapse;
        }
        .signature-spacer { width: 52%; }
        .signature-box {
            width: 48%;
            text-align: left;
            vertical-align: top;
            font-size: 10.5pt;
        }
        .signature-space {
            height: 58px;
        }
        .tte-note {
            font-size: 9pt;
            color: #333333;
            margin: 4px 0;
        }
        .signer-name {
            font-weight: bold;
            text-decoration: underline;
        }
        .draft-watermark {
            position: fixed;
            top: 40%;
            left: -5%;
            width: 110%;
            text-align: center;
            font-size: 42pt;
            font-weight: bold;
            color: rgba(185, 28, 28, 0.14);
            transform: rotate(-32deg);
            z-index: -1;
            letter-spacing: 3px;
        }
        .draft-banner {
            border: 1.5px solid #b91c1c;
            background: #fef2f2;
            color: #991b1b;
            font-size: 9pt;
            font-weight: bold;
            text-align: center;
            padding: 4px 8px;
            margin-bottom: 10px;
        }
    </style>
</head>
<body>
    @if ($isDraft)
        <div class="draft-watermark">DRAF — BELUM DISAHKAN</div>
        <div class="draft-banner">DRAF — BELUM DISAHKAN / TIDAK BERLAKU SEBAGAI SURAT RESMI</div>
    @endif
    @if ($variant === 'n1')
        <div class="meta-block">
            Lampiran I<br>
            Keputusan Dirjen Bimas Islam No. 473 Tahun 2020<br>
            <strong>FORMULIR SURAT PENGANTAR PERKAWINAN</strong>
        </div>
        <div class="model-label">Model N 1</div>
        <table class="meta-table">
            <tr><td style="width: 220px;">KANTOR DESA/KELURAHAN</td><td style="width: 12px;">:</td><td>KELURAHAN TOBEKGODANG</td></tr>
            <tr><td>KECAMATAN</td><td>:</td><td>BINAWIDYA</td></tr>
            <tr><td>KABUPATEN/KOTA</td><td>:</td><td>PEKANBARU</td></tr>
        </table>
    @elseif ($variant === 'n6')
        <div class="meta-block">
            Lampiran 10 KMA No. 477 Tahun 2004<br>
            - Pasal 7 ayat (2) huruf d -
        </div>
        <div class="model-label">Model N-6</div>
        <table class="meta-table">
            <tr><td style="width: 220px;">KANTOR DESA/KELURAHAN</td><td style="width: 12px;">:</td><td>TOBEKGODANG</td></tr>
            <tr><td>KECAMATAN</td><td>:</td><td>BINAWIDYA</td></tr>
            <tr><td>KABUPATEN/KOTA</td><td>:</td><td>PEKANBARU</td></tr>
        </table>
    @else
        <table class="kop-table">
            <tr>
                <td class="kop-logo">
                    @if ($logoDataUri)
                        <img src="{{ $logoDataUri }}" alt="Logo Kota Pekanbaru">
                    @endif
                </td>
                <td class="kop-text">
                    <p class="kop-line-1">PEMERINTAH KOTA PEKANBARU</p>
                    <p class="kop-line-2">KECAMATAN BINAWIDYA</p>
                    <p class="kop-line-3">KELURAHAN TOBEKGODANG</p>
                    <p class="kop-line-4">{{ $kelurahanAddress }} &middot; Pekanbaru-{{ $postalCode }}</p>
                </td>
            </tr>
        </table>
    @endif

    <div class="title-block">
        <p class="doc-title">{{ $documentTitle }}</p>
        <p class="doc-number">Nomor : {{ $officialNumber }}</p>
    </div>

    @if ($variant === 'n1')
        <p class="paragraph">Yang bertanda tangan di bawah ini menjelaskan dengan sesungguhnya bahwa :</p>
        <table class="data-table">
            <tr><td class="data-label">Nama</td><td class="data-colon">:</td><td>{{ $data['nama'] }}</td></tr>
            <tr><td class="data-label">NIK</td><td class="data-colon">:</td><td>{{ $data['nik'] }}</td></tr>
            <tr><td class="data-label">Jenis Kelamin</td><td class="data-colon">:</td><td>{{ $data['jenis_kelamin_label'] }}</td></tr>
            <tr><td class="data-label">Tempat dan tanggal lahir</td><td class="data-colon">:</td><td>{{ $data['ttl'] }}</td></tr>
            <tr><td class="data-label">Agama</td><td class="data-colon">:</td><td>{{ $data['agama'] }}</td></tr>
            <tr><td class="data-label">Pekerjaan</td><td class="data-colon">:</td><td>{{ $data['pekerjaan'] }}</td></tr>
            <tr><td class="data-label">Alamat</td><td class="data-colon">:</td><td>{{ $data['alamat'] }}</td></tr>
            <tr><td class="data-label">Status Perkawinan</td><td class="data-colon">:</td><td>{{ $data['status_perkawinan'] }}@if ($data['beristri_ke'] !== '-') (Beristri ke-{{ $data['beristri_ke'] }})@endif</td></tr>
            <tr><td class="data-label">Nama Istri/Suami terdahulu</td><td class="data-colon">:</td><td>{{ $data['nama_pasangan_terdahulu'] }}</td></tr>
        </table>

        <p class="paragraph">adalah benar anak dari perkawinan seorang pria :</p>
        <table class="data-table">
            <tr><td class="data-label">Nama Lengkap dan alias</td><td class="data-colon">:</td><td>{{ $data['nama_ayah'] }}</td></tr>
            <tr><td class="data-label">Nomor Induk Kependudukan (NIK)</td><td class="data-colon">:</td><td>{{ $data['nik_ayah'] }}</td></tr>
            <tr><td class="data-label">Tempat dan tanggal lahir</td><td class="data-colon">:</td><td>{{ $data['ttl_ayah'] }}</td></tr>
            <tr><td class="data-label">Kewarganegaraan</td><td class="data-colon">:</td><td>{{ $data['kewarganegaraan_ayah'] }}</td></tr>
            <tr><td class="data-label">Agama</td><td class="data-colon">:</td><td>{{ $data['agama_ayah'] }}</td></tr>
            <tr><td class="data-label">Pekerjaan</td><td class="data-colon">:</td><td>{{ $data['pekerjaan_ayah'] }}</td></tr>
            <tr><td class="data-label">Alamat</td><td class="data-colon">:</td><td>{{ $data['alamat_ayah'] }}</td></tr>
        </table>

        <p class="paragraph">dengan seorang wanita :</p>
        <table class="data-table">
            <tr><td class="data-label">Nama Lengkap dan alias</td><td class="data-colon">:</td><td>{{ $data['nama_ibu'] }}</td></tr>
            <tr><td class="data-label">Nomor Induk Kependudukan (NIK)</td><td class="data-colon">:</td><td>{{ $data['nik_ibu'] }}</td></tr>
            <tr><td class="data-label">Tempat dan tanggal lahir</td><td class="data-colon">:</td><td>{{ $data['ttl_ibu'] }}</td></tr>
            <tr><td class="data-label">Kewarganegaraan</td><td class="data-colon">:</td><td>{{ $data['kewarganegaraan_ibu'] }}</td></tr>
            <tr><td class="data-label">Agama</td><td class="data-colon">:</td><td>{{ $data['agama_ibu'] }}</td></tr>
            <tr><td class="data-label">Pekerjaan</td><td class="data-colon">:</td><td>{{ $data['pekerjaan_ibu'] }}</td></tr>
            <tr><td class="data-label">Alamat</td><td class="data-colon">:</td><td>{{ $data['alamat_ibu'] }}</td></tr>
        </table>

        <p class="paragraph indent">Demikianlah surat pengantar ini dibuat dengan mengingat sumpah jabatan dan untuk digunakan sebagaimana mestinya.</p>
    @elseif ($variant === 'n6')
        <p class="paragraph">Yang bertanda tangan di bawah ini menerangkan dengan sesungguhnya bahwa :</p>
        <p class="section-heading">I. Almarhum / Almarhumah</p>
        <table class="data-table">
            <tr><td class="data-label">1. Nama lengkap dan alias</td><td class="data-colon">:</td><td>{{ $data['alm_nama'] }}</td></tr>
            <tr><td class="data-label">2. Jenis Kelamin</td><td class="data-colon">:</td><td>{{ $data['alm_jenis_kelamin_label'] }}</td></tr>
            <tr><td class="data-label">3. Tempat dan tanggal lahir</td><td class="data-colon">:</td><td>{{ $data['alm_ttl'] }}</td></tr>
            <tr><td class="data-label">4. Agama</td><td class="data-colon">:</td><td>{{ $data['alm_agama'] }}</td></tr>
            <tr><td class="data-label">5. Warga Negara</td><td class="data-colon">:</td><td>{{ $data['alm_kewarganegaraan'] }}</td></tr>
            <tr><td class="data-label">6. Pekerjaan</td><td class="data-colon">:</td><td>{{ $data['alm_pekerjaan'] }}</td></tr>
            <tr><td class="data-label">7. Tempat Tinggal</td><td class="data-colon">:</td><td>{{ $data['alm_alamat'] }}</td></tr>
        </table>
        <p class="paragraph">Telah meninggal dunia pada tanggal : <strong>{{ $data['tanggal_meninggal_formatted'] }}</strong> di <strong>{{ $data['tempat_meninggal'] }}</strong>.</p>

        <p class="section-heading">II. Suami / Istri</p>
        <table class="data-table">
            <tr><td class="data-label">1. Nama lengkap dan alias</td><td class="data-colon">:</td><td>{{ $data['pasangan_nama'] }}</td></tr>
            <tr><td class="data-label">2. Jenis Kelamin</td><td class="data-colon">:</td><td>{{ $data['pasangan_jenis_kelamin_label'] }}</td></tr>
            <tr><td class="data-label">3. Tempat dan tanggal lahir</td><td class="data-colon">:</td><td>{{ $data['pasangan_ttl'] }}</td></tr>
            <tr><td class="data-label">4. Agama</td><td class="data-colon">:</td><td>{{ $data['pasangan_agama'] }}</td></tr>
            <tr><td class="data-label">5. Warga Negara</td><td class="data-colon">:</td><td>{{ $data['pasangan_kewarganegaraan'] }}</td></tr>
            <tr><td class="data-label">6. Pekerjaan</td><td class="data-colon">:</td><td>{{ $data['pasangan_pekerjaan'] }}</td></tr>
            <tr><td class="data-label">7. Tempat Tinggal</td><td class="data-colon">:</td><td>{{ $data['pasangan_alamat'] }}</td></tr>
        </table>
        <p class="paragraph">Adalah Suami/Istri orang yang telah meninggal tersebut di atas.</p>
        <p class="paragraph indent">Demikianlah surat keterangan ini dibuat dengan mengingat sumpah jabatan dan untuk digunakan seperlunya.</p>
    @elseif ($variant === 'kelahiran')
        <p class="paragraph indent">LURAH TOBEKGODANG KECAMATAN BINAWIDYA KOTA PEKANBARU, dengan ini menerangkan bahwa :</p>
        <table class="data-table">
            <tr><td class="data-label">N a m a</td><td class="data-colon">:</td><td><strong>{{ $data['nama_anak'] }}</strong></td></tr>
            <tr><td class="data-label">Tempat/Tgl Lahir</td><td class="data-colon">:</td><td>{{ $data['ttl_anak'] }}</td></tr>
            <tr><td class="data-label">Jenis Kelamin</td><td class="data-colon">:</td><td>{{ $data['jenis_kelamin_anak_label'] }}</td></tr>
            <tr><td class="data-label">Agama</td><td class="data-colon">:</td><td>{{ $data['agama_anak'] }}</td></tr>
            <tr><td class="data-label">Anak ke</td><td class="data-colon">:</td><td>{{ $data['anak_ke'] }}</td></tr>
            <tr><td class="data-label">Nama Ayah</td><td class="data-colon">:</td><td>{{ $data['nama_ayah'] }}</td></tr>
            <tr><td class="data-label">Nama Ibu</td><td class="data-colon">:</td><td>{{ $data['nama_ibu'] }}</td></tr>
        </table>
        <p class="paragraph indent">
            Berdasarkan pernyataan pelapor yang diketahui RT. {{ $data['rt'] }} RW. {{ $data['rw'] }} Kelurahan Tobekgodang Kecamatan Binawidya Kota Pekanbaru tanggal {{ $data['tanggal_surat_rt_formatted'] }}.
            Nama yang tersebut di atas benar berdomisili di {{ $data['alamat_domisili'] }} RT. {{ $data['rt'] }} RW. {{ $data['rw'] }} Kelurahan Tobekgodang Kecamatan Binawidya Kota Pekanbaru dan belum memiliki Akta Kelahiran.
            Surat Keterangan ini dibuat untuk keperluan melengkapi persyaratan pembuatan Akta Kelahiran.
        </p>
        <p class="paragraph indent">Demikianlah surat keterangan ini kami buat untuk dapat dipergunakan sebagaimana mestinya.</p>
    @else
        <p class="paragraph indent">LURAH TOBEKGODANG KECAMATAN BINAWIDYA KOTA PEKANBARU, dengan ini menerangkan bahwa :</p>
        <table class="data-table">
            <tr><td class="data-label">N a m a</td><td class="data-colon">:</td><td><strong>{{ $data['nama'] }}</strong></td></tr>
            <tr><td class="data-label">Tempat/Tgl Lahir</td><td class="data-colon">:</td><td>{{ $data['ttl'] }}</td></tr>
            <tr><td class="data-label">Jenis Kelamin</td><td class="data-colon">:</td><td>{{ $data['jenis_kelamin_label'] }}</td></tr>
            <tr><td class="data-label">Agama</td><td class="data-colon">:</td><td>{{ $data['agama'] }}</td></tr>
            <tr><td class="data-label">Pekerjaan</td><td class="data-colon">:</td><td>{{ $data['pekerjaan'] }}</td></tr>
            <tr><td class="data-label">Nomor NIK/KK</td><td class="data-colon">:</td><td>{{ $data['nik'] }} / {{ $data['nokk'] }}</td></tr>
            <tr>
                <td class="data-label">Alamat</td>
                <td class="data-colon">:</td>
                <td>
                    {{ $data['alamat'] }}<br>
                    Kel. {{ $data['kelurahan_ktp'] }} Kec. {{ $data['kecamatan_ktp'] }}
                </td>
            </tr>
        </table>

        @if ($variant === 'instansi')
            <p class="paragraph">Nama tersebut di atas benar memiliki {{ $instansiLabel }} :</p>
            <table class="data-table">
                <tr><td class="data-label">Nama {{ $instansiLabel }}</td><td class="data-colon">:</td><td><strong>{{ $data['nama_instansi'] }}</strong></td></tr>
                <tr><td class="data-label">Alamat {{ $instansiLabel }}</td><td class="data-colon">:</td><td>{{ $data['alamat_instansi'] }}</td></tr>
            </table>
            <p class="paragraph indent">
                Berdasarkan Peraturan Daerah Kota Pekanbaru Nomor 2 Tahun 2020 tentang Penataan Kecamatan di Kota Pekanbaru.
                Benar {{ $instansiLabel }} <strong>{{ $data['nama_instansi'] }}</strong> tersebut berdomisili di {{ $data['alamat_instansi'] }} RT. {{ $data['rt'] }} RW. {{ $data['rw'] }} Kelurahan Tobekgodang Kecamatan Binawidya Kota Pekanbaru.
                Sesuai Surat Keterangan RT. {{ $data['rt'] }} RW. {{ $data['rw'] }} Nomor: {{ $data['nomor_surat_rt'] }} tanggal {{ $data['tanggal_surat_rt_formatted'] }}.
                Surat keterangan ini digunakan untuk Persyaratan Pengurusan {{ $data['keperluan'] }}.
            </p>
            <p class="paragraph">Pada prinsipnya kami tidak keberatan memberikan izin {{ $instansiLabel }} dengan ketentuan sebagai berikut :</p>
            <ol class="conditions">
                <li>Yang bersangkutan dapat menjaga kebersihan, keindahan dan ketertiban (K – 3) dalam menjalankan usaha.</li>
                <li>Yang bersangkutan bekerja sama dengan Lurah setempat dalam menjaga kebersihan lingkungan.</li>
                <li>Yang bersangkutan telah melunasi Pajak Bumi dan Bangunan (PBB) tahun terakhir.</li>
            </ol>
            <p class="paragraph indent">Demikian disampaikan dan terima kasih.</p>
        @elseif ($variant === 'domisili')
            <p class="paragraph indent">
                Berdasarkan Surat Pengantar RT. {{ $data['rt'] }} RW. {{ $data['rw'] }} Kelurahan Tobekgodang Kecamatan Binawidya Kota Pekanbaru.
                Nama yang tersebut di atas benar berdomisili tempat tinggal di {{ $data['alamat_domisili'] }} RT. {{ $data['rt'] }} RW. {{ $data['rw'] }} Kelurahan Tobekgodang Kecamatan Binawidya Kota Pekanbaru.
                Surat keterangan ini digunakan untuk Persyaratan {{ $data['keperluan'] }}.
            </p>
            <p class="paragraph indent">Demikianlah surat keterangan ini kami buat untuk dapat dipergunakan sebagaimana mestinya.</p>
        @elseif ($variant === 'meninggal')
            <p class="paragraph indent">
                Berdasarkan Surat pernyataan pelapor dan Pengantar RT. {{ $data['rt'] }} RW. {{ $data['rw'] }} tanggal {{ $data['tanggal_surat_rt_formatted'] }}.
                Nama yang tersebut di atas benar berdomisili di {{ $data['alamat_domisili'] }} RT. {{ $data['rt'] }} RW. {{ $data['rw'] }} Kelurahan Tobekgodang Kecamatan Binawidya Kota Pekanbaru.
                Benar yang bersangkutan telah meninggal dunia pada hari <strong>{{ $data['hari_meninggal'] }}</strong>, tanggal <strong>{{ $data['tanggal_meninggal_formatted'] }}</strong>.
            </p>
            <p class="paragraph indent">Demikianlah surat keterangan ini kami buat untuk dapat dipergunakan sebagaimana mestinya.</p>
        @elseif ($variant === 'orang_sama')
            <p class="paragraph indent">
                Berdasarkan pernyataan yang bersangkutan dan Surat Pengantar RT. {{ $data['rt'] }} RW. {{ $data['rw'] }} Kelurahan Tobekgodang Kecamatan Binawidya Kota Pekanbaru.
                Terdapat perbedaan <strong>{{ $data['jenis_perbedaan'] }}</strong>, pada {{ $data['dokumen_pertama'] }} tertulis <strong>{{ $data['tertulis_pertama'] }}</strong>
                sedangkan pada {{ $data['dokumen_kedua'] }}@if ($data['tanggal_dokumen_kedua_formatted'] !== '-') tanggal {{ $data['tanggal_dokumen_kedua_formatted'] }}@endif tertulis <strong>{{ $data['tertulis_kedua'] }}</strong>.
                Perbedaan tersebut adalah orang yang sama. Surat keterangan ini digunakan untuk Persyaratan {{ $data['keperluan'] }}.
            </p>
            <p class="paragraph indent">Demikianlah surat keterangan ini kami buat untuk dapat dipergunakan sebagaimana mestinya.</p>
        @else
            <p class="paragraph indent">
                Berdasarkan Surat Pengantar RT. {{ $data['rt'] }} RW. {{ $data['rw'] }} Kelurahan Tobekgodang Kecamatan Binawidya Kota Pekanbaru.
                Nama yang tersebut di atas benar berdomisili di {{ $data['alamat_domisili'] }} RT. {{ $data['rt'] }} RW. {{ $data['rw'] }} Kelurahan Tobekgodang Kecamatan Binawidya Kota Pekanbaru.
                Benar nama yang tersebut di atas <strong>{{ $statementPhrase }}</strong>.
                Surat keterangan ini digunakan untuk Persyaratan Pengurusan {{ $data['keperluan'] }}.
            </p>
            <p class="paragraph indent">Demikianlah surat keterangan ini kami buat untuk dapat dipergunakan sebagaimana mestinya.</p>
        @endif
    @endif

    <table class="signature-wrap">
        <tr>
            <td class="signature-spacer"></td>
            <td class="signature-box">
                <div>Pekanbaru, {{ $issueDateFormatted }}</div>
                @if ($isDraft)
                    <div style="color: #991b1b; font-weight: bold; margin-top: 4px;">DRAF — BELUM DISAHKAN</div>
                    <div class="signature-space"></div>
                    <div style="font-style: italic; font-size: 9.5pt; color: #555555;">(Menunggu persetujuan &amp; TTE Lurah)</div>
                @else
                    <div>An. Camat Binawidya,</div>
                    <div class="tte-note">Ditandatangani Secara Elektronik Oleh:</div>
                    <div>{{ $lurahTitle }}</div>
                    <div class="signature-space"></div>
                    <div class="signer-name">{{ $lurahName !== '' ? $lurahName : '${nama_pengirim}' }}</div>
                @endif
            </td>
        </tr>
    </table>
</body>
</html>
