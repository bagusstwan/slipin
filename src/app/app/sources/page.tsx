import { SourcesClient } from "@/components/sources/sources-client";
import { DAFTAR_PLATFORM, HASIL_BACA_OCR } from "@/data";

/* h1 milik Header pada AppShell; halaman hanya memakai h2 atau di bawahnya. */
export default function SumberDataPage() {
  return (
    <SourcesClient
      platforms={DAFTAR_PLATFORM}
      initialOcrRows={HASIL_BACA_OCR}
    />
  );
}
