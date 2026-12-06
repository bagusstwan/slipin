# Slipin

**Slipin** adalah prototype frontend platform laporan pendapatan bersih terverifikasi untuk pekerja ekonomi gig (pengemudi ojek daring, kurir, dan pekerja lepas multi-platform) di Indonesia. Pekerja dapat menyatukan catatan penghasilan dari berbagai aplikasi, memperhitungkan biaya operasional harian, menguji kapasitas cicilan aman, serta membagikan laporan standar berbasis persetujuan kepada lembaga pembiayaan.

> Prototype ini disusun untuk keperluan tugas kuliah **Teknopreneur**. Seluruh data pekerja, transaksi, verifikasi OCR, riwayat akses, dan daftar pemohon di portal lembaga merupakan data contoh lokal (_dummy_) untuk demonstrasi alur produk, bukan layanan keuangan resmi atau penilaian kelayakan kredit langsung.

---

## 1. Alasan Desain & Arsitektur

- **Tema _Light Luxury_ yang tenang dan berfokus angka**: Latar hangat terang (`#faf9f7`) dipadukan aksen emas teredam (`#c9a45e` / tinta `#7a5c22`) serta navy gelap (`#111c33`) untuk blok penekanan, menjaga keterbacaan tabel dan grafik finansial tanpa visual berlebih.
- **Pemisahan tegas dua sisi pengguna**: Alur **Pekerja** (`/app/*`) berpusat pada penyusunan penghasilan bersih dan kendali izin data; portal **Lembaga Pembiayaan** (`/lender/*`) hanya membaca ringkasan pemohon yang berstatus akses aktif dengan identitas disamarkan (`A*** S******`).
- **Kendali privasi eksplisit**: Setiap pembagian tautan memiliki tanggal mulai, masa berlaku, dan hak cabut instan di `/app/privacy`, dengan pembatasan data terverifikasi secara jujur di antarmuka dokumen.
- **Arsitektur _Server-First_**: Sebagian besar blok pemasaran dan halaman pembungkus dirender di server, sementara interaktivitas klien terisolasi pada komponen daun (_charts_, tabel filter, formulir unggah, simulator, dan modal).

---

## 2. Alur Produk & Peta Rute

### Rute Publik & Autentikasi

- `/` — Halaman utama (_Hero_, bukti konsep, cara kerja 4 langkah, perbandingan bersih vs kotor, segmen lembaga & keamanan akses, FAQ).
- `/for-lenders` — Penjelasan manfaat dan batasan prototype khusus mitra pembiayaan (akses menuju `/lender`).
- `/sign-in` — Alur masuk / daftar dua tahap menggunakan nomor ponsel Indonesia dan OTP prototype (`123456`).

### Rute Aplikasi Pekerja (`/app/*`)

- `/app` — **Ringkasan** (Dashboard S4): rata-rata pendapatan bersih 6 bulan, kapasitas cicilan aman 30%, skor konsistensi, grafik pendapatan & aktivitas terbaru.
- `/app/sources` — **Sumber Data** (S3): unggah tangkapan layar rekap mingguan (JPG/PNG/PDF maks. 10 MB), simulasi baca OCR, serta konfirmasi baris pendapatan.
- `/app/expenses` — **Biaya Operasional** (S5): rincian bensin, servis, pulsa, cicilan kendaraan, parkir/tol, dan biaya lainnya.
- `/app/simulation` — **Simulasi Cicilan Aman** (S6): kalkulator KPR/kendaraan/usaha/multiguna dengan meteran zona _Aman_, _Hati-hati_, dan _Berisiko_.
- `/app/reports` — **Laporan Pendapatan** (S7): pratinjau dokumen **A4**, modal tautan berbagi (masa berlaku 24 jam / 7 hari / 30 hari), unduh JSON, dan mode cetak PDF.
- `/app/privacy` — **Privasi & Persetujuan** (S8): daftar lembaga dengan akses aktif/kedaluwarsa/dicabut, aksi cabut akses, serta log riwayat akses.

### Rute Portal Lembaga Pembiayaan (`/lender/*`)

- `/lender` — **Daftar Pemohon** (S9): KPI ringkas khusus pemohon berakses aktif, pencarian nama samar/kota, filter status/rentang bersih/tanggal akses, dan ekspor CSV.
- `/lender/[id]` — **Detail Pemohon** (S10): profil singkat tersamar (`pmh-01` s.d. `pmh-12`), tren bersih 6 bulan, rincian sumber terverifikasi, deteksi penurunan >10%, dan cetak/ekspor laporan.
- `/dev/*` — Galeri token, grafik, dan UI internal; **dinonaktifkan otomatis** (`404` via `src/proxy.ts`) ketika aplikasi berjalan pada mode produksi (`next start`).

---

## 3. Teknologi & Arsitektur

- **Framework**: Next.js `16.5.0` (App Router, Turbopack, Cache Components) & React `19.3.1`
- **Bahasa**: TypeScript `5` (strict mode)
- **Styling**: Tailwind CSS `4.3.3` + token CSS terpusat di `src/styles/tokens.css` & `src/styles/luxury-v2.css`
- **Ikon & Grafis**: `lucide-react` `1.87.0` + komponen grafik SVG kustom responsif (`src/components/charts/`)
- **Tipografi Lokal**: _Variable fonts_ `Plus Jakarta Sans`, `Fraunces`, dan `JetBrains Mono` di `src/fonts/` (dioptimalkan lewat `next/font/local`, `display: "swap"`)
- **Pengujian & Kualitas**: Vitest `5.1.2`, ESLint `10` (`eslint-config-next`), Prettier `3.10.2` + `prettier-plugin-tailwindcss`

---

## 4. Prasyarat & Cara Menjalankan Lokal

- **Node.js**: versi **`22.x`** (`>= 22.13.0`, lihat `.nvmrc` dan `.node-version`)
- **npm**: versi `>= 10`

```bash
# 1. Pastikan menggunakan Node 22 (contoh dengan fnm atau nvm)
fnm use 22

# 2. Pasang dependensi secara deterministik
npm ci

# 3. Jalankan server pengembangan (http://localhost:3000)
npm run dev

# 4. Atau bangun & jalankan build produksi
npm run build
npm run start
```

---

## 5. Skrip Kualitas & Pengujian

| Perintah               | Fungsi                                        |
| ---------------------- | --------------------------------------------- |
| `npm run lint`         | Memeriksa aturan ESLint + Next.js             |
| `npm run typecheck`    | Menjalankan `next typegen` dan `tsc --noEmit` |
| `npm run format:check` | Memverifikasi format Prettier seluruh proyek  |
| `npm run format`       | Merapikan format kode dengan Prettier         |
| `npm run test`         | Menjalankan seluruh unit test (`vitest run`)  |
| `npm run build`        | Membuild bundle produksi Next.js              |

---

## 6. Kredensial & Rute Demo

- **Masuk OTP (`/sign-in`)**:
  - Nomor ponsel contoh: `081234564821` (menerima awalan `08`, `8`, `62`, atau `+62`, panjang 9–13 digit setelah `62`).
  - Kode OTP tetap prototype: **`123456`**.
- **Tautan cepat demo tanpa login ulang**:
  - Aplikasi Pekerja: `/app` (`Andi Saputra`, periode `Jun-Nov 2026`, bersih rata-rata `Rp 3.370.000`, kapasitas aman `Rp 1.011.000`, status konsistensi `Stabil`).
  - Portal Lembaga: `/lender` dan detail contoh `/lender/pmh-01`.
  - Halaman informasi mitra: `/for-lenders`.

---

## 7. Skenario Demo 5 Menit

Panduan lengkap pembawaan presentasi **5 menit** (beserta skenario ringkas **3 menit** dan rencana cadangan) tersedia pada dokumen terpisah:

- [`docs/08-Skenario-Demo.md`](docs/08-Skenario-Demo.md)

Ringkasan pembagian waktu:

1. `0:00 - 0:45` — `/` (Masalah pekerja gig, pratinjau laporan, bersih vs kotor).
2. `0:45 - 1:30` — `/sign-in` -> `/app` (Masuk nomor ponsel + OTP `123456`, KPI bersih `Rp 3.370.000`).
3. `1:30 - 2:25` — `/app/sources` -> `/app/expenses` (Unggah tangkapan layar & penyesuaian biaya operasional).
4. `2:25 - 3:20` — `/app/simulation` -> `/app/reports` (Simulasi zona cicilan aman 30% + dokumen A4 & Bagikan).
5. `3:20 - 4:05` — `/app/privacy` (Status lembaga, masa berlaku akses, dan simulasi cabut akses).
6. `4:05 - 5:00` — `/lender` -> `/lender/pmh-01` (Ringkasan pemohon berakses aktif, filter, dan ekspor).

---

## 8. Struktur Folder

```text
.
├── docs/                       # Spesifikasi desain, breakdown tugas, koreksi visual, & skenario demo
├── public/                     # Aset statis publik
├── src/
│   ├── app/
│   │   ├── (public)/           # Halaman pemasaran (/, /for-lenders)
│   │   ├── app/                # Aplikasi pekerja (/app, sources, expenses, simulation, reports, privacy)
│   │   ├── dev/                # Galeri komponen & token internal (diblokir 404 pada build produksi)
│   │   ├── lender/             # Portal pemberi pembiayaan (/lender, /lender/[id])
│   │   ├── sign-in/            # Masuk & verifikasi OTP prototype
│   │   ├── globals.css         # Utilitas Tailwind v4, animasi Reveal, aturan media cetak
│   │   ├── icon.svg            # Ikon SVG aplikasi
│   │   └── layout.tsx          # Root layout & font lokal (Plus Jakarta Sans, JetBrains Mono, Fraunces)
│   ├── components/
│   │   ├── auth/               # Alur OTP masuk
│   │   ├── charts/             # Grafik SVG tren & meteran zona cicilan
│   │   ├── dashboard/          # Kartu KPI & aktivitas ringkasan pekerja
│   │   ├── expenses/           # Formulir biaya operasional
│   │   ├── lender/             # Tabel & KPI portal lembaga
│   │   ├── lender-detail/      # Halaman rincian pemohon & analisis tren
│   │   ├── marketing/          # Seksi halaman publik & navbar
│   │   ├── motion/             # Komponen Reveal, CountUpText, HeroTiltFrame
│   │   ├── privacy/            # Pusat akses & riwayat izin
│   │   ├── reports/            # Pratinjau dokumen A4, modal bagikan, panel ekspor
│   │   ├── shell/              # Kerangka navigasi responsif pekerja & lembaga
│   │   ├── simulation/         # Kalkulator cicilan aman
│   │   ├── sources/            # Alur unggah & konfirmasi OCR
│   │   └── ui/                 # Primitif UI aksesibel (Button, Card, Dialog, Dropzone, Table, Toast)
│   ├── data/                   # Data contoh terstruktur (pekerja, pendapatan, biaya, pemohon, akses)
│   ├── fonts/                  # Berkas font lokal WOFF2
│   ├── lib/                    # Fungsi kalkulasi bersih, cicilan, format tanggal/rupiah, filter lender
│   ├── styles/                 # Token warna/jarak (tokens.css), gaya Light Luxury, dan print.css
│   └── proxy.ts                # Penjagaan rute produksi (/dev -> 404, validasi ID pemohon)
└── vitest.config.mts           # Konfigurasi unit test
```

---

## 9. Catatan & Keterbatasan Prototype

- **Data statis terpusat**: Angka pekerja contoh (`Andi Saputra`, `Jun-Nov 2026`, `DEMO_TODAY = 2026-12-03`) serta 12 pemohon portal (`pmh-01` s.d. `pmh-12`) bersumber dari `src/data/*`.
- **Simulasi sisi klien**: Proses unggah & baca OCR, penyesuaian biaya di `/app/expenses`, perubahan skenario cicilan, serta pencabutan akses sementara berjalan di memori peramban (_browser state_) tanpa basis data atau backend eksternal.
- **Bukan jaminan kredit**: Perhitungan kapasitas cicilan aman (rasio `30%` dari pendapatan bersih rata-rata) bersifat edukatif dan tidak menggantikan proses analisis underwriting resmi bank atau lembaga keuangan.
