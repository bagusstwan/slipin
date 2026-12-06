import type { PihakAkses, RiwayatAkses } from "./types";

export const DAFTAR_PIHAK_AKSES: PihakAkses[] = [
  {
    id: "aks-01",
    lembaga: "Lembaga Pembiayaan A",
    dataDilihat: "Laporan bersih 6 bulan, sumber data, ringkasan simulasi",
    tanggalMulai: "2026-11-12",
    masaBerlaku: "2026-12-12",
    status: "Aktif",
  },
  {
    id: "aks-02",
    lembaga: "Koperasi Maju Bersama",
    dataDilihat: "Laporan bersih 6 bulan dan daftar sumber data",
    tanggalMulai: "2026-10-01",
    masaBerlaku: "2026-10-31",
    status: "Kedaluwarsa",
  },
  {
    id: "aks-03",
    lembaga: "PT Dana Mikro Nusantara",
    dataDilihat: "Ringkasan pendapatan bersih tanpa rincian simulasi",
    tanggalMulai: "2026-11-01",
    masaBerlaku: "2026-12-01",
    status: "Dicabut",
  },
];

export const RIWAYAT_AKSES: RiwayatAkses[] = [
  {
    id: "rw-01",
    tanggal: "2026-12-02",
    lembaga: "Lembaga Pembiayaan A",
    tautan: "slipin.demo/lender/pmh-01",
    keterangan: "Petugas pembiayaan membuka laporan pendapatan Jun-Nov 2026",
  },
  {
    id: "rw-02",
    tanggal: "2026-11-26",
    lembaga: "Lembaga Pembiayaan A",
    tautan: "slipin.demo/lender/pmh-01",
    keterangan: "Mengunduh salinan ringkasan laporan terverifikasi",
  },
  {
    id: "rw-03",
    tanggal: "2026-11-14",
    lembaga: "PT Dana Mikro Nusantara",
    tautan: "slipin.demo/lender/pmh-01",
    keterangan: "Akses tautan dihentikan oleh pekerja",
  },
  {
    id: "rw-04",
    tanggal: "2026-11-04",
    lembaga: "PT Dana Mikro Nusantara",
    tautan: "slipin.demo/lender/pmh-01",
    keterangan: "Membuka pratinjau laporan pendapatan",
  },
  {
    id: "rw-05",
    tanggal: "2026-10-18",
    lembaga: "Koperasi Maju Bersama",
    tautan: "slipin.demo/lender/pmh-01",
    keterangan: "Membuka laporan pendapatan Mei-Okt 2026 sebelum kedaluwarsa",
  },
];
