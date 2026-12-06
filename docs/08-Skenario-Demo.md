# Skenario Demo 5 Menit Slipin

Dokumen ini memandu presentasi langsung (live demo) prototype **Slipin** selama tepat 5 menit, dilengkapi jalur potong 3 menit bila waktu presentasi dipersingkat, serta langkah cadangan apabila kendala perangkat muncul di lokasi demo.

## Persiapan Sebelum Naik Panggung (T-2 Menit)

1. Jalankan server produksi lokal di latar belakang agar navigasi instan:
   `npm run build && npm run start` (buka `http://localhost:3000`).
2. Siapkan browser bersih (100% zoom, jendela desktop `1440px`, tanpa ekstensi pengganggu).
3. Catat data masuk prototype:
   - **Nomor ponsel pekerja**: `081234564821` (menerima awalan `08`, `8`, `62`, atau `+62`).
   - **Kode OTP prototype**: `123456` (ditampilkan di layar konfirmasi OTP).
   - **Tanggal acuan data contoh**: `3 Desember 2026` (`DEMO_TODAY = 2026-12-03`), periode laporan `Jun-Nov 2026`.

---

## Alur Presentasi Utama (Total 5 Menit)

### Menit 0:00 - 0:45 | Masalah & Janji Nilai di Halaman Utama (`/`)

- **Rute**: `/`
- **Aksi**:
  1. Tampilkan bagian atas (*Hero*) yang langsung terbaca: judul *"Penghasilan Anda nyata. Buktikan dengan satu laporan."* bersama pratinjau laporan terverifikasi (`Rp 3.370.000` rata-rata bersih per bulan).
  2. Gulir singkat ke blok *"Cara kerja"* dan *"Bersih vs kotor"* untuk menunjukkan mengapa pekerja ojol/kurir sering ditolak: penghasilan kotor tampak fluktuatif, padahal setelah biaya operasional tetap stabil.
- **Poin bicara kunci**:
  > *"Pekerja gig punya pendapatan nyata di berbagai aplikasi, tetapi tidak punya bukti bersih standar yang mudah dibaca lembaga pembiayaan. Slipin menggabungkan catatan multi-platform menjadi satu laporan bersih dengan kendali privasi penuh di tangan pekerja."*

### Menit 0:45 - 1:30 | Masuk Pekerja & Ringkasan Bersih (`/sign-in` -> `/app`)

- **Rute**: Klik **Coba prototype** -> `/sign-in` -> `/app`
- **Aksi**:
  1. Masukkan nomor ponsel contoh `081234564821`, klik **Kirim kode verifikasi**.
  2. Pada layar OTP, masukkan `123456` untuk masuk ke aplikasi pekerja (`/app`).
  3. Di **Ringkasan** (`/app`), tunjukkan KPI utama **Andi Saputra**: rata-rata pendapatan bersih **`Rp 3.370.000/bulan`**, kapasitas cicilan aman 30% **`Rp 1.011.000/bulan`**, serta status konsistensi **Stabil**.
- **Poin bicara kunci**:
  > *"Tanpa formulir panjang, pekerja masuk dengan nomor ponsel dan langsung melihat pendapatan bersih rata-rata 6 bulan terakhir beserta batas aman cicilannya."*

### Menit 1:30 - 2:25 | Unggah Sumber Data & Atur Biaya Operasional (`/app/sources` -> `/app/expenses`)

- **Rute**: Klik **Sumber Data** (`/app/sources`) -> **Biaya** (`/app/expenses`)
- **Aksi**:
  1. Di `/app/sources`, tunjukkan daftar berkas contoh dari **Gojek**, **Grab**, dan **Maxim**, lalu lakukan satu simulasi tinjau / unggah tangkapan layar hingga status siap dipakai.
  2. Berpindah ke `/app/expenses`, ubah salah satu komponen biaya (misalnya bensin atau cicilan kendaraan) untuk memperlihatkan perhitungan bersih bulan terkait secara langsung (*catatan prototype*: perubahan sesi biaya tidak menimpa data ringkasan statis).
- **Poin bicara kunci**:
  > *"Slipin tidak hanya menjumlahkan pendapatan kotor. Biaya bensin, servis, pulsa, dan cicilan kendaraan dihitung terpisah agar analisis kapasitas bayar jujur terhadap beban kerja harian."*

### Menit 2:25 - 3:20 | Simulasi Cicilan Aman & Laporan A4 (`/app/simulation` -> `/app/reports`)

- **Rute**: Klik **Simulasi** (`/app/simulation`) -> **Laporan** (`/app/reports`)
- **Aksi**:
  1. Di `/app/simulation`, tampilkan skenario KPR bawaan (`Rp 180.000.000`, tenor `240` bulan, bunga `5%`) dan geser tenor/pokok agar meteran zona berpindah antara zona **Aman**, **Hati-hati**, dan **Berisiko** terhadap batas `Rp 1.011.000/bulan`.
  2. Buka `/app/reports`, tunjukkan pratinjau dokumen **A4** bernomor `SLP-2026-1203-4821` lengkap dengan kode verifikasi `VER-SLP-4821-86A9`, lalu buka modal **Bagikan tautan** dan tunjukkan tombol **Cetak / Simpan PDF**.
- **Poin bicara kunci**:
  > *"Sebelum mengajukan pembiayaan, pekerja bisa menguji sendiri apakah cicilan masih di zona aman 30%. Ketika siap, satu dokumen A4 terverifikasi siap dibagikan atau dicetak."*

### Menit 3:20 - 4:05 | Kontrol Privasi Pekerja (`/app/privacy`)

- **Rute**: Klik menu **Privasi** di header -> `/app/privacy`
- **Aksi**:
  1. Tunjukkan daftar pihak dengan akses: **Lembaga Pembiayaan A** berstatus `Aktif` (berlaku `12 Nov - 12 Des 2026`), sementara **Koperasi Maju Bersama** (`Kedaluwarsa`) dan **PT Dana Mikro Nusantara** (`Dicabut`).
  2. Klik **Cabut akses** pada **Lembaga Pembiayaan A** (dengan dialog konfirmasi) untuk mendemonstrasikan pencabutan izin satu klik beserta log riwayat akses.
- **Poin bicara kunci**:
  > *"Pemilik data adalah pekerja. Setiap lembaga memiliki masa berlaku akses eksplisit dan dapat dicabut kapan saja tanpa menghapus riwayat audit."*

### Menit 4:05 - 5:00 | Portal Pemberi Pembiayaan (`/lender` -> `/lender/pmh-01`)

- **Rute**: Buka `/lender` (atau klik tautan demo portal dari header/pratinjau laporan) -> `/lender/pmh-01`
- **Aksi**:
  1. Di `/lender`, tunjukkan ringkasan portal berbasis **akses aktif saja** (10 pemohon aktif, 2 berakhir; nama pekerja disamarkan menjadi inisial seperti `A*** S******`).
  2. Gunakan filter status **Terverifikasi** atau pencarian kota (`Medan`), lalu buka detail **`pmh-01`** (`/lender/pmh-01`) yang memuat ringkasan bersih, tren 6 bulan, sumber terverifikasi, dan tombol ekspor CSV/JSON/Cetak.
  3. Akhiri dengan menyebut secara jujur bahwa rute `/for-lenders` menjelaskan batas prototype secara transparan bagi mitra lembaga pembiayaan.
- **Poin bicara kunci**:
  > *"Dari sisi lembaga pembiayaan, petugas cukup meninjau pemohon dengan izin aktif, menyaring kapasitas aman, memeriksa konsistensi 6 bulan, dan mengekspor ringkasan—tanpa akses ke data mentah yang tidak diizinkan."*

---

## Jalur Potong 3 Menit (Jika Waktu Presentasi Dipadatkan)

Gunakan urutan ringkas berikut tanpa kehilangan alur utama kedua sisi:

| Segmen | Waktu | Rute & Fokus |
| --- | --- | --- |
| 1. Masalah & nilai | `0:00 - 0:35` | `/` — Hero headline + pratinjau laporan bersih `Rp 3.370.000` |
| 2. Masuk & Ringkasan | `0:35 - 1:15` | `/sign-in` (`081234564821` + OTP `123456`) -> `/app` (KPI bersih, kapasitas aman `Rp 1.011.000`, status `Stabil`) |
| 3. Simulasi & Laporan | `1:15 - 2:10` | `/app/simulation` (ubah slider lihat zona berubah) -> `/app/reports` (pratinjau A4 + Bagikan tautan) |
| 4. Privasi & Portal Lembaga | `2:10 - 3:00` | `/app/privacy` (perlihatkan status akses) -> `/lender` -> `/lender/pmh-01` |

*(Lewati langkah isi ulang form di `/app/sources` dan `/app/expenses`, cukup sebutkan dalam satu kalimat bahwa sumber dan biaya dapat disesuaikan.)*

---

## Rencana Cadangan (Fallback Plan)

1. **Masuk OTP tertahan / salah ketik**: Langsung buka rute `/app` secara langsung (aplikasi prototype tidak memblokir URL internal demi kelancaran presentasi).
2. **Dialog cetak browser (`window.print()`) lambat atau tidak muncul di proyektor**: Gunakan tampilan pratinjau dokumen **A4** di `/app/reports` sebagai bukti cetak visual, lalu lanjutkan ke `/lender/pmh-01`.
3. **Jaringan atau port terganggu**: Pastikan menjalankan server produksi lokal (`npm run start`) jauh sebelum sesi dimulai; seluruh font (`Plus Jakarta Sans`, `Fraunces`, `JetBrains Mono`) dan data contoh berada lokal tanpa ketergantungan internet.
