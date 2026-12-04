# Koreksi Desain Slipin

Dokumen ini mencatat penyesuaian yang berlaku di atas `docs/01-UIUX-Design-Slipin.md` berdasarkan hasil audit aksesibilitas, kontras WCAG 2.2 AA, dan perilaku Next.js 16.

## 1. Warna dan Kontras

- **`--ink-3` diubah dari `#6B7177` menjadi `#60666C`** agar rasio kontras teks tersier dan label terhadap `--bg` (`5,33:1`), `--surface` (`5,81:1`), dan `--surface-sunk` (`4,96:1`) memenuhi minimal `4,5:1`.
- **Token teks baru `--accent-ink: #8A5A12` dan `--warning-ink: #8A5A12`.** Token `--accent` dan `--warning` (`#B7791F`) hanya dipakai untuk isian, garis, ikon, dan seri grafik — dilarang untuk warna teks. Seluruh teks aksen atau peringatan memakai `--accent-ink` atau `--warning-ink`.
- **Token batas kontrol `--control-border: #8A8678`** dipakai khusus untuk garis batas kontrol interaktif (`Input`, `Select`, `Textarea`, `Button` varian sekunder, dan jalur `Toggle` saat nonaktif) agar kontras non-teks terhadap `--surface`, `--bg`, dan `--surface-sunk` memenuhi minimal `3:1`. Token `--border` dan `--border-strong` tetap khusus untuk garis dekoratif dan pemisah.

## 2. Tipografi dan Komponen

- **Label kecil memakai huruf biasa (sentence case):** tanpa `uppercase` dan tanpa tracking lebar; gunakan `text-xs` atau `text-sm` dengan `font-medium` serta warna `ink-3` atau `ink-2`.
- **Badge:** tinggi tetap `24px` (`h-6`) dengan radius `12px` (`rounded-lg`) sehingga tampak kapsul tanpa melebihi batas radius `12px`.
- **Target sentuh minimum:**
  - `Button` ukuran `md` bertinggi `44px` pada layar di bawah `640px` dan `40px` pada `640px` ke atas; ukuran `lg` selalu `48px`.
  - `Input`, `Select`, dan `Textarea` bertinggi minimal `44px`.
  - Area klik `Toggle` minimal `44x44px`.

## 3. Teknis Prototype (`cacheComponents` & Font)

- **`cacheComponents` aktif di `next.config.ts`:** kode di `src/lib/` dan `src/data/` tidak memakai `new Date()`, `Date.now()`, `Math.random()`, maupun `Intl` untuk pemrosesan tanggal. Semua tanggal dummy memakai string ISO tetap dengan konstanta `DEMO_TODAY = "2026-12-03"`.
- **Font lokal:** keluarga IBM Plex (`IBM Plex Sans` 400/500/600, `IBM Plex Mono` 500, `IBM Plex Serif` 500) dihosting sendiri di `src/fonts/` menggunakan `next/font/local` (lisensi SIL Open Font License 1.1).
