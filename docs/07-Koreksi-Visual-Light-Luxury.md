# Koreksi Visual Light Luxury (Mengalahkan `docs/06-Koreksi-Visual-Luxury-V2.md`)

Dokumen ini mengunci arah warna **Light Luxury (Putih Dominan)** untuk seluruh halaman prototype Slipin (`/`, `/for-lenders`, `/sign-in`, `/app`, `/lender`) tanpa mengubah tata letak asimetris, bentuk grafik, animasi, teks terkunci, angka data, maupun alur OTP.

## 1. Keputusan Utama

1. **Tema terang tunggal (`:root`)**: Menghapus tema gelap terpisah (`luxury-dark` / `data-theme`) agar halaman publik, autentikasi, aplikasi pekerja (`/app`), dan portal pembiayaan (`/lender`) berbagi satu bahasa visual yang kohesif.
2. **Maksimal tiga keluarga warna + status fungsional tidak terlalu jenuh**:
   - **Pearl White & Putih Murni**: latar `#FAF9F7` (netral dingin, bukan krem/kuning), kartu `#FFFFFF`, permukaan cekung netral `#F2F4F8`, serta tint champagne sangat muda `#F6F1E7` khusus untuk selang-seling bagian dan aksen lembut.
   - **Ink Navy (`#111C33`) & turunan abu kebiruan**: teks utama `#111C33`, teks sekunder `#364158`, teks tersier `#525E75`, tombol gelap, border kartu tipis navy `8%`, bayangan multi-lapis beropasitas rendah, serta jangkar kontras pada blok penutup CTA & footer.
   - **Champagne Gold logam (`#EBD9AE -> #C9A45E -> #9A7632`)**: aksen garis/hairline memudar, ikon, tombol emas logam berteks Ink Navy, bingkai tipis beraksen emas, dan teks angka besar bergradasi (`#A88238 -> #9A7632 -> #7A5C22`) dengan warna solid fallback `#7A5C22`.
3. **Disiplin kontras emas**: emas terang tidak dipakai untuk teks kecil di atas terang. Seluruh teks beraksen kecil di atas Pearl/Putih memakai emas tua (`#7A5C22`, rasio `>= 5,90:1`).

## 2. Tabel Pemetaan Token Lama -> Baru

| Token | Lama (`luxury-light` v2) | Lama (`luxury-dark` v2) | Baru (`:root` Light Luxury) | Fungsi |
| --- | --- | --- | --- | --- |
| `--bg` | `#f4efe6` | `#06231d` | `#faf9f7` | Latar halaman Pearl White netral |
| `--surface` | `#ffffff` | `#0b2d26` | `#ffffff` | Permukaan kartu putih murni |
| `--surface-sunk` | `#eae3d5` | `#041813` | `#f2f4f8` | Permukaan cekung abu kebiruan dingin |
| `--champagne-tint` | *(baru)* | *(baru)* | `#f6f1e7` | Tint champagne muda selang-seling bagian |
| `--border` | `#ded6c6` | `rgba(200,164,101,0.22)` | `rgba(17,28,51,0.08)` | Garis pemisah & border kartu 8% navy |
| `--border-strong` | `#c8a465` | `rgba(200,164,101,0.42)` | `rgba(17,28,51,0.16)` | Border kartu menonjol & table divider |
| `--control-border` | `#5b6b65` | `#94825d` | `rgba(17,28,51,0.48)` | Batas input, OTP, kontrol (`>= 3,08:1`) |
| `--ink` | `#06231d` | `#f4efe6` | `#111c33` | Teks utama Ink Navy |
| `--ink-2` | `#25433c` | `#d4cdc0` | `#364158` | Teks isi sekunder navy slate |
| `--ink-3` | `#4a625b` | `#b2ab9e` | `#525e75` | Teks meta, caption sumber, sumbu grafik |
| `--ink-inverse` | `#f4efe6` | `#06231d` | `#faf9f7` | Teks Pearl White di atas blok Ink Navy |
| `--primary` | `#06231d` | `#c8a465` | `#111c33` | Aksi gelap `/app`, `/lender`, `/sign-in` |
| `--primary-hover` | `#0f382f` | `#d7b67b` | `#1d2b4a` | Hover primer gelap |
| `--primary-soft` | `#e4ece9` | `rgba(200,164,101,0.14)` | `#eef1f6` | Latar tombol ghost & pilihan lembut |
| `--accent` | `#c8a465` | `#c8a465` | `#c9a45e` | Champagne Gold tengah |
| `--accent-light` | *(baru)* | *(baru)* | `#ebd9ae` | Champagne Gold terang (highlight, isian) |
| `--accent-dark` | *(baru)* | *(baru)* | `#9a7632` | Champagne Gold gelap (garis, ikon, grafik) |
| `--accent-soft` | `#f3ebd9` | `rgba(200,164,101,0.16)` | `#f6f1e7` | Tint emas muda untuk pill/badge lembut |
| `--accent-ink` | `#6c5222` | `#dfc18a` | `#7a5c22` | Teks emas tua aman di atas latar terang |
| `--success` / `-soft` | `#246a4d` / `#e4f0ea` | `#7ec49e` / `#133a2e` | `#2f6a52` / `#e8f1ec` | Status Terverifikasi |
| `--warning` / `-ink` | `#c8a465` / `#6c5222` | `#c8a465` / `#e0c38c` | `#c9a45e` / `#7a5c22` | Status Perlu tinjauan |
| `--danger` / `-soft` | `#a63a3a` / `#f6e6e6` | `#e8928c` / `#3a1c1c` | `#9e3f3f` / `#f7ebeb` | Status error & selisih potongan |
| `--info` / `-soft` | `#2d5a52` / `#e4efea` | `#93c0b4` / `#12352e` | `#2e4f75` / `#eaeff6` | Status Menunggu / info |
| `--chart-1..4` | `#06231d`, `#c8a465`, `#4a625b`, `#6c5222` | `#c8a465`, `#f4efe6`, `#7a958c`, `#a6864d` | `#111c33`, `#9a7632`, `#525e75`, `#7a5c22` | Seri grafik kontras `>= 4,19:1` di putih |

## 3. Ringkasan Verifikasi Kontras WCAG

- Ink Navy di atas Pearl White / Putih: **16,12:1** / **16,97:1** (`>= 4,5:1`).
- Teks sekunder `#364158` & tersier `#525E75` di atas Pearl White / `#F6F1E7`: **5,80:1 – 9,72:1**.
- Emas tua (`--accent-ink` `#7A5C22`) di atas Putih / Pearl White / `#F6F1E7`: **5,52:1 – 6,21:1**.
- Teks besar emas bergradasi (`#A88238 -> #9A7632 -> #7A5C22`) dengan fallback `#7A5C22`: seluruh titik stop **3,37:1 – 6,21:1** (`>= 3,0:1` large text, fallback `>= 4,5:1`).
- Teks Ink Navy di atas tombol emas logam (`#EBD9AE -> #D5B36E -> #C9A45E`): **7,24:1 – 12,17:1**.
- Teks Pearl White / Champagne Gold di blok Ink Navy (`#111C33`): **16,12:1** dan **7,24:1 – 12,17:1**.
- Batas kontrol input & kotak OTP (`rgba(17, 28, 51, 0.48)` di atas Putih/Pearl): **3,08:1 – 3,12:1** (`>= 3,0:1`).
