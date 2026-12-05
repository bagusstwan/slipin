# Koreksi Visual Luxury V2 — Dark-First Deep Emerald, Brass Gold & Ivory

Dokumen ini menetapkan perombakan visual **Luxury Dark-First** untuk halaman publik Slipin (`/`, `/for-lenders`, `/sign-in`), sekaligus menjaga area aplikasi pekerja (`/app/*`) dan portal pembiayaan (`/lender/*`) tetap memakai tema terang dengan keluarga warna yang sama. **Dokumen ini mengalahkan `docs/05-Koreksi-Visual-Luxury.md` dan seluruh dokumen koreksi visual sebelumnya.**

---

## 1. Prinsip Tiga Keluarga Warna & Scoped Theme

Seluruh sistem warna dibangun **maksimal dari 3 keluarga warna** beserta turunan tint, shade, abu, dan opasitasnya:

1. **Deep Emerald (`#06231D`)** — latar gelap utama halaman publik, panel gelap berwibawa, serta warna teks gelap & tombol utama di area terang (`/app`, `/lender`, dan bagian selingan Ivory).
2. **Brass Gold (`#C8A465`)** — aksen utama halaman publik (tombol primer berlatar emas dengan teks emerald gelap, garis hairline gradien emas, angka sorotan bersih, ikon, dan kurva grafik). Di latar terang, teks beraksen memakai turunan emas gelap `--accent-ink` (`#6C5222`).
3. **Ivory (`#F4EFE6`)** — teks utama di atas Deep Emerald dan latar untuk bagian terang bergantian serta area `/app` dan `/lender`.

### Isolasi Tema (`data-theme`)
- **`:root` & `[data-theme="luxury-light"]`**: Tema terang untuk `/app/*`, `/lender/*`, `/dev/*`, dan blok terang di halaman publik.
- **`[data-theme="luxury-dark"]`**: Tema gelap-dahulu yang dibatasi pada `src/app/(public)/layout.tsx` dan `src/app/sign-in/page.tsx`. Menggunakan token CSS yang sama tanpa sistem token paralel.
- **Status Fungsional**: `--success`, `--danger`, `--warning` (keluarga Brass Gold), dan `--info` tetap khusus untuk status & aksesibilitas, tidak dipakai sebagai dekorasi.

---

## 2. Tabel Perubahan Token (`src/styles/tokens.css`)

| Token | Nilai Lama (`T2.2`) | Tema Terang (`:root` / `luxury-light`) | Tema Gelap Publik (`luxury-dark`) | Rasio Kontras Terukur |
|---|---|---|---|---|
| `--bg` | `#F8F5EF` | `#F4EFE6` | `#06231D` | Terang `14,48:1` / Gelap `14,48:1` (`--ink`) |
| `--surface` | `#FFFFFF` | `#FFFFFF` | `#0B2D26` | Terang `16,59:1` / Gelap `12,93:1` (`--ink`) |
| `--surface-sunk` | `#EFEAE0` | `#EAE3D5` | `#041813` | Terang `9,42:1` / Gelap `10,50:1` (`--ink-2`) |
| `--border` | `#E2DBD0` | `#DED6C6` | `rgba(200, 164, 101, 0.22)` | Garis hairline 1px emas di tema gelap |
| `--border-strong` | `#C9BFA9` | `#C8A465` | `rgba(200, 164, 101, 0.42)` | Garis batas penekanan & tombol sekunder |
| `--control-border` | `#6F7785` | `#5B6B65` | `#94825D` | Terang `5,62:1` / Gelap `4,43:1` (`--bg`), `3,96:1` (`--surface`) |
| `--ink` | `#0E1726` | `#06231D` | `#F4EFE6` | Teks utama (`14,48:1` min) |
| `--ink-2` | `#3A4354` | `#25433C` | `#D4CDC0` | Teks sekunder (Terang `9,42:1` / Gelap `10,50:1`) |
| `--ink-3` | `#576071` | `#4A625B` | `#B2AB9E` | Teks meta/sumber (Terang `5,75:1` / Gelap `7,28:1`) |
| `--ink-inverse` | `#FFFFFF` | `#F4EFE6` | `#06231D` | Teks di atas tombol `--primary` |
| `--primary` | `#0E1726` | `#06231D` | `#C8A465` | Terang `14,48:1` / Gelap `7,07:1` (`--ink-inverse`) |
| `--primary-hover` | `#1A2840` | `#0F382F` | `#D7B67B` | Terang `11,9:1` / Gelap `8,58:1` (`--ink-inverse`) |
| `--primary-soft` | `#E8ECF2` | `#E4ECE9` | `rgba(200, 164, 101, 0.14)` | Latar lembut aksen |
| `--accent` | `#B08D57` | `#C8A465` | `#C8A465` | Emas di atas emerald gelap `7,07:1` |
| `--accent-soft` | `#F5EFE4` | `#F3EBD9` | `rgba(200, 164, 101, 0.16)` | Latar halus aksen |
| `--accent-ink` | `#73562B` | `#6C5222` | `#DFC18A` | Terang `7,32:1` / Gelap `9,58:1` |
| `--success` / `-soft` | `#2C6B4F` / `#E7F0EB` | `#246A4D` / `#E4F0EA` | `#7EC49E` / `#133A2E` | Terang `5,53:1` / Gelap `6,15:1` |
| `--warning` / `-soft` / `-ink` | `#B08D57` / `#F5EFE4` / `#73562B` | `#C8A465` / `#F3EBD9` / `#6C5222` | `#C8A465` / `#2D2818` / `#E0C38C` | Terang `6,17:1` / Gelap `8,65:1` |
| `--danger` / `-soft` | `#9E3B3B` / `#F6E8E8` | `#A63A3A` / `#F6E6E6` | `#E8928C` / `#3A1C1C` | Terang `5,29:1` / Gelap `6,55:1` |
| `--info` / `-soft` | `#355678` / `#E9EFF5` | `#2D5A52` / `#E4EFEA` | `#93C0B4` / `#12352E` | Terang `6,62:1` / Gelap `6,63:1` |
| `--chart-1`..`4` | Navy/Gold/Slate | `#06231D`, `#C8A465`, `#4A625B`, `#6C5222` | `#C8A465`, `#F4EFE6`, `#7A958C`, `#A6864D` | Hanya 3 keluarga warna + turunan |
| `--radius-lg` | `14px` | `14px` | `24px` | Sudut kartu luxury `20–28px` di tema gelap |
| `--shadow-e1` / `--shadow-e2` | Navy shadow | Bayangan emerald ringan | Bayangan dalam lembut bertint `#020E0B` | Kedalaman berlapis |

---

## 3. Lapisan Permukaan, Tekstur Grain & Tipografi

- **Tekstur & Cahaya:** Latar hero dan CTA penutup menambahkan gradien radial emas halus (`10–13%` opasitas) plus tekstur *grain* SVG `<feTurbulence>` inline pada `4%` opasitas (`GrainOverlay`).
- **Kartu di atas gelap:** Kelas `.luxury-card` memakai latar ivory transparan `5%`, border `1px` emas `22%`, radius `24px`, dan bayangan lembut; `backdrop-blur-md` diterapkan selektif pada bilah navbar scroll dan kartu mengambang utama.
- **Hairline gradien emas:** Kelas `.luxury-hairline` memudar transparan di kedua ujung (`gradient 90deg`).
- **Tipografi Hero:** Judul Fraunces berskala `clamp(3rem, 5.2vw, 5.5rem)` (`48px`–`88px`), *tracking* `-0.025em`, pemisahan baris dengan frasa penekanan berwarna emas. Seluruh label tetap *sentence case* tanpa `uppercase`.
