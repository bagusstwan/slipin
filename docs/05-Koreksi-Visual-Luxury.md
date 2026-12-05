# Koreksi Visual Luxury Halaman Publik Slipin

Dokumen ini menetapkan pembaruan palet tiga warna bernuansa **luxury editorial fintech** untuk prototype Slipin. **Dokumen ini mengalahkan `docs/04-Koreksi-Visual.md`, `docs/03-Koreksi-Desain.md`, dan `docs/01-UIUX-Design-Slipin.md` untuk seluruh keputusan visual.**

---

## 1. Prinsip Palet Tiga Keluarga Warna

Sesuai arahan *art direction*, seluruh tampilan dibangun **maksimal dari 3 keluarga warna** beserta turunan tint, shade, abu netral, dan opasitasnya:

1. **Midnight Navy (`#0E1726`)** — warna utama (`--primary`), seluruh teks gelap (`--ink`, `--ink-2`, `--ink-3`), tombol primer, dan panel gelap berwibawa.
2. **Champagne Gold (`#B08D57`)** — warna aksen (`--accent`), garis tipis emas (*hairline*), ikon, pembatas beraksen, seri grafik ke-2, serta teks besar di atas panel Midnight Navy. Untuk teks beraksen di latar terang (`--bg`, `--surface`, `--accent-soft`), dipakai turunan emas gelap `--accent-ink` (`#73562B`) — emas muda tidak pernah dipakai untuk teks kecil di latar terang.
3. **Ivory (`#F8F5EF`)** — latar utama (`--bg`), permukaan kartu porselen (`--surface: #FFFFFF`), permukaan cekung (`--surface-sunk: #EFEAE0`), dan garis pemisah netral.

### Warna Fungsional Status & Grafik
- **Status fungsional** (`--success`, `--danger`, `--warning`, `--info`) dipertahankan khusus untuk indikator status, validasi, dan selisih biaya demi aksesibilitas dengan tingkat kejenuhan yang diredam agar selaras dengan palet utama (bukan dekorasi). `--warning` menggunakan keluarga Champagne Gold.
- **Grafik** (`--chart-1` s.d. `--chart-4`) hanya menggunakan keluarga **Midnight Navy**, **Champagne Gold**, serta turunan abu-navy (`#576071` dan `#354764`) sehingga tidak ada keluarga warna keempat.

---

## 2. Tabel Perubahan Token (`src/styles/tokens.css`)

| Token | Nilai Lama (`T2.1`) | Nilai Baru (`Luxury`) | Keluarga & Peran | Rasio Kontras Terukur |
|---|---|---|---|---|
| `--bg` | `#FBF8F3` | `#F8F5EF` | Ivory — latar utama halaman | `16,51:1` (`--ink`) |
| `--surface` | `#FFFFFF` | `#FFFFFF` | Ivory/Putih — permukaan kartu | `17,96:1` (`--ink`) |
| `--surface-sunk` | `#F3EEE4` | `#EFEAE0` | Ivory — header tabel & panel selingan | `8,30:1` (`--ink-2`) |
| `--border` | `#E4DDD0` | `#E2DBD0` | Ivory-Navy — garis pemisah dekoratif | — |
| `--border-strong` | `#C9BFAE` | `#C9BFA9` | Champagne-Ivory — garis batas bingkai | — |
| `--control-border` | `#7D7567` | `#6F7785` | Navy slate — batas kontrol input | `4,51:1` (`--surface`), `3,76:1` (`--surface-sunk`) |
| `--ink` | `#171A18` | `#0E1726` | Midnight Navy — teks utama & angka | `17,96:1` (`--surface`), `16,51:1` (`--bg`) |
| `--ink-2` | `#434945` | `#3A4354` | Midnight Navy tint — teks sekunder | `9,95:1` (`--surface`), `9,14:1` (`--bg`) |
| `--ink-3` | `#5E635E` | `#576071` | Midnight Navy tint — teks meta/tersier | `6,33:1` (`--surface`), `5,82:1` (`--bg`), `5,28:1` (`--surface-sunk`) |
| `--ink-inverse` | `#FFFFFF` | `#FFFFFF` | Putih porselen — teks di atas panel navy | `17,96:1` (`--primary`) |
| `--primary` | `#0D6B57` | `#0E1726` | Midnight Navy — tombol primer & panel gelap | `17,96:1` (`--ink-inverse`), `16,51:1` (`--bg`) |
| `--primary-hover` | `#095243` | `#1A2840` | Midnight Navy hover | `14,77:1` (`--ink-inverse`) |
| `--primary-soft` | `#E3F2EC` | `#E8ECF2` | Midnight Navy tint lembut | `15,15:1` (`--ink`) |
| `--accent` | `#C26D1F` | `#B08D57` | Champagne Gold — hairline, ikon, grafik, teks besar di navy | `5,81:1` (`--primary`) |
| `--accent-soft` | `#FDF0E1` | `#F5EFE4` | Champagne tint lembut | `5,93:1` (`--accent-ink`), `15,69:1` (`--primary`) |
| `--accent-ink` | `#8C4A0E` | `#73562B` | Champagne gelap — teks beraksen di latar terang | `6,79:1` (`--surface`), `6,24:1` (`--bg`) |
| `--success` / `-soft` | `#16794B` / `#E3F3EA` | `#2C6B4F` / `#E7F0EB` | Fungsional status terverifikasi (terdesaturasi) | `5,44:1` (`-soft`), `6,32:1` (`--surface`) |
| `--warning` / `-soft` / `-ink` | `#C26D1F` / `#FDF0E1` / `#8C4A0E` | `#B08D57` / `#F5EFE4` / `#73562B` | Fungsional status peringatan (keluarga emas) | `5,93:1` (`-ink` di `-soft`) |
| `--danger` / `-soft` | `#B8332A` / `#FCE8E6` | `#9E3B3B` / `#F6E8E8` | Fungsional error & selisih biaya (terdesaturasi) | `5,61:1` (`-soft`), `6,68:1` (`--surface`) |
| `--info` / `-soft` | `#265C8C` / `#E5EFF7` | `#355678` / `#E9EFF5` | Fungsional informasi (navy muted) | `6,58:1` (`-soft`) |
| `--chart-1`..`4` | `#0D6B57`, `#C26D1F`, `#646B66`, `#265C8C` | `#0E1726`, `#B08D57`, `#576071`, `#354764` | 3 keluarga warna + turunan navy | `5,81:1` (`--ink` di `chart-2`), `6,33:1` (`--surface` di `chart-3`) |
| `--shadow-e1` | `rgba(23,26,24,...)` | `0 1px 2px rgba(14,23,38,0.05), 0 4px 12px -2px rgba(14,23,38,0.04)` | Bayangan berlapis bertint Midnight Navy | — |
| `--shadow-e2` | `rgba(23,26,24,...)` | `0 6px 16px -4px rgba(14,23,38,0.08), 0 20px 44px -10px rgba(14,23,38,0.14)` | Elevasi perangkat & panel utama | — |
| `--duration-fast` / `-panel` / `-slow` | `120ms` / `200ms` / `320ms` | `140ms` / `240ms` / `650ms` | Tempo reveal luxury (500–900 ms) | — |
| `--ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` | `cubic-bezier(0.22, 1, 0.36, 1)` | Kurva easing lambat dan halus | — |

---

## 3. Tipografi, Ruang Napas, dan Detail Luxury

- **Font tetap dari T2.1 (`next/font/local`):** `Fraunces` (judul serif editorial berkarakter), `Plus Jakarta Sans` (antarmuka & tubuh teks humanis), `JetBrains Mono` (angka tabular presisi).
- **Garis emas halus (*champagne gold hairline*):** dipakai secara hemat untuk garis aksen hero, bilah atas perangkat pratinjau laporan, pembatas kartu bukti, serta garis dekoratif SVG halus di latar gelap.
- **Ruang napas:** padding vertikal antarblok ditingkatkan (`py-16 sm:py-24 lg:py-28` pada hero & `py-16 sm:py-22` pada seksi utama) agar tata letak terasa lega tanpa menambah kepadatan dekorasi.
