export type PlatformId =
  "gojek" | "grab" | "maxim" | "indrive" | "shopee" | "lainnya";

export interface Pekerja {
  id: string;
  nama: string;
  peran: string;
  kota: string;
  ponsel4Digit: string;
}

export interface PendapatanPlatform {
  gojek: number;
  grab: number;
  maxim: number;
  lainnya?: number;
}

export interface PendapatanBulan extends PendapatanPlatform {
  bulan: string;
}

export interface BiayaKategori {
  bensin: number;
  servis: number;
  pulsa: number;
  cicilanKendaraan: number;
  parkirTol: number;
  lainnya: number;
}

export interface BiayaBulan extends BiayaKategori {
  bulan: string;
}

export interface PlatformInfo {
  id: PlatformId;
  nama: string;
  halamanDifoto: string;
}

export type KepercayaanBaca = "Tinggi" | "Sedang" | "Perlu cek";

export interface HasilBacaOCR {
  id: string;
  tanggal: string;
  platform: PlatformId;
  jumlah: number;
  kepercayaan: KepercayaanBaca;
}

export type JenisAktivitas = "unggahan" | "laporan" | "persetujuan";

export interface AktivitasTerbaru {
  id: string;
  tanggal: string;
  jenis: JenisAktivitas;
  keterangan: string;
}

export type StatusAkses = "Aktif" | "Kedaluwarsa" | "Dicabut";

export interface PihakAkses {
  id: string;
  lembaga: string;
  dataDilihat: string;
  tanggalMulai: string;
  masaBerlaku: string;
  status: StatusAkses;
}

export interface RiwayatAkses {
  id: string;
  tanggal: string;
  lembaga: string;
  tautan: string;
  keterangan: string;
}

export type JenisPembiayaan = "KPR" | "KUR" | "Motor" | "Lainnya";

export type StatusVerifikasiPemohon =
  "Terverifikasi" | "Menunggu" | "Perlu tinjauan" | "Dicabut";

export type KepercayaanSumber = "Tinggi" | "Sedang";

export interface BersihBulanPemohon {
  bulan: string;
  bersih: number;
}

export interface PemohonPembiayaan {
  id: string;
  namaSamar: string;
  kota: string;
  jenisPembiayaan: JenisPembiayaan;
  periodeMulai: string;
  periodeSelesai: string;
  bersihPerBulan: BersihBulanPemohon[];
  kepercayaanSumber: KepercayaanSumber;
  status: StatusVerifikasiPemohon;
  tanggalAkses: string;
  batasAkses: string;
  sumberData: PlatformId[];
}

export interface KonsistensiPendapatan {
  nilai: number;
  label: string;
  penjelasan: string;
}

export interface SkenarioSimulasi {
  jenisPembiayaan: JenisPembiayaan;
  pokok: number;
  bungaTahunan: number;
  tenorBulan: number;
}

export type ZonaCicilan = "aman" | "waspada" | "berisiko";

export interface PenurunanBulan {
  bulan: string;
  penurunan: number;
}
