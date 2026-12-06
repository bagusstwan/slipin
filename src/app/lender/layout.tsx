import type { Metadata } from "next";
import type { ReactNode } from "react";
import { LenderShell } from "@/components/lender/lender-shell";
import { DAFTAR_PIHAK_AKSES } from "@/data";

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
  alternates: null,
};

export default function LenderLayout({ children }: { children: ReactNode }) {
  const lembagaAktif = DAFTAR_PIHAK_AKSES[0]?.lembaga ?? "Lembaga Pembiayaan A";

  return <LenderShell lembagaNama={lembagaAktif}>{children}</LenderShell>;
}
