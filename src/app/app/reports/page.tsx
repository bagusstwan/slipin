import type { Metadata } from "next";
import { ReportsClient } from "@/components/reports/reports-client";
import {
  BIAYA_BULANAN,
  DAFTAR_PIHAK_AKSES,
  DAFTAR_PLATFORM,
  DEMO_TODAY,
  KONSISTENSI_PEKERJA,
  PEKERJA_CONTOH,
  PENDAPATAN_BULANAN,
  SKENARIO_SIMULASI_DEFAULT,
  SUMBER_TERVERIFIKASI_LAPORAN,
} from "@/data";

export const metadata: Metadata = {
  title: "Laporan Pendapatan | Slipin",
};

/* h1 milik Header pada AppShell; halaman hanya memakai h2 atau di bawahnya. */
export default function LaporanPendapatanPage() {
  return (
    <ReportsClient
      pendapatan={PENDAPATAN_BULANAN}
      biaya={BIAYA_BULANAN}
      pekerja={PEKERJA_CONTOH}
      konsistensi={KONSISTENSI_PEKERJA}
      daftarPlatform={DAFTAR_PLATFORM}
      sumberTerpakai={SUMBER_TERVERIFIKASI_LAPORAN}
      skenarioSimulasi={SKENARIO_SIMULASI_DEFAULT}
      daftarPihakAkses={DAFTAR_PIHAK_AKSES}
      tanggalHariIni={DEMO_TODAY}
    />
  );
}
