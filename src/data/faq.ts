export interface FaqItem {
  readonly pertanyaan: string;
  readonly jawaban: string;
}

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    pertanyaan: "Apakah Slipin terhubung ke Gojek?",
    jawaban:
      "Tidak. Slipin tidak terhubung ke Gojek, Grab, Maxim, atau sistem platform mana pun. Seluruh ringkasan berasal dari tangkapan layar yang Anda unggah sendiri.",
  },
  {
    pertanyaan: "Apakah laporan ini sudah diterima bank?",
    jawaban:
      "Belum. Slipin masih dalam tahap pengembangan awal dan belum bermitra dengan bank atau lembaga pembiayaan mana pun. Nama lembaga yang tampil di pratinjau bersifat ilustrasi.",
  },
  {
    pertanyaan: "Siapa yang membayar Slipin?",
    jawaban:
      "Pekerja memakai Slipin secara gratis. Lembaga pembiayaan membayar biaya per laporan terverifikasi yang dibuka atas persetujuan pekerja atau langganan portal, dengan besaran ditetapkan pada tahap uji coba dengan mitra.",
  },
  {
    pertanyaan: "Seberapa akurat pembacaan tangkapan layar?",
    jawaban:
      "Pada pratinjau ini pembacaan masih disimulasikan dengan data ilustrasi. Pada penggunaan penuh, setiap angka yang terbaca dapat Anda periksa dan koreksi terlebih dahulu sebelum disimpan.",
  },
  {
    pertanyaan: "Bagaimana saya mencabut akses bank?",
    jawaban:
      "Anda dapat membuka halaman Privasi lalu menghentikan izin akses untuk lembaga terkait. Pencabutan berlaku seketika sehingga tautan tidak lagi menampilkan laporan Anda.",
  },
  {
    pertanyaan: "Apakah Slipin mendorong saya berutang?",
    jawaban:
      "Tidak. Slipin menampilkan pendapatan bersih serta batas kapasitas cicilan aman (maksimal 30% dari rata-rata bersih), tanpa tombol ajukan pinjaman dan tanpa komisi dari pinjaman yang disetujui.",
  },
];
