# Slipin: Task Breakdown

> **Berkas pendamping:** `01-UIUX-Design-Slipin.md` (spesifikasi UI/UX). Nomor bagian di berkas ini melanjutkan berkas UI/UX (bagian 1-10 ada di sana).
> Setiap rujukan seperti "bagian 2", "bagian 7", "bagian 10", "bagian 4", atau "bagian 1.2" tanpa awalan **merujuk ke `01-UIUX-Design-Slipin.md`**. Rujukan ke bagian 11, 12, 13 berada di berkas ini.
> **Cakupan:** hanya rincian tugas, aturan kerja, daftar periksa audit, dan skenario demo untuk prototype frontend.

---

## 11. Task Breakdown

**Estimasi** dalam jam kerja agent (termasuk perbaikan kecil). **Total perkiraan: 36-44 jam agent**, dapat selesai dalam 2 hari kerja jika berjalan berurutan dengan audit di setiap fase.

### 11.1 Aturan kerja (berlaku untuk semua tugas)

1. **Satu tugas = satu branch baru** dari branch utama yang sudah lulus audit. Format nama: `tipe/deskripsi-kebab-case`, tipe: `feat`, `fix`, `chore`, `refactor`, `docs`, `style`.
2. **Agent hanya commit lokal.** Dilarang `push`, membuat PR, merge, atau `pull`. Semua itu dilakukan hanya setelah hasil diaudit Claude dan atas instruksinya.
3. Commit kecil dan bermakna, format `tipe(lingkup): ringkasan`, contoh `feat(ui): add stat component with delta indicator`.
4. Setiap tugas selesai ditutup dengan **laporan singkat**: berkas yang diubah, cara menjalankan, hal yang belum selesai, dan tangkapan layar (desktop dan mobile).
5. Terapkan **skill unslop** di setiap tugas yang menyentuh tampilan, dan patuhi bagian 1.2.
6. Tidak ada angka atau teks dummy di dalam komponen; ambil dari `src/data` dan `src/lib`.
7. Sebelum menyerahkan: `lint`, `typecheck`, dan `build` harus lolos tanpa peringatan baru.

### 11.2 Fase 0: Fondasi

| ID | Tugas | Branch | Est. | Bergantung | Kriteria selesai |
|---|---|---|---|---|---|
| T0.1 | Inisialisasi proyek Next.js + TS + Tailwind, ESLint, Prettier, alias impor | `chore/init-project-tooling` | 1 j | - | `dev`, `lint`, `typecheck`, `build` jalan; struktur folder bagian 10 ada |
| T0.2 | Design tokens (CSS variables), konfigurasi Tailwind, font IBM Plex, reset dasar | `feat/design-tokens-and-typography` | 1,5 j | T0.1 | Semua token bagian 2 tersedia; halaman uji menampilkan palet dan skala tipografi |
| T0.3 | Util format (Rupiah, tanggal `id-ID`, persen), kalkulasi cicilan, data dummy bertipe | `feat/dummy-data-and-formatters` | 2 j | T0.1 | Data bagian 7 persis sama; unit test sederhana untuk format dan cicilan |

### 11.3 Fase 1: Komponen UI dan Shell

| ID | Tugas | Branch | Est. | Bergantung | Kriteria selesai |
|---|---|---|---|---|---|
| T1.1 | Komponen dasar: Button, Input, Select, Textarea, Toggle, Badge, Card | `feat/base-ui-components` | 3 j | T0.2 | Semua state (hover, fokus, nonaktif, error) ada; halaman galeri komponen `/dev/ui` |
| T1.2 | Komponen data: Stat, Data Table, Stepper, Dropzone, Toast, Modal/Drawer, Skeleton, Empty State | `feat/data-ui-components` | 4 j | T1.1 | Tabel bisa urut dan pagination; modal terkunci fokus; semua tampil di `/dev/ui` |
| T1.3 | Komponen grafik: Stacked Bar, Line, Meter zona; tampilan tabel alternatif | `feat/chart-components` | 3 j | T0.3, T1.1 | Label langsung, tanpa gradien, ringkasan teks aksesibel |
| T1.4 | Shell aplikasi: sidebar kolaps, header, tab bar mobile, navigasi aktif | `feat/app-shell-navigation` | 2,5 j | T1.1 | Responsif sesuai bagian 4; tautan "Lewati ke konten" |

**Gerbang audit 1 (Claude):** token, komponen, kepatuhan anti-slop, aksesibilitas dasar. Lanjut hanya jika lulus.

### 11.4 Fase 2: Halaman Publik

| ID | Tugas | Branch | Est. | Bergantung | Kriteria selesai |
|---|---|---|---|---|---|
| T2.1 | Landing S1: navbar, hero dengan pratinjau komponen nyata, bilah bukti | `feat/landing-hero-and-proof` | 3 j | T1.2, T1.3 | Hero tanpa ilustrasi generik; angka bersumber dan bertahun |
| T2.2 | Landing S1 lanjutan: cara kerja, bersih vs kotor, untuk pembiayaan, keamanan, FAQ, footer | `feat/landing-sections-and-footer` | 3 j | T2.1 | Ritme halaman bervariasi (bukan 3 kartu seragam); FAQ akordeon aksesibel |
| T2.3 | Masuk S2 dengan OTP simulasi dan pemilihan peran | `feat/auth-otp-simulation` | 2 j | T1.2 | Kode `123456` berhasil; error, hitung mundur, dan pengalihan sesuai peran |

### 11.5 Fase 3: Aplikasi Pekerja

| ID | Tugas | Branch | Est. | Bergantung | Kriteria selesai |
|---|---|---|---|---|---|
| T3.1 | Dashboard S4 (stat, grafik utama, konsistensi, aktivitas, state kosong/memuat) | `feat/worker-dashboard` | 4 j | T1.4, T1.3 | Angka identik dengan bagian 7; tiga state tampil |
| T3.2 | Sumber Data S3 (stepper, unggahan, hasil baca OCR simulasi, edit inline) | `feat/data-source-upload-flow` | 4 j | T1.4, T1.2 | Alur 3 langkah lengkap termasuk error baca dan sukses |
| T3.3 | Biaya Operasional S5 (formulir, ringkasan sticky, pemulihan draf) | `feat/operating-costs-form` | 2,5 j | T1.4 | Ringkasan berubah langsung; validasi lengkap |
| T3.4 | Simulasi Cicilan S6 (input, meter zona, kartu pertimbangan) | `feat/safe-installment-simulator` | 3 j | T0.3, T1.3 | Zona Aman/Waspada/Berisiko benar sesuai ambang; tidak ada tombol ajukan |
| T3.5 | Laporan S7 (pengaturan, Document Preview, modal bagikan, cetak/PDF) | `feat/income-report-preview` | 4,5 j | T3.1 | Dokumen A4 rapi di layar dan saat cetak; modal bagikan lengkap |
| T3.6 | Privasi S8 (tabel akses, timeline, ekspor, hapus dua langkah) | `feat/privacy-and-consent-center` | 2,5 j | T1.2, T1.4 | Cabut akses mengubah status; hapus data butuh konfirmasi ketik |

**Gerbang audit 2 (Claude):** alur pekerja end-to-end, konsistensi data, microcopy, state, responsif mobile.

### 11.6 Fase 4: Portal Pemberi Pembiayaan

| ID | Tugas | Branch | Est. | Bergantung | Kriteria selesai |
|---|---|---|---|---|---|
| T4.1 | Daftar pemohon S9 (tabel, filter, pencarian, ekspor simulasi, 12 baris dummy) | `feat/lender-applicant-list` | 3,5 j | T1.2, T0.3 | Filter dan urut berfungsi; nama disamarkan |
| T4.2 | Detail pemohon (ringkasan, grafik, tanda perhatian otomatis, aksi verifikasi, pita persetujuan) | `feat/lender-applicant-detail` | 3,5 j | T4.1, T1.3 | Tanda perhatian muncul dari data (penurunan >10%, sumber kepercayaan sedang) |

### 11.7 Fase 5: Polish dan QA

| ID | Tugas | Branch | Est. | Bergantung | Kriteria selesai |
|---|---|---|---|---|---|
| T5.1 | Penghalusan visual: ritme spasi, konsistensi ikon, gerak, `prefers-reduced-motion` | `style/visual-polish-and-motion` | 2 j | Fase 2-4 | Daftar periksa anti-slop (bagian 12) lolos |
| T5.2 | Aksesibilitas dan responsif: keyboard, fokus, kontras, 360/768/1280/1440 px | `fix/accessibility-and-responsive-pass` | 2,5 j | Fase 2-4 | Tidak ada pelanggaran kontras; tidak ada scroll horizontal |
| T5.3 | Performa: ukuran bundel, font, gambar, LCP halaman landing | `chore/performance-tuning` | 1,5 j | T5.1 | Lighthouse Performance ≥ 90 pada landing |
| T5.4 | Skenario demo dan README (cara jalan, akun demo, urutan presentasi 5 menit) | `docs/demo-script-and-readme` | 1,5 j | semua | README lengkap; skrip demo menyentuh S1, S3, S4, S6, S7, S9 |

**Gerbang audit akhir (Claude):** seluruh daftar periksa bagian 12. Setelah lulus, Claude memberi instruksi push, PR, dan merge.

### 11.8 Jalur kritis dan urutan yang disarankan

`T0.1 → T0.2 → T0.3 → T1.1 → T1.2/T1.3 → T1.4 → T3.1 → T3.5 → T4.x → T5.x`

Jika waktu sangat sempit, **potong dalam urutan ini** (dari yang paling aman dihilangkan): T5.3, T3.6 (sisakan tabel statis), T3.3, T2.2 (sisakan bagian cara kerja dan FAQ). **Jangan potong:** S1 hero, S3, S4, S6, S7, S9.

---

## 12. Daftar Periksa Audit (dipakai Claude)

**Anti-slop dan visual**
- [ ] Tidak ada gradien ungu-biru, glassmorphism, blob, glow, atau emoji sebagai ikon.
- [ ] Hero memakai pratinjau produk nyata, bukan ilustrasi generik.
- [ ] Angka tabular, format Rupiah dan tanggal `id-ID` konsisten.
- [ ] Hanya dua level elevasi; radius sesuai bagian 2.3.
- [ ] Ritme halaman bervariasi; bukan deretan kartu seragam.

**Produk dan etika**
- [ ] Pendapatan **bersih** selalu lebih menonjol daripada kotor.
- [ ] Simulasi cicilan tanpa tombol ajukan dan bahasa tidak mendorong berutang.
- [ ] Setiap pembagian data menampilkan pihak, masa berlaku, dan tombol cabut.
- [ ] Tidak ada klaim integrasi dengan Gojek/Grab; sumber data dijelaskan jujur sebagai unggahan pengguna.
- [ ] Angka statistik di landing bersumber dan bertahun.

**Teknis**
- [ ] `lint`, `typecheck`, `build` lolos.
- [ ] Data dummy hanya di `src/data`, tidak tertanam di komponen.
- [ ] Semua state (kosong, memuat, error, sukses) tersedia pada layar yang relevan.
- [ ] Tidak ada `push`, PR, merge, atau `pull` oleh agent; commit lokal pada branch yang benar.

**Aksesibilitas dan responsif**
- [ ] Kontras AA; fokus terlihat; navigasi keyboard penuh.
- [ ] Grafik punya alternatif tabel/teks.
- [ ] Tidak ada scroll horizontal pada 360 px; target sentuh 44 px.

---

## 13. Skenario Demo (5 menit, untuk presentasi)

1. **S1 Landing (45 dtk):** masalah (angka bersumber), janji produk.
2. **S3 Unggah (60 dtk):** unggah tangkapan layar, lihat hasil baca, simpan.
3. **S4 Dashboard (60 dtk):** kotor vs bersih, konsistensi stabil.
4. **S6 Simulasi (45 dtk):** cicilan KPR contoh masuk zona Waspada, tunjukkan pembeda etis.
5. **S7 Laporan (45 dtk):** buat laporan, bagikan tautan 7 hari ke "Lembaga Pembiayaan A".
6. **S9 Portal pembiayaan (45 dtk):** bank membuka laporan atas persetujuan, tanda perhatian otomatis.
7. **Penutup (20 dtk):** model bisnis (biaya per laporan untuk lembaga, premium untuk pekerja) dan peta jalan tahap 2-3.
