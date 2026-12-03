# Slipin

Slipin adalah prototype frontend platform laporan pendapatan bersih terverifikasi untuk pekerja gig (ojol, kurir, dan freelancer). Aplikasi ini mengubah riwayat pendapatan dari berbagai platform menjadi ringkasan pendapatan bersih setelah biaya operasional, simulasi kapasitas cicilan aman, serta dokumen laporan yang dapat dibagikan kepada lembaga pembiayaan berdasarkan persetujuan pekerja.

## Prasyarat

- Node.js `>= 20.18.0` (lihat `.nvmrc`)
- npm `>= 10`

## Cara Menjalankan

```bash
# Pasang dependensi
npm install

# Jalankan server pengembangan
npm run dev

# Bangun aplikasi untuk produksi
npm run build

# Jalankan linter
npm run lint

# Periksa tipe TypeScript
npm run typecheck
```

## Struktur Folder Ringkas

```text
src/
├── app/
│   ├── (publik)/        # Halaman landing (/)
│   ├── masuk/           # Halaman masuk / daftar (/masuk)
│   ├── app/             # Aplikasi pekerja (/app/*)
│   └── pembiayaan/      # Portal pemberi pembiayaan (/pembiayaan/*)
├── components/
│   ├── ui/              # Komponen dasar UI
│   ├── charts/          # Komponen grafik
│   ├── layout/          # Komponen kerangka halaman
│   └── report/          # Komponen pratinjau laporan
├── data/                # Data dummy bertipe
├── lib/                 # Utilitas format dan kalkulasi
└── styles/              # Stylesheet dan token desain
```

## Catatan

Prototype untuk tugas kuliah Teknopreneur. Semua data adalah data dummy.

Font IBM Plex (Sans, Mono, dan Serif) dihosting sendiri di `src/fonts` dan berlisensi SIL Open Font License 1.1.
