# Slipin

Laporan pendapatan bersih untuk pekerja gig, dibagikan hanya dengan persetujuan pekerja.

[Coba langsung](https://slipin-azure.vercel.app) | [Skenario demo](docs/08-Skenario-Demo.md)

![Next.js 16.5.0](https://img.shields.io/badge/Next.js-16.5.0-111c33?style=flat-square) ![React 19.3.1](https://img.shields.io/badge/React-19.3.1-111c33?style=flat-square) ![TypeScript 5](https://img.shields.io/badge/TypeScript-5-111c33?style=flat-square) ![Tailwind CSS 4.3.3](https://img.shields.io/badge/Tailwind_CSS-4.3.3-111c33?style=flat-square)

<img src="docs/screenshots/landing-hero-desktop.jpg" alt="Tampilan utama Slipin menampilkan judul nilai produk dan pratinjau kartu laporan pendapatan bersih pekerja gig" width="800" />

---

## Apa itu Slipin

Pekerja gig seperti pengemudi ojek daring dan kurir umumnya memperoleh penghasilan dari beberapa aplikasi sekaligus, tetapi aplikasi platform hanya menampilkan omzet kotor tanpa biaya kerja harian. Akibatnya, pekerja kesulitan menunjukkan penghasilan bersih yang sebenarnya saat mengajukan cicilan rumah, kendaraan, atau modal kerja.

Slipin menyusun ringkasan penghasilan bersih dari tangkapan layar rekap yang diunggah pekerja sendiri, mengurangi komponen biaya operasional bulanan, lalu menyajikannya sebagai laporan A4 standar dengan kode verifikasi dan tautan baca-saja berbatas waktu. Pemilik data menentukan pihak mana yang boleh melihat laporan dan dapat mencabut izin tersebut kapan saja.

Penggunaan aplikasi pekerja tidak dipungut biaya. Pendapatan layanan dirancang dari lembaga pembiayaan lewat biaya per laporan terverifikasi yang dibuka atas izin pekerja atau langganan portal; Slipin bukan perantara pinjaman, tidak memiliki tombol ajukan pinjaman, dan menampilkan batas cicilan aman maksimal 30% dari rata-rata pendapatan bersih.

| Angka bukti     | Keterangan & sumber                                                                                                                                                                                                                                                                                                                 |
| --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **73,07%**      | responden pengemudi ojol berpendapatan bersih di bawah Rp 100 ribu per hari. ([IDEAS, survei "Kondisi Ekonomi dan Kepemilikan Utang Ojol", 23-27 Agustus 2026 — Databoks Katadata, 5 November 2026](https://databoks.katadata.co.id/datapublish/2026/11/05/ideas-mayoritas-ojol-kantongi-pendapatan-harian-kurang-dari-rp100-ribu)) |
| **sekitar 91%** | pengemudi ojol punya utang atau cicilan berjalan. ([IDEAS bersama Great Edunesia dan Dompet Dhuafa, survei 23-27 Agustus 2026 — Katadata, 3 November 2026](https://katadata.co.id/digital/teknologi/6ae932a0d784e/riset-91-pengemudi-ojol-punya-utang-mayoritas-pernah-terlambat-bayar))                                            |
| **79,7%**       | dari pengemudi yang berutang, pernah terlambat membayar dalam tiga bulan terakhir. ([IDEAS bersama Great Edunesia dan Dompet Dhuafa, survei 23-27 Agustus 2026 — Katadata, 3 November 2026](https://katadata.co.id/digital/teknologi/6ae932a0d784e/riset-91-pengemudi-ojol-punya-utang-mayoritas-pernah-terlambat-bayar))           |

> Survei daring terhadap 531 pengemudi ojol di 51 kabupaten/kota, sampel nonacak lewat jaringan FSPEED; tidak mewakili seluruh pengemudi. Angka hanya berlaku untuk pengemudi ojol.

---

## Status proyek

Slipin adalah pratinjau produk fungsional menggunakan data ilustrasi lokal. Aplikasi ini **belum terhubung** ke sistem atau API Gojek, Grab, Maxim, maupun lembaga keuangan mana pun; seluruh pembacaan tangkapan layar, pembuatan berkas PDF, kode QR, dan tautan berbagi disimulasikan di peramban tanpa backend maupun penyimpanan persisten lintas sesi (selain draf lokal formulir biaya pada `localStorage`).

---

## Fitur

### 1. Halaman Publik (_Landing Page_)

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/landing-proof-desktop.jpg" alt="Bilah bukti riset pengemudi ojol dengan sumber dan catatan sampel" width="420" /></td>
    <td width="50%"><img src="docs/screenshots/landing-how-it-works-desktop.jpg" alt="Tiga langkah cara kerja Slipin: unggah, rapikan biaya, dan bagikan dengan izin" width="420" /></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/landing-net-vs-gross-desktop.jpg" alt="Perbandingan omzet kotor terhadap biaya kerja dan pendapatan bersih November 2026" width="420" /></td>
    <td><img src="docs/screenshots/landing-mobile.jpg" alt="Tampilan halaman utama Slipin pada layar ponsel 390 piksel" width="220" /></td>
  </tr>
</table>

Halaman utama menyampaikan nilai produk secara langsung beserta kartu pratinjau laporan yang dapat berinteraksi halus dengan kursor tanpa menghalangi pembacaan awal. Blok bukti menyajikan data riset ber-sumber, langkah tiga tahap menjelaskan alur kerja dari unggahan hingga persetujuan, dan blok perbandingan membedah selisih omzet kotor (`Rp 5.640.000`) terhadap potongan biaya (`-Rp 1.930.000`) dan bersih (`Rp 3.710.000`) dengan kontras tinggi pada latar terang.

### 2. Masuk dengan Nomor Ponsel (Simulasi OTP)

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/sign-in-desktop.jpg" alt="Layar masuk nomor ponsel Slipin beserta pilihan peran Pekerja atau Petugas pembiayaan" width="420" /></td>
    <td width="50%"><img src="docs/screenshots/sign-in-otp-desktop.jpg" alt="Layar masukan kode OTP 6 digit dengan petunjuk kode pratinjau 123456" width="420" /></td>
  </tr>
</table>

Pengguna dapat memilih peran **Pekerja** (`/app`) atau **Petugas pembiayaan** (`/lender`) sebelum memasukkan nomor ponsel Indonesia (`08`, `8`, `62`, atau `+62`). Input OTP 6 digit mendukung tempel kode sekaligus serta navigasi panah kiri/kanan dengan umpan balik kesalahan yang jelas.

### 3. Ringkasan Pekerja

<table>
  <tr>
    <td width="68%"><img src="docs/screenshots/dashboard-desktop.jpg" alt="Dashboard ringkasan pekerja menampilkan KPI bersih Rp 3.370.000, kapasitas aman Rp 1.011.000, grafik bulanan, dan status konsistensi Stabil" width="540" /></td>
    <td width="32%"><img src="docs/screenshots/dashboard-mobile.jpg" alt="Dashboard ringkasan pekerja pada layar ponsel dengan navigasi bawah" width="220" /></td>
  </tr>
</table>

Menampilkan pendapatan bersih rata-rata 6 bulan, perbandingan kotor vs biaya, batas kapasitas cicilan aman 30%, grafik batang bertumpuk per platform, label konsistensi (`Stabil`), serta tabel aktivitas terbaru. Pengubah rentang periode (`3`, `6`, `12` bulan) dan kontrol tampilan simulasi (`Normal`, `Kosong`, `Memuat`, `Data kurang dari 3 bulan`) memperbarui seluruh ringkasan secara instan.

### 4. Sumber Data (Alur 3 Langkah)

<img src="docs/screenshots/sources-review-desktop.jpg" alt="Langkah ketiga Sumber Data menampilkan tabel hasil baca tangkapan layar yang dapat disunting inline" width="760" />

Pekerja memilih platform sumber, mengunggah berkas tangkapan layar (JPG, PNG, PDF hingga 10 MB; nama mengandung kata `"buram"` mensimulasikan kegagalan baca), lalu meninjau dan menyunting angka serta tanggal langsung di tabel sebelum disimpan ke ringkasan sesi.

### 5. Biaya Operasional

<img src="docs/screenshots/expenses-desktop.jpg" alt="Formulir rincian biaya operasional bulanan dengan kalkulator perkiraan bensin dan ringkasan langsung" width="760" />

Pekerja mencatat komponen bensin, servis, pulsa, cicilan kendaraan, parkir/tol, dan lainnya per bulan dilengkapi kalkulator perkiraan BBM/daya otomatis serta panel ringkasan pendapatan bersih secara langsung. Draf perubahan disimpan sementara di peramban dengan pilihan pemulihan draf maupun pengembalian ke angka awal.

### 6. Simulasi Cicilan Aman

<table>
  <tr>
    <td width="68%"><img src="docs/screenshots/simulation-desktop.jpg" alt="Kalkulator simulasi cicilan KPR dengan meteran zona Aman 30%, Waspada, dan Berisiko" width="540" /></td>
    <td width="32%"><img src="docs/screenshots/simulation-mobile.jpg" alt="Simulasi cicilan aman pada layar ponsel" width="220" /></td>
  </tr>
</table>

Menghitung perkiraan cicilan bulanan dari nominal, tenor, dan perkiraan bunga lalu memetakannya ke meteran visual tiga zona: **Aman (`<= 30%`)**, **Waspada (`31-40%`)**, dan **Berisiko (`> 40%`)**. Sesuai prinsip produk, layar ini menegaskan tidak ada tombol ajukan pinjaman.

### 7. Laporan Pendapatan (Dokumen A4) & Privasi

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/report-a4-desktop.jpg" alt="Pratinjau dokumen laporan pendapatan ukuran A4 lengkap dengan tabel bulanan dan nomor laporan" width="420" /></td>
    <td width="50%"><img src="docs/screenshots/privacy-desktop.jpg" alt="Pusat privasi dan persetujuan menampilkan daftar lembaga berizin, riwayat akses, dan hapus data dua langkah" width="420" /></td>
  </tr>
</table>

- **Laporan (`/app/reports`)**: Pratinjau dokumen A4 dengan pengaturan komponen (rincian platform, biaya, simulasi), kode verifikasi + QR ilustrasi, modal pembuatan tautan berbagi (`24 jam`, `7 hari`, `30 hari`), serta gaya cetak A4.
- **Privasi (`/app/privacy`)**: Daftar pihak dengan status akses (`Aktif`, `Kedaluwarsa`, `Dicabut`), pencabutan izin satu klik, log riwayat pembukaan, ekspor JSON pribadi, serta dialog konfirmasi penghapusan data dua langkah.

### 8. Portal Pembiayaan & Detail Pemohon

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/lender-list-desktop.jpg" alt="Portal lembaga pembiayaan menampilkan 4 kartu KPI berbasis akses aktif dan tabel pemohon tersamar" width="420" /></td>
    <td width="50%"><img src="docs/screenshots/lender-detail-desktop.jpg" alt="Halaman detail pemohon A*** S****** menampilkan rata-rata bersih, kapasitas aman, label Stabil, dan tren 6 bulan" width="420" /></td>
  </tr>
</table>

- **Daftar Pemohon (`/lender`)**: Identitas pekerja disamarkan (`A*** S******`). Agregat KPI dihitung hanya dari pemohon berstatus akses aktif (`9` dari `12` pemohon); tersedia pencarian kata kunci, filter status/rentang bersih/tanggal akses, dan ekspor CSV simulasi.
- **Detail Pemohon (`/lender/[id]`)**: Menampilkan tren bersih 6 bulan, tanda perhatian otomatis (penurunan >10% atau kepercayaan sumber sedang), aksi tandai terverifikasi/minta data tambahan, serta penyembunyian angka finansial otomatis apabila izin telah berakhir atau dicabut.

---

## Coba dalam 2 menit

Buka [https://slipin-azure.vercel.app](https://slipin-azure.vercel.app) (atau jalankan secara lokal):

1. Klik **Coba Slipin** untuk menuju `/sign-in` (karena belum ada sesi sungguhan, Anda juga dapat membuka `/app` atau `/lender` secara langsung).
2. Pilih peran **Pekerja**, isi nomor ponsel contoh valid `081234564821`, klik **Kirim kode**, lalu masukkan kode pratinjau **`123456`**.
3. Di **Ringkasan** (`/app`), periksa angka bersih rata-rata dan ubah rentang bulan (`3` / `6` / `12` bulan).
4. Buka **Sumber Data** (`/app/sources`), unggah gambar apa saja untuk melihat simulasi hasil baca, lalu buka **Biaya** (`/app/expenses`) untuk mengubah nominal biaya bulanan.
5. Buka **Simulasi** (`/app/simulation`) untuk melihat zona **Waspada** pada skenario KPR bawaan, lalu buka **Laporan** (`/app/reports`) dan klik **Bagikan tautan**.
6. Kembali ke `/sign-in` dan masuk sebagai **Petugas pembiayaan** (atau buka `/lender`), lalu klik **Detail** pada baris pertama **`A*** S******`** (`/lender/pmh-01`).

---

## Angka kunci data demo

| Metrik / Skenario                                      | Nilai                                                                     | Sumber kode                                       |
| ------------------------------------------------------ | ------------------------------------------------------------------------- | ------------------------------------------------- |
| Pendapatan bersih rata-rata (`Jun-Nov 2026`)           | **Rp 3.370.000** / bulan                                                  | `src/data/pendapatan.ts`, `biaya.ts`              |
| Pendapatan kotor rata-rata (`Jun-Nov 2026`)            | **Rp 5.168.333** / bulan                                                  | `src/data/pendapatan.ts`                          |
| Biaya operasional rata-rata (`Jun-Nov 2026`)           | **Rp 1.798.333** / bulan                                                  | `src/data/biaya.ts`                               |
| Kapasitas cicilan aman (`30%`)                         | **Rp 1.011.000** / bulan                                                  | `src/lib/income.ts`                               |
| Simulasi KPR bawaan (`Rp 180 jt`, `240` bln, `5%/thn`) | **Rp 1.187.920** / bulan (**35,2%**, zona **Waspada**)                    | `src/data/konstanta.ts`, `src/lib/installment.ts` |
| Laporan contoh                                         | `SLP-2026-1203-4821` · `VER-SLP-4821-86A9` (`6` baris bulanan)            | `src/data/laporan.ts`                             |
| KPI portal pembiayaan (`/lender`, 12 pemohon total)    | **Akses aktif: 9** · **Terverifikasi: 3** · **Rata-rata bersih: 3,73 jt** | `src/lib/lender.ts`, `src/data/pemohon.ts`        |

---

## Sorotan teknis

- **Arsitektur & Stack**: Next.js `16.5.0` (_Cache Components_, _Partial Prefetching_, Turbopack), React `19.3.1`, TypeScript strict, Tailwind CSS `4.3.3`, dan tiga _variable font_ lokal (`Plus Jakarta Sans`, `Fraunces`, `JetBrains Mono`) dengan `display: "swap"`.
- **Zero library UI & chart eksternal**: Primitif komponen (`Button`, `Card`, `DataTable`, `Dialog`, `Dropzone`, `Stepper`), grafik SVG responsif, dan tata letak dokumen A4 cetak dibangun sendiri di `src/components/`.
- **Aksesibilitas**: Kontras piksel terverifikasi WCAG 2.2 AA (`4,5:1` teks normal, `3:1` teks besar), navigasi keyboard penuh, jebakan fokus modal dengan pemulihan fokus, tautan lewati (`#konten`), dukungan `prefers-reduced-motion`, media `@media print` yang menampakkan semua blok `Reveal`, dan nilai tunggal pembaca layar pada `CountUpText`.
- **SEO teknis & pratinjau tautan**: Metadata per rute (`noindex, nofollow` pada `/sign-in`, `/app/*`, `/lender/*`, dan `noindex` pada 404 tanpa tag `canonical`), data terstruktur JSON-LD (`WebSite`, `Organization`, `WebApplication`, `FAQPage`) di `/`, `robots.txt`, `sitemap.xml`, `manifest.webmanifest`, serta gambar `opengraph-image`, `twitter-image` (`1200x630`), dan `apple-icon` (`180x180`).
- **Performa (Lighthouse)**: Diukur pada build produksi lokal (`next start`) pada tanggal `2026-12-06`:

| Rute           | Perf (M / D) | A11y (M / D) | Best Practices (M / D) | SEO (M / D) | LCP (Desktop) |
| -------------- | ------------ | ------------ | ---------------------- | ----------- | ------------- |
| `/`            | 99 / 100     | 100 / 100    | 100 / 100              | 100 / 100   | 269 ms        |
| `/for-lenders` | 99 / 100     | 100 / 100    | 100 / 100              | 100 / 100   | 217 ms        |
| `/sign-in`     | 99 / 100     | 100 / 100    | 100 / 100              | 63 / 63     | 214 ms        |
| `/app`         | 99 / 100     | 100 / 100    | 100 / 100              | 63 / 63     | 214 ms        |
| `/lender`      | 99 / 100     | 100 / 100    | 100 / 100              | 63 / 63     | 227 ms        |

> Skor SEO `63` pada `/sign-in`, `/app`, dan `/lender` disebabkan secara sengaja oleh `<meta name="robots" content="noindex, nofollow">` (audit `is-crawlable`) agar rute aplikasi privat tidak diindeks mesin pencari.

- **Disiplin kode & pengujian**: Batas maksimal 300 baris per berkas kode dijaga oleh aturan ESLint `max-lines` dan tes otomatis; **20 file / 130 unit test** Vitest; seluruh warna memakai token CSS di `src/styles/tokens.css`; tanggal deterministik berbasis `DEMO_TODAY` (`"2026-12-03"`) tanpa ketergantungan `new Date()`/`Intl`. Metadata rute dan ikon aplikasi lokal dikonfigurasi lewat `Metadata` Next.js dan `src/app/icon.svg`.

---

## Menjalankan secara lokal

Prasyarat: **Node.js `22.x`** (`>= 22.13.0`, lihat `.nvmrc` dan `.node-version`) dan npm `>= 10`.

```bash
# Pasang dependensi (gunakan fnm bila terpasang)
fnm exec --using=22 npm ci

# Jalankan server pengembangan (menyertakan galeri internal /dev/*)
fnm exec --using=22 npm run dev

# Pemeriksaan kualitas & unit test
fnm exec --using=22 npm run lint
fnm exec --using=22 npm run typecheck
fnm exec --using=22 npm run format:check
fnm exec --using=22 npm test

# Bangun dan jalankan versi produksi (/dev/* tidak disertakan)
fnm exec --using=22 npm run build
fnm exec --using=22 npm run start
```

> Galeri pengembangan (`/dev/ui`, `/dev/ui-data`, `/dev/charts`, `/dev/tokens`) memakai ekstensi `.dev.tsx` dan hanya dikenali saat `npm run dev` melalui konfigurasi `pageExtensions` di `next.config.ts`. Pada build produksi, rute `/dev/*` tidak dibangun dan menghasilkan `404`.

---

## Peta rute

| Rute              | Layar             | Ringkasan                                                                        | Status                        |
| ----------------- | ----------------- | -------------------------------------------------------------------------------- | ----------------------------- |
| `/`               | Landing           | Pengenalan produk, riset bukti, cara kerja, perbandingan kotor vs bersih, FAQ    | Publik (diindeks)             |
| `/for-lenders`    | Untuk Pembiayaan  | Manfaat portal, model kerja sama, dan batasan pratinjau                          | Publik (diindeks)             |
| `/sign-in`        | Masuk & OTP       | Autentikasi simulasi nomor ponsel dan OTP `123456`                               | Publik (`noindex`)            |
| `/app`            | Ringkasan         | KPI bersih, kapasitas aman 30%, grafik pendapatan, konsistensi, aktivitas        | Area pekerja (`noindex`)      |
| `/app/sources`    | Sumber Data       | Alur 3 langkah unggah dan penyuntingan hasil baca tangkapan layar                | Area pekerja (`noindex`)      |
| `/app/expenses`   | Biaya Operasional | Kalkulator perkiraan bensin dan formulir biaya bulanan                           | Area pekerja (`noindex`)      |
| `/app/simulation` | Simulasi Cicilan  | Kalkulator angsuran dan meteran zona Aman / Waspada / Berisiko                   | Area pekerja (`noindex`)      |
| `/app/reports`    | Laporan A4        | Pratinjau cetak A4, pengaturan komponen, dan modal tautan bagikan berbatas waktu | Area pekerja (`noindex`)      |
| `/app/privacy`    | Privasi           | Pengaturan izin per lembaga, riwayat akses, unduh JSON pribadi, & hapus data     | Area pekerja (`noindex`)      |
| `/lender`         | Daftar Pemohon    | KPI akses aktif, filter multi-kriteria, tabel pemohon tersamar, ekspor CSV       | Portal pembiayaan (`noindex`) |
| `/lender/[id]`    | Detail Pemohon    | Rincian `pmh-01` s.d. `pmh-12`, tanda perhatian, pengamanan akses berakhir       | Portal pembiayaan (`noindex`) |

---

## Struktur proyek

```text
├── docs/                  # Dokumen desain, breakdown tugas, koreksi visual, skenario demo & screenshots
├── src/
│   ├── app/               # Rute App Router ((public), app, lender, sign-in, dev/*.dev.tsx, proxy, css)
│   ├── components/        # Komponen UI, grafik SVG, auth, dashboard, laporan, portal, motion, shell
│   ├── data/              # Data ilustrasi bertipe dan skenario tetap
│   ├── fonts/             # Berkas variable font WOFF2 lokal
│   ├── lib/               # Kalkulasi bersih, cicilan, kalender deterministik, filter portal, unit test
│   └── styles/            # Token desain (tokens.css), gaya Light Luxury, dan print.css
├── next.config.ts         # Pengaturan pageExtensions produksi dan Cache Components
└── vitest.config.mts      # Konfigurasi pengujian unit Vitest
```

---

## Dokumentasi

- [`docs/01-UIUX-Design-Slipin.md`](docs/01-UIUX-Design-Slipin.md) — Spesifikasi UI/UX lengkap, arsitektur layar S1 sampai S10, microcopy, dan aturan aksesibilitas.
- [`docs/02-Task-Breakdown-Slipin.md`](docs/02-Task-Breakdown-Slipin.md) — Rincian rencana eksekusi per fase beserta kriteria penerimaan dan skenario demo.
- [`docs/03-Koreksi-Desain.md`](docs/03-Koreksi-Desain.md) — Catatan penyesuaian kontras WCAG 2.2 AA dan adaptasi Next.js 16 di atas dokumen desain awal.
- [`docs/04-Koreksi-Visual.md`](docs/04-Koreksi-Visual.md) — Penetapan arah visual awal halaman publik dengan karakter antarmuka finansial hangat.
- [`docs/05-Koreksi-Visual-Luxury.md`](docs/05-Koreksi-Visual-Luxury.md) — Eksplorasi palet tiga warna editorial fintech beserta aturan tipografi dan spasi.
- [`docs/06-Koreksi-Visual-Luxury-V2.md`](docs/06-Koreksi-Visual-Luxury-V2.md) — Spesifikasi variasi tema gelap mendalam untuk halaman publik sebelum penyelarasan akhir.
- [`docs/07-Koreksi-Visual-Light-Luxury.md`](docs/07-Koreksi-Visual-Light-Luxury.md) — Penguncian tema akhir _Light Luxury_ yang diterapkan konsisten di seluruh rute.
- [`docs/08-Skenario-Demo.md`](docs/08-Skenario-Demo.md) — Panduan pembawaan demo langsung 5 menit, jalur ringkas 3 menit, dan rencana cadangan.

---

## Batasan dan rencana

Karena seluruh komponen masih berjalan sebagai pratinjau sisi klien, beberapa kapabilitas berikut menjadi arah pengembangan lanjutan:

- Integrasi mesin pembacaan dokumen (_OCR_) sungguhan beserta verifikasi kecocokan periode tangkapan layar.
- Autentikasi OTP nyata, basis data terenkripsi untuk riwayat pekerja, dan penyimpanan tautan berbagi berbasis server yang tahan muat ulang.
- Uji coba alur pertukaran laporan dengan mitra lembaga pembiayaan sungguhan beserta mekanisme audit izin tingkat server.
