import { PrivacyClient } from "@/components/privacy/privacy-client";
import {
  BIAYA_BULANAN,
  DAFTAR_PIHAK_AKSES,
  KONSISTENSI_PEKERJA,
  PEKERJA_CONTOH,
  PENDAPATAN_BULANAN,
  RIWAYAT_AKSES,
} from "@/data";

/* h1 milik Header pada AppShell; halaman hanya memakai h2 atau di bawahnya. */
export default function PrivasiPage() {
  return (
    <PrivacyClient
      pekerja={PEKERJA_CONTOH}
      pendapatan={PENDAPATAN_BULANAN}
      biaya={BIAYA_BULANAN}
      konsistensi={KONSISTENSI_PEKERJA}
      daftarAksesAwal={DAFTAR_PIHAK_AKSES}
      riwayatAksesAwal={RIWAYAT_AKSES}
    />
  );
}
