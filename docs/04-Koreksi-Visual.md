# Koreksi Visual Halaman Publik Slipin

Dokumen ini menetapkan arah visual baru untuk prototype Slipin agar tampil hangat, modern, berkarakter Indonesia, dan tepercaya. **Dokumen ini mengalahkan `docs/01-UIUX-Design-Slipin.md` dan `docs/03-Koreksi-Desain.md` untuk seluruh keputusan visual**, dengan tetap mempertahankan prinsip aksesibilitas WCAG 2.2 AA (`4,5:1` untuk teks, `3:1` untuk batas non-teks dan elemen grafis) serta batasan teknis `cacheComponents` (`src/data/` dan `src/lib/`).

---

## 1. Dasar Pemilihan Arah Gaya (`ui-ux-pro-max`)

Hasil skrip pencarian `ui-ux-pro-max` dengan query `"fintech income report for gig workers, trust, Indonesia, mobile-first"` menghasilkan pola **Trust & Authority + Conversion** dengan palet bawaan korporat dingin (`#0F172A` / `#1E3A8A`). Arah korporat dingin tersebut **ditolak** karena terasa kaku, datar, dan berjarak bagi pekerja gig Indonesia.

Sebagai gantinya, dari pencarian lanjutan domain `style`, `color`, dan `typography` pada `ui-ux-pro-max`, dipilih **SATU** arah gaya terpadu:

### **Arah Gaya: Warm Editorial Fintech**
- **Karakter:** Hangat, jujur, membumi, terstruktur, dan berwibawa. Terinspirasi dari buku catatan keuangan dan tanda terima kertas yang rapi, bukan portal bank korporat yang dingin.
- **Prinsip Komposisi:**
  - Ritme antarblok divariasikan lewat lebar kolom asimetris, kontras permukaan hangat (`--bg`, `--surface`, `--surface-sunk`), dan kepadatan konten yang diselingi napas editorial.
  - Gradien lembut satu hue (`--bg` menuju `--surface-sunk` di hero; `--primary` menuju `--primary-hover` di CTA penutup) dipadu motif SVG geometris tipis di latar, serta animasi masuk ringan murni CSS yang tunduk pada `prefers-reduced-motion: reduce`.
  - Pratinjau produk hero dibingkai dalam tampilan perangkat bergaya ponsel/lembar laporan dengan rotasi halus (`rotate-[1.25deg]` di desktop) dan bayangan berlapis agar terasa nyata dan hidup.

---

## 2. Palet Warna (1 Aksen Utama + 1 Pendamping)

Semua warna disusun di atas satu ramp netral gading hangat untuk menjaga keselarasan antarkomponen (termasuk `/app`, `/pembiayaan`, dan `/dev/tokens`).

| Token | Nilai Lama | Nilai Baru | Peran & Rasio Kontras Terukur |
|---|---|---|---|
| `--bg` | `#F6F5F1` | `#FBF8F3` | Latar gading hangat utama |
| `--surface` | `#FFFFFF` | `#FFFFFF` | Permukaan kartu & panel terangkat |
| `--surface-sunk` | `#EFEDE6` | `#F3EEE4` | Latar oat hangat untuk header tabel & blok selingan |
| `--border` | `#DEDBD1` | `#E4DDD0` | Garis pemisah dekoratif hangat |
| `--border-strong` | `#C4C0B2` | `#C9BFAE` | Pemisah beraksen hangat |
| `--control-border` | `#8A8678` | `#7D7567` | Garis batas kontrol interaktif (`4,55:1` di `--surface`, `3,94:1` di `--surface-sunk`) |
| `--ink` | `#14181B` | `#171A18` | Teks utama (`17,54:1` di `--surface`, `16,56:1` di `--bg`) |
| `--ink-2` | `#454B50` | `#434945` | Teks sekunder (`9,22:1` di `--surface`, `8,70:1` di `--bg`) |
| `--ink-3` | `#60666C` | `#5E635E` | Teks tersier/meta (`6,14:1` di `--surface`, `5,79:1` di `--bg`, `5,31:1` di `--surface-sunk`) |
| **`--primary`** *(Aksen Utama)* | `#0B5B55` | `#0D6B57` | Emerald hutan hangat untuk CTA & tautan (`6,45:1` putih di atas primer, `6,08:1` di `--bg`) |
| `--primary-hover` | `#084B46` | `#095243` | Status hover aksen utama (`9,13:1` putih di atas hover) |
| `--primary-soft` | `#E1EFEC` | `#E3F2EC` | Latar lembut aksen utama (`15,18:1` untuk `--ink`) |
| **`--accent`** *(Pendamping)* | `#B7791F` | `#C26D1F` | Terakota-amber hangat untuk isian, garis, ikon, seri grafik 2 |
| `--accent-soft` | `#F8EDD5` | `#FDF0E1` | Latar lembut sorotan pendamping (`8,22:1` untuk `--ink-2`) |
| `--accent-ink` | `#8A5A12` | `#8C4A0E` | Teks aman bernuansa terakota (`6,77:1` di `--surface`, `6,04:1` di `--accent-soft`) |
| `--success` / `--success-soft` | `#1E7A46` / `#E0F1E7` | `#16794B` / `#E3F3EA` | Status terverifikasi & aman (`4,72:1` di `--success-soft`) |
| `--warning` / `--warning-soft` / `--warning-ink` | `#B7791F` / `#F8EDD5` / `#8A5A12` | `#C26D1F` / `#FDF0E1` / `#8C4A0E` | Selaras dengan token pendamping |
| `--danger` / `--danger-soft` | `#B3322B` / `#F7E3E1` | `#B8332A` / `#FCE8E6` | Error & potongan biaya (`5,92:1` di `--surface`, `5,03:1` di `--danger-soft`) |
| `--info` / `--info-soft` | `#2B5C8A` / `#E0EAF3` | `#265C8C` / `#E5EFF7` | Status informasi (`6,02:1` di `--info-soft`) |
| `--chart-1`..`4` | `#0B5B55`, `#B7791F`, `#6B7177`, `#2B5C8A` | `#0D6B57`, `#C26D1F`, `#646B66`, `#265C8C` | Seri grafik konsisten dengan tema baru |

---

## 3. Pasangan Font (`next/font/local`) & Skala Tipografi

Mengganti pasangan kaku `IBM Plex Sans / IBM Plex Serif / IBM Plex Mono` dengan pasangan humanis Indonesia + serif editorial + monospace presisi yang dihosting sendiri di `src/fonts/` via `next/font/local` (lisensi SIL Open Font License 1.1, agar build produksi tidak bergantung pada koneksi Google Fonts):

- **Display & Judul Utama (`--font-serif`):** `Fraunces` (`Fraunces-Variable.woff2`, bobot `500..600`) — serif editorial lembut dengan karakter hangat dan berwibawa untuk judul utama, wordmark `Slipin`, dan angka bukti besar.
- **Antarmuka & Teks Tubuh (`--font-sans`):** `Plus Jakarta Sans` (`PlusJakartaSans-Variable.woff2`, bobot `400..600`) — karya desainer Indonesia (Tokotype), humanis, ramah di layar ponsel, dan jelas pada ukuran kecil.
- **Angka Finansial & Meta (`--font-mono`):** `JetBrains Mono` (`JetBrainsMono-Variable.woff2`, bobot `400..500`) — angka tabular presisi untuk nominal rupiah, persentase, dan input OTP.

### Skala Tipografi
- `text-xs`: `0.75rem / 1rem` (`12px / 16px`), tracking `0em` (tanpa negative tracking pada teks kecil, seluruh label memakai sentence case)
- `text-sm`: `0.875rem / 1.25rem` (`14px / 20px`)
- `text-base`: `1rem / 1.5rem` (`16px / 24px`)
- `text-lg`: `1.125rem / 1.75rem` (`18px / 28px`)
- `text-xl`: `1.25rem / 1.75rem` (`20px / 28px`)
- `text-2xl`: `1.5rem / 2rem` (`24px / 32px`)
- `text-3xl`: `2rem / 2.4rem` (`32px / 38.4px`)
- `text-4xl`: `2.75rem / 3.15rem` (`44px / 50.4px`)
- `text-5xl`: `3.75rem / 4rem` (`60px / 64px`), `--tracking-heading: -0.02em`

---

## 4. Radius & Bayangan

### Radius Sudut
Dibuat sedikit lebih ramah agar serasi dengan huruf `Plus Jakarta Sans` dan bingkai perangkat tanpa kehilangan ketegasan produk finansial:
- `--radius-sm`: `4px` -> `6px` (input, tombol kecil/kotak OTP, sel dalam)
- `--radius-md`: `8px` -> `10px` (tombol standar, kartu, kontainer menu)
- `--radius-lg`: `12px` -> `14px` (panel luar, bingkai perangkat pratinjau, badge `h-6` kapsul)

### Bayangan Berlapis (Warm Layered Elevation)
- `--shadow-e1`: `0 1px 0 rgba(20, 24, 27, 0.04)` -> `0 1px 2px rgba(23, 26, 24, 0.05), 0 4px 12px -2px rgba(23, 26, 24, 0.04)`
- `--shadow-e2`: `0 8px 24px rgba(20, 24, 27, 0.08)` -> `0 4px 10px -2px rgba(23, 26, 24, 0.06), 0 18px 40px -8px rgba(23, 26, 24, 0.12)`
