import type { Metadata } from "next";
import { SimulationClient } from "@/components/simulation/simulation-client";
import {
  BIAYA_BULANAN,
  PENDAPATAN_BULANAN,
  SKENARIO_SIMULASI_DEFAULT,
} from "@/data";
import { hitungBersih, rataRata, totalBiaya } from "@/lib/income";

export const metadata: Metadata = {
  title: "Simulasi Cicilan Aman | Slipin",
};

/* h1 milik Header pada AppShell; halaman hanya memakai h2 atau di bawahnya. */
export default function SimulasiCicilanPage() {
  const bersihPerBulan = PENDAPATAN_BULANAN.map((p, index) =>
    hitungBersih(p, totalBiaya(BIAYA_BULANAN[index]))
  );
  const bersihRataRata = Math.round(rataRata(bersihPerBulan));

  return (
    <SimulationClient
      bersihRataRata={bersihRataRata}
      defaultSkenario={SKENARIO_SIMULASI_DEFAULT}
    />
  );
}
