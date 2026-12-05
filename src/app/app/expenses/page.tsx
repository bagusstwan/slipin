import type { Metadata } from "next";
import { ExpensesClient } from "@/components/expenses/expenses-client";
import {
  ASUMSI_PERKIRAAN_BENSIN,
  BIAYA_BULANAN,
  KATEGORI_BIAYA_META,
  PENDAPATAN_BULANAN,
} from "@/data";

export const metadata: Metadata = {
  title: "Biaya Operasional | Slipin",
};

/* h1 milik Header pada AppShell; halaman hanya memakai h2 atau di bawahnya. */
export default function BiayaOperasionalPage() {
  return (
    <ExpensesClient
      pendapatan={PENDAPATAN_BULANAN}
      biayaAwal={BIAYA_BULANAN}
      kategoriMeta={KATEGORI_BIAYA_META}
      asumsiBensin={ASUMSI_PERKIRAAN_BENSIN}
    />
  );
}
