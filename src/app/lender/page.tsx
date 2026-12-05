import { LenderListClient } from "@/components/lender/lender-list-client";
import { DAFTAR_PEMOHON, DAFTAR_PIHAK_AKSES, DEMO_TODAY } from "@/data";

export default function PembiayaanPage() {
  const lembagaAktif = DAFTAR_PIHAK_AKSES[0]?.lembaga ?? "Bank Contoh";

  return (
    <LenderListClient
      lembagaNama={lembagaAktif}
      daftarPemohon={DAFTAR_PEMOHON}
      tanggalHariIni={DEMO_TODAY}
    />
  );
}
