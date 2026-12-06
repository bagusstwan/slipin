# Slipin: UI/UX Design

> **Nama "Slipin" adalah nama kerja.** Ganti dengan satu pencarian-ganti saja jika sudah punya nama final.
> **Cakupan dokumen:** spesifikasi UI/UX untuk prototype **frontend** (tanpa backend, tanpa database). Semua data adalah data dummy lokal. Rincian tugas ada di berkas terpisah: `02-Task-Breakdown-Slipin.md`.
> **Konteks:** proyek pratinjau produk fintech. Tampilan disusun agar terlihat seperti produk fintech enterprise yang matang, bukan template.

---

## 0. Ringkasan Produk (untuk konteks desain)

**Slipin** mengubah riwayat pendapatan pekerja gig (ojol, kurir, freelancer) dari berbagai platform menjadi **laporan pendapatan bersih yang terverifikasi** dan bisa dibagikan ke bank atau lembaga pembiayaan **hanya dengan persetujuan pekerja**.

| Pengguna | Kebutuhan inti | Layar utama |
|---|---|---|
| **Pekerja gig** (pengguna utama, melek teknologi) | Tahu penghasilan bersih sebenarnya, punya "slip" untuk mengajukan KPR/KUR/kredit | Dashboard, Biaya, Laporan, Persetujuan |
| **Petugas pembiayaan** (pembayar) | Menilai kelayakan dari data pendapatan yang rapi dan tepercaya | Portal Pemberi Pembiayaan |

**Pembeda utama:** menampilkan **pendapatan bersih setelah biaya operasional** dan **kapasitas cicilan aman**, bukan mendorong pengguna berutang. Ini harus terasa di setiap layar (bahasa, urutan informasi, dan tidak ada tombol "ajukan pinjaman" yang agresif).

**Prinsip data pada prototype:** sumber data pendapatan adalah **unggahan tangkapan layar oleh pekerja sendiri** (disimulasikan). Tidak ada integrasi API platform apa pun.

---

## 1. Prinsip Desain dan Aturan Anti-Slop

### 1.1 Karakter visual
Tenang, presisi, dan tepercaya, seperti produk keuangan kelas enterprise. Informasi padat tapi bernapas. Angka adalah tokoh utama.

### 1.2 Aturan wajib (anti-slop)
1. **Dilarang** gradien ungu-biru, gradien mesh, glassmorphism, blob dekoratif, dan glow neon.
2. **Dilarang** emoji sebagai ikon atau dekorasi. Gunakan satu set ikon garis konsisten (Lucide, stroke 1.5).
3. **Dilarang** kartu bersudut sangat bulat dengan bayangan tebal. Gunakan border 1px dan bayangan nyaris tak terlihat.
4. **Dilarang** hero berisi ilustrasi 3D generik, orang kartun, atau stok foto tersenyum. Hero memakai **pratinjau produk nyata** (komponen dashboard/slip yang dirender dengan data dummy).
5. **Dilarang** copy generik ("Revolusi finansial Anda", "Solusi inovatif"). Semua teks spesifik, berbasis angka dan tindakan (lihat bagian 8).
6. **Dilarang** tiga kartu fitur berderet dengan ikon bulat di atas sebagai satu-satunya struktur halaman. Variasikan ritme: tabel, pratinjau dokumen, angka besar, timeline.
7. **Wajib** angka memakai `font-variant-numeric: tabular-nums` dan format Rupiah Indonesia (`Rp 3.710.000`).
8. **Wajib** setiap grafik berlabel langsung (tanpa legenda berjauhan), tanpa gradien isi, tanpa bayangan.
9. **Wajib** ada state kosong, memuat (skeleton), error, dan sukses pada setiap layar yang relevan.
10. **Wajib** hierarki jelas: satu aksi utama per layar (tombol primer maksimal satu di area pandang pertama).

### 1.3 Rasa desain (referensi sikap, bukan ditiru)
Dokumen keuangan yang rapi, tabel yang mudah dipindai, dan tipografi yang tegas. Rasa "laporan resmi yang hangat", bukan "aplikasi startup serba mengkilap".

---

## 2. Design Tokens

Simpan sebagai CSS variables di `:root` dan petakan ke konfigurasi Tailwind. Tema utama **terang**; tema gelap opsional (tahap polish).

### 2.1 Warna

```css
:root {
  /* Netral hangat */
  --bg:            #F6F5F1;  /* latar halaman */
  --surface:       #FFFFFF;  /* kartu, panel */
  --surface-sunk:  #EFEDE6;  /* area cekung, header tabel */
  --border:        #DEDBD1;
  --border-strong: #C4C0B2;

  /* Teks */
  --ink:           #14181B;  /* teks utama */
  --ink-2:         #454B50;  /* teks sekunder */
  --ink-3:         #6B7177;  /* teks tersier, label */
  --ink-inverse:   #FFFFFF;

  /* Primer: hijau-teal tua (kepercayaan, bukan biru fintech klise) */
  --primary:       #0B5B55;
  --primary-hover: #084B46;
  --primary-soft:  #E1EFEC;  /* latar lencana, highlight lembut */

  /* Aksen: kuning tua untuk perhatian/penting, hemat dipakai */
  --accent:        #B7791F;
  --accent-soft:   #F8EDD5;

  /* Semantik */
  --success:       #1E7A46;  --success-soft: #E0F1E7;
  --warning:       #B7791F;  --warning-soft: #F8EDD5;
  --danger:        #B3322B;  --danger-soft:  #F7E3E1;
  --info:          #2B5C8A;  --info-soft:    #E0EAF3;

  /* Seri grafik (urutan tetap, bedakan juga dengan pola/label) */
  --chart-1: #0B5B55;   /* Gojek */
  --chart-2: #B7791F;   /* Grab */
  --chart-3: #6B7177;   /* Maxim */
  --chart-4: #2B5C8A;   /* lainnya */
}
```

Aturan: rasio kontras teks minimal **4,5:1** (3:1 untuk teks besar). Jangan membedakan informasi hanya dengan warna; tambahkan label atau ikon.

### 2.2 Tipografi

| Peran | Font | Catatan |
|---|---|---|
| Judul dan UI | **IBM Plex Sans** (400, 500, 600) | Tegas dan netral untuk finansial |
| Angka besar, kode, nilai tabel | **IBM Plex Mono** (500) atau Plex Sans dengan `tabular-nums` | Kolom angka sejajar |
| Aksen editorial (opsional, hanya judul hero) | **IBM Plex Serif** (500) | Jangan dipakai di UI aplikasi |

Skala (px / line-height): `12/16` caption, `14/20` body kecil, `16/24` body, `18/28` lead, `20/28` H4, `24/32` H3, `32/40` H2, `44/52` H1, `56/60` angka hero.
Letter-spacing: judul besar `-0.01em`; label huruf kapital kecil `+0.06em`.
Panjang baris teks maksimal 68 karakter.

### 2.3 Spasi, radius, elevasi
- **Grid spasi 4 px:** 4, 8, 12, 16, 24, 32, 48, 64, 96.
- **Radius:** `4` (input, lencana), `8` (kartu, tombol), `12` (modal). Tidak ada radius di atas 12 kecuali avatar bulat.
- **Elevasi:** hanya 2 level.
  - `e1`: `0 1px 0 rgba(20,24,27,.04)` + border 1px (kartu)
  - `e2`: `0 8px 24px rgba(20,24,27,.08)` (menu, modal, popover)
- **Garis pemisah** lebih disukai daripada bayangan.

### 2.4 Gerak
- Durasi: 120 ms (hover, fokus), 200 ms (panel), 320 ms (halaman/grafik).
- Easing: `cubic-bezier(0.2, 0, 0, 1)`.
- Grafik menggambar dari kiri ke kanan satu kali saat masuk viewport. Hormati `prefers-reduced-motion` (matikan semua animasi non-esensial).
- Tidak ada animasi berulang tanpa henti.

---

## 3. Komponen (Library UI)

Bangun komponen berikut sekali, pakai di seluruh layar. Setiap komponen punya state: default, hover, fokus (cincin 2 px `--primary` dengan offset 2 px), aktif, nonaktif, dan error jika relevan.

| Komponen | Spesifikasi singkat |
|---|---|
| **Button** | Varian: primer (isi `--primary`), sekunder (border), teks, bahaya. Tinggi 40 (default), 48 (besar). Ikon opsional di kiri. Status memuat dengan spinner kecil, label tetap terlihat. |
| **Input / Select / Textarea** | Label di atas, bantuan di bawah, error dengan ikon plus teks. Tinggi 44. Prefix "Rp" untuk uang. |
| **Stat (angka kunci)** | Label kecil kapital, angka besar tabular, delta dengan tanda panah plus teks ("naik Rp 130.000 dari Okt"). |
| **Card** | Border 1px, radius 8, padding 24. Header opsional dengan judul dan aksi. |
| **Data Table** | Header `--surface-sunk`, baris tinggi 48, zebra tidak dipakai, hover baris lembut, angka rata kanan, kolom dapat diurutkan, pagination, state kosong. |
| **Badge / Status** | Bentuk kapsul kecil, ikon plus teks: `Terverifikasi`, `Menunggu`, `Perlu tinjauan`, `Dicabut`. |
| **Stepper** | Horizontal pada desktop, ringkas ("Langkah 2 dari 3") pada mobile. |
| **Upload Dropzone** | Garis putus-putus, ikon, teks format dan ukuran, daftar berkas dengan progres, tombol hapus. |
| **Chart: Stacked Bar** | Pendapatan bulanan per platform, label nilai total di atas batang, label platform langsung pada segmen terbesar. |
| **Chart: Line/Area ringan** | Pendapatan bersih bulanan, garis rata-rata putus-putus berlabel. |
| **Gauge/Meter datar** | Batang horizontal untuk rasio cicilan (zona aman/waspada/berisiko) dengan penanda posisi dan label teks. |
| **Document Preview** | Kertas A4 pada kanvas abu hangat, bayangan e2 lembut, zoom 100% dan 75%. |
| **Toast** | Muncul bawah-tengah, 4 detik, dapat ditutup, `role="status"`. |
| **Modal / Drawer** | Fokus terkunci, tutup dengan Esc, judul jelas, aksi primer di kanan bawah. |
| **Toggle** | Dengan label teks "Aktif/Nonaktif", bukan hanya warna. |
| **Skeleton** | Blok netral tanpa kilau berlebihan, durasi pemuatan palsu 600-900 ms. |
| **Empty State** | Satu kalimat menjelaskan, satu aksi jelas, tanpa ilustrasi besar (ikon garis 32 px cukup). |

---

## 4. Layout, Grid, dan Responsif

- **Breakpoint:** mobile `<640`, tablet `640-1023`, desktop `1024-1439`, lebar `≥1440`.
- **Kontainer konten:** maksimal 1200 px (halaman publik), 1360 px (aplikasi).
- **Grid:** 12 kolom desktop, gutter 24; 4 kolom mobile, gutter 16; margin sisi 16 (mobile), 32 (desktop).
- **Shell aplikasi (desktop):** sidebar kiri 248 px (kolaps ke 72 px), header atas 64 px berisi judul halaman, pencarian ringan, dan menu profil. **Mobile:** tab bar bawah 4 item plus tombol unggah di tengah.
- **Pengguna utama banyak memakai ponsel:** semua layar aplikasi pekerja dirancang **mobile-first**, lalu diperluas ke desktop. Portal pemberi pembiayaan dirancang **desktop-first**.
- Target sentuh minimal 44x44 px.

---

## 5. Arsitektur Informasi

```
Publik
├── /                      Landing
├── /masuk                 Masuk / Daftar (OTP simulasi)
└── /untuk-pembiayaan      Halaman penjelasan untuk lembaga pembiayaan

Aplikasi Pekerja (/app)
├── /app                   Dashboard
├── /app/sumber            Sumber Data & Unggahan (onboarding + tambah baru)
├── /app/biaya             Biaya Operasional
├── /app/simulasi          Simulasi Cicilan Aman
├── /app/laporan           Laporan Pendapatan (slip)
└── /app/privasi           Persetujuan & Privasi

Portal Pemberi Pembiayaan (/pembiayaan)
├── /pembiayaan            Daftar Pemohon
└── /pembiayaan/[id]       Detail Laporan Pemohon
```

Navigasi pekerja (sidebar/tab): Ringkasan, Sumber Data, Biaya, Simulasi, Laporan, Privasi.

---

## 6. Spesifikasi Layar

Setiap layar: tujuan, struktur, komponen, state, dan aksi utama. Wireframe ASCII hanya panduan tata letak.

### S1. Landing (`/`)

**Tujuan:** dalam 10 detik pengunjung paham: "slip pendapatan untuk pekerja gig yang diterima bank."

**Struktur (desktop):**
1. **Navbar** 72 px: logo teks "Slipin", tautan (Cara kerja, Untuk pembiayaan, Keamanan), tombol sekunder "Masuk", tombol primer "Coba prototype".
2. **Hero** 2 kolom:
   - Kiri: H1 serif, kalimat pendukung 2 baris, satu tombol primer, satu tautan teks.
   - Kanan: **pratinjau nyata** kartu laporan pendapatan (komponen Document Preview kecil) dengan angka dummy, sedikit terpotong di tepi untuk kesan kedalaman. Bukan ilustrasi.
3. **Bilah bukti angka** (1 baris, 3 angka besar tabular dengan sumber kecil di bawahnya), misalnya "73,07% driver ojol berpendapatan bersih di bawah Rp 100 ribu per hari (riset IDEAS, Nov 2026)". Tampilkan sumber dan tahun, jangan mengarang angka.
4. **Cara kerja** berbentuk **timeline vertikal 3 langkah** dengan pratinjau layar kecil di sisi kanan setiap langkah (Unggah, Rapikan, Bagikan dengan izin).
5. **Pendapatan bersih, bukan kotor:** blok perbandingan dua kolom "Yang terlihat di aplikasi platform" vs "Yang benar-benar Anda bawa pulang", dengan contoh angka.
6. **Untuk pemberi pembiayaan:** tabel kecil berisi apa yang diterima (ringkasan 6 bulan, konsistensi, status verifikasi) dan jaminan persetujuan.
7. **Keamanan dan kendali:** 4 butir singkat (persetujuan per pihak, bisa dicabut, masa berlaku tautan, hapus data kapan saja).
8. **FAQ** akordeon (6 pertanyaan, termasuk "Apakah Slipin terhubung ke Gojek?" dijawab jujur: tidak, data berasal dari unggahan Anda).
9. **CTA penutup** dan **footer** 4 kolom (produk, perusahaan, hukum, kontak) dengan catatan "Pratinjau produk. Data yang tampil adalah data ilustrasi."

**State:** skeleton tidak diperlukan; pastikan LCP cepat (tanpa video, tanpa gambar berat).

**Wireframe hero (desktop):**
```
+---------------------------------------------------------------+
| Slipin        Cara kerja  Untuk pembiayaan  Keamanan  [Masuk] |
+---------------------------------------------------------------+
|  Penghasilan Anda nyata.            +----------------------+  |
|  Buktikan dengan satu laporan.      | LAPORAN PENDAPATAN   |  |
|                                     | Jun-Nov 2026         |  |
|  Gabungkan pendapatan dari semua    | Bersih rata-rata     |  |
|  platform, lihat bersihnya, bagikan | Rp 3.370.000 / bln   |  |
|  ke bank hanya jika Anda setuju.    | [ stacked bar ... ]  |  |
|                                     | Terverifikasi        |  |
|  [ Coba prototype ]  Lihat contoh   +----------------------+  |
+---------------------------------------------------------------+
```

### S2. Masuk / Daftar (`/masuk`)

- Layout 2 kolom desktop (kiri formulir, kanan panel penjelasan singkat); 1 kolom mobile.
- Langkah 1: nomor ponsel (prefix +62), tombol "Kirim kode". Langkah 2: 6 kotak OTP (kode simulasi `123456`, tampilkan petunjuk kecil "Kode prototype: 123456").
- Pilihan peran di bawah: **Pekerja** (default) atau **Petugas pembiayaan**; peran menentukan tujuan setelah masuk.
- **State:** error kode salah, kirim ulang dengan hitung mundur 30 detik, memuat.

### S3. Sumber Data dan Unggahan (`/app/sumber`)

**Tujuan:** pekerja memasukkan bukti pendapatan dari berbagai platform dengan rasa aman dan terkendali.

- **Stepper 3 langkah:** (1) Pilih platform, (2) Unggah tangkapan layar, (3) Tinjau hasil baca.
- **Langkah 1:** kartu platform bisa dipilih ganda (Gojek, Grab, Maxim, inDrive, Shopee, Lainnya). Setiap kartu menampilkan nama dan contoh halaman yang perlu difoto ("Rekap pendapatan mingguan").
- **Langkah 2:** Upload Dropzone per platform, format JPG/PNG/PDF, maks 10 MB. Panel samping "Contoh tangkapan layar yang jelas" dan catatan privasi.
- **Langkah 3:** tabel hasil baca (tanggal, platform, jumlah, kepercayaan baca: Tinggi/Sedang/Perlu cek). Baris "Perlu cek" disorot lembut dan bisa diedit inline. Tombol primer "Simpan ke ringkasan".
- **State:** unggahan berjalan (progres), gagal baca (pesan ramah plus saran foto ulang), sukses (toast plus tautan ke Dashboard).
- Pembacaan OCR **disimulasikan** dengan jeda palsu 1,5 detik dan data dummy.

### S4. Dashboard (`/app`)

**Tujuan:** menjawab "berapa sebenarnya penghasilan bersih saya, dan apakah stabil?"

**Struktur:**
1. **Baris judul:** "Ringkasan, Jun-Nov 2026" dengan pemilih periode (3/6/12 bulan).
2. **4 Stat:** Pendapatan kotor rata-rata, Biaya operasional rata-rata, **Pendapatan bersih rata-rata** (paling menonjol), Kapasitas cicilan aman.
3. **Grafik utama (lebar 8 kolom):** stacked bar pendapatan per platform per bulan dengan garis pendapatan bersih di atasnya.
4. **Panel samping (4 kolom):** "Konsistensi pendapatan" (label Stabil, penjelasan 1 kalimat, bukan skor kredit) dan "Status laporan" (Terverifikasi / belum lengkap, bulan yang kurang).
5. **Tabel "Aktivitas terbaru"** (5 baris): unggahan, laporan dibagikan, persetujuan.
6. **Aksi cepat:** Unggah rekap baru, Buat laporan.
- **State:** kosong (belum ada data) dengan satu CTA "Unggah rekap pertama", memuat (skeleton), data kurang dari 3 bulan (banner info: laporan butuh minimal 3 bulan).

**Wireframe (desktop):**
```
+--------+-------------------------------------------------------+
| Side   | Ringkasan  Jun-Nov 2026            [3b][6b][12b]      |
| bar    |-------------------------------------------------------|
|        | KOTOR      BIAYA      BERSIH (utama)   CICILAN AMAN   |
|        | 5,17 jt    1,80 jt    3,37 jt          1,01 jt        |
|        |-------------------------------------------------------|
|        | [ Stacked bar 6 bulan + garis bersih ] | Konsistensi  |
|        |                                        | Stabil       |
|        |-------------------------------------------------------|
|        | Aktivitas terbaru (tabel)                             |
+--------+-------------------------------------------------------+
```

### S5. Biaya Operasional (`/app/biaya`)

**Tujuan:** mengubah pendapatan kotor menjadi bersih secara jujur.

- Formulir ringkas per bulan: bensin/pengisian daya, servis dan suku cadang, pulsa/kuota, cicilan kendaraan, parkir/tol, lainnya. Tiap baris punya nilai Rp dan catatan opsional.
- Opsi "Perkirakan otomatis" mengisi dari asumsi (jarak, konsumsi, harga BBM) lewat pelacak sederhana; tampilkan sebagai bantuan, bukan kebenaran.
- Panel kanan sticky: **Ringkasan bulan** (kotor, total biaya, bersih) yang berubah langsung saat mengetik.
- **State:** validasi angka negatif, pemulihan draf otomatis, simpan berhasil.

### S6. Simulasi Cicilan Aman (`/app/simulasi`)

**Tujuan:** pembeda etis. Membantu pekerja memahami batas cicilan sebelum berutang.

- Input: jenis pembiayaan (KPR, KUR, motor, lainnya), nominal, tenor, suku bunga perkiraan (dengan label "perkiraan, bukan penawaran").
- Hasil: **cicilan per bulan**, **rasio terhadap pendapatan bersih**, ditampilkan pada **Meter** tiga zona: Aman (≤30%), Waspada (31-40%), Berisiko (>40%). Teks penjelasan netral dan tegas ("Cicilan ini mengambil 46% pendapatan bersih rata-rata Anda.").
- Kartu "Yang perlu dipertimbangkan": sisa uang bulanan setelah cicilan, dampak jika pendapatan turun 20%.
- **Tidak ada** tombol "ajukan sekarang". Aksi sekunder: "Simpan simulasi" dan "Sertakan ringkasan di laporan".

### S7. Laporan Pendapatan / Slip (`/app/laporan`)

**Tujuan:** menghasilkan dokumen yang tampak resmi dan bisa dibagikan.

- Kiri: panel pengaturan (periode 3/6/12 bulan, sertakan rincian per platform, sertakan biaya, sertakan simulasi). Kanan: **Document Preview** A4.
- **Isi dokumen:** kop (logo, nomor laporan, tanggal terbit), identitas pekerja (nama, 4 digit akhir nomor ponsel, kota), tabel bulanan (kotor, biaya, bersih), rata-rata dan konsistensi, daftar sumber data, **kode verifikasi plus QR dummy**, pernyataan persetujuan, catatan pembatasan ("Dokumen ini disusun dari data yang diunggah pekerja dan bukan jaminan kredit").
- Aksi: **Unduh PDF** (simulasi), **Bagikan tautan** (modal: pilih pihak penerima, masa berlaku 24 jam/7 hari/30 hari, salin tautan), **Cabut akses**.
- **State:** laporan belum cukup data (nonaktif dengan alasan), membuat laporan (skeleton + progres), tautan aktif dan kedaluwarsa.

### S8. Persetujuan dan Privasi (`/app/privasi`)

- Daftar **pihak yang punya akses** (tabel): nama lembaga, jenis data yang dilihat, tanggal mulai, masa berlaku, status, tombol **Cabut**.
- **Riwayat akses** (timeline): kapan laporan dibuka, oleh siapa (nama lembaga), dari mana tautan.
- **Kelola data:** ekspor semua data saya, hapus semua data (modal konfirmasi dua langkah mengetik "HAPUS").
- Penjelasan singkat tentang prinsip: data hanya dipakai untuk membuat laporan, tidak dijual.

### S9. Portal Pemberi Pembiayaan (`/pembiayaan`)

**Tujuan:** menunjukkan sisi pembayar: bank menilai lebih cepat dan lebih yakin.

- **Daftar pemohon** (Data Table): nama (disamarkan sebagian), jenis pembiayaan, periode laporan, pendapatan bersih rata-rata, konsistensi, status verifikasi, tanggal akses diberikan. Filter (status, rentang pendapatan, tanggal), pencarian, ekspor CSV (simulasi).
- **Detail pemohon** (`/pembiayaan/[id]`): ringkasan angka, grafik 6 bulan, tabel bulanan, sumber data, **tanda perhatian otomatis** (misalnya "Bulan Sep turun 14%", "1 sumber berkepercayaan baca sedang"), tombol "Tandai terverifikasi" dan "Minta data tambahan" (membuka modal pesan).
- Pita informasi tetap: "Anda melihat data ini atas persetujuan pemohon, berlaku sampai 12 Des 2026."
- **State:** daftar kosong, akses kedaluwarsa (halaman dengan pesan jelas), memuat.

---

## 7. Data Dummy (konsisten di seluruh layar)

**Pekerja contoh:** Andi Saputra, driver ojol dan kurir, Medan, ponsel berakhiran 4821.

| Bulan | Gojek | Grab | Maxim | Kotor | Biaya | **Bersih** |
|---|---|---|---|---|---|---|
| Jun 2026 | 2.950.000 | 1.420.000 | 610.000 | 4.980.000 | 1.710.000 | **3.270.000** |
| Jul 2026 | 3.120.000 | 1.380.000 | 540.000 | 5.040.000 | 1.760.000 | **3.280.000** |
| Agu 2026 | 3.050.000 | 1.510.000 | 700.000 | 5.260.000 | 1.820.000 | **3.440.000** |
| Sep 2026 | 2.870.000 | 1.290.000 | 480.000 | 4.640.000 | 1.690.000 | **2.950.000** |
| Okt 2026 | 3.240.000 | 1.560.000 | 650.000 | 5.450.000 | 1.880.000 | **3.570.000** |
| Nov 2026 | 3.310.000 | 1.610.000 | 720.000 | 5.640.000 | 1.930.000 | **3.710.000** |

- **Rata-rata bersih:** Rp 3.370.000 per bulan.
- **Kapasitas cicilan aman (30%):** Rp 1.011.000 per bulan.
- **Konsistensi:** "Stabil" (ditampilkan sebagai label, bukan skor kredit).
- **Pemohon di portal pembiayaan:** buat 12 baris dummy dengan nama disamarkan ("A\*\*\* S\*\*\*\*\*\*"), variasi pendapatan Rp 2,4 jt sampai Rp 6,1 jt, status campuran.
- Simpan semua di `src/data/` sebagai berkas TypeScript bertipe, **tidak ada angka dikarang di dalam komponen**.

---

## 8. Microcopy dan Nada Bahasa

**Nada:** jelas, tenang, hormat, spesifik. Bahasa Indonesia baku yang ramah, tanpa jargon, tanpa tanda seru berlebihan.

| Konteks | Gunakan | Hindari |
|---|---|---|
| H1 landing | "Penghasilan Anda nyata. Buktikan dengan satu laporan." | "Revolusi finansial untuk pekerja gig!" |
| Tombol utama | "Unggah rekap pendapatan" | "Mulai sekarang!" |
| Empty state dashboard | "Belum ada data. Unggah rekap mingguan pertama Anda untuk melihat pendapatan bersih." | "Ups, kosong!" |
| Error unggahan | "Angka pada gambar ini sulit dibaca. Coba foto ulang dengan layar lebih terang." | "Terjadi kesalahan." |
| Persetujuan | "Lembaga Pembiayaan A bisa melihat laporan Jun-Nov 2026 sampai 12 Des 2026. Anda bisa mencabutnya kapan saja." | "Dengan melanjutkan, Anda menyetujui semua." |
| Simulasi berisiko | "Cicilan ini mengambil 46% pendapatan bersih rata-rata Anda." | "Wah, terlalu besar!" |

Aturan: kalimat aktif, kata kerja di awal tombol, angka selalu dengan satuan, tanggal format `12 Des 2026`.

---

## 9. Aksesibilitas (WCAG 2.2 AA)

- Kontras sesuai bagian 2.1; fokus terlihat jelas di semua elemen interaktif.
- Seluruh fungsi bisa dipakai dengan keyboard; urutan tab logis; tautan "Lewati ke konten".
- Grafik punya ringkasan teks dan tabel data alternatif (tombol "Lihat sebagai tabel").
- Formulir: label terhubung, pesan error dikaitkan dengan `aria-describedby`, tidak hanya warna.
- Gerak: hormati `prefers-reduced-motion`.
- Bahasa dokumen `lang="id"`; format angka dan tanggal lokal `id-ID`.
- Target sentuh 44 px; zoom 200% tanpa kehilangan fungsi.

---

## 10. Teknologi dan Struktur Folder (prototype frontend)

- **Stack:** Next.js (App Router) + TypeScript + Tailwind CSS. Grafik: Recharts atau Visx (tanpa gradien). Ikon: Lucide. Font: IBM Plex via `next/font`.
- **Tanpa backend.** Data dari `src/data/*`, "autentikasi" dan unggahan disimulasikan. Status sesi disimpan di memori/`localStorage` hanya untuk demo.
- **Dokumen PDF:** gunakan tampilan cetak (`@media print`) atau pembuatan PDF sisi klien sederhana; tidak wajib sempurna.

```
src/
├── app/
│   ├── (publik)/page.tsx            # S1
│   ├── masuk/page.tsx               # S2
│   ├── app/                         # aplikasi pekerja
│   │   ├── layout.tsx               # shell
│   │   ├── page.tsx                 # S4
│   │   ├── sumber/page.tsx          # S3
│   │   ├── biaya/page.tsx           # S5
│   │   ├── simulasi/page.tsx        # S6
│   │   ├── laporan/page.tsx         # S7
│   │   └── privasi/page.tsx         # S8
│   └── pembiayaan/
│       ├── page.tsx                 # S9 daftar
│       └── [id]/page.tsx            # S9 detail
├── components/
│   ├── ui/                          # komponen dasar (bagian 3)
│   ├── charts/
│   ├── layout/
│   └── report/
├── data/                            # data dummy bertipe
├── lib/                             # format Rupiah, tanggal, kalkulasi cicilan
└── styles/tokens.css
```
