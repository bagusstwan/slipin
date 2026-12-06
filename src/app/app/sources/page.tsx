import type { Metadata } from "next";
import { SourcesClient } from "@/components/sources/sources-client";
import { DAFTAR_PLATFORM, HASIL_BACA_OCR } from "@/data";

export const metadata: Metadata = {
  title: "Sumber Data | Slipin",
};

/* h1 milik Header pada AppShell; halaman hanya memakai h2 atau di bawahnya. */
export default function SumberDataPage() {
  return (
    <SourcesClient
      platforms={DAFTAR_PLATFORM}
      initialOcrRows={HASIL_BACA_OCR}
    />
  );
}
