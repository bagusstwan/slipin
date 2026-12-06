import type { Metadata } from "next";
import { DashboardClient } from "@/components/dashboard/dashboard-client";
import {
  AKTIVITAS_TERBARU,
  BIAYA_BULANAN,
  KONSISTENSI_PEKERJA,
  PENDAPATAN_BULANAN,
} from "@/data";

export const metadata: Metadata = {
  title: "Ringkasan | Slipin",
};

/* h1 milik Header pada AppShell; halaman hanya memakai h2 atau di bawahnya. */
export default function DashboardPage() {
  return (
    <DashboardClient
      pendapatan={PENDAPATAN_BULANAN}
      biaya={BIAYA_BULANAN}
      konsistensi={KONSISTENSI_PEKERJA}
      aktivitas={AKTIVITAS_TERBARU}
    />
  );
}
