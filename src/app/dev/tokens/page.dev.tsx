import type { Metadata } from "next";
import { PaletteSection } from "./palette-section";
import { SpacingElevationSection } from "./spacing-elevation-section";
import { TypographySection } from "./typography-section";

export const metadata: Metadata = {
  title: "Token Desain — Slipin",
  robots: {
    index: false,
    follow: false,
  },
};

export default function DesignTokensPreviewPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-8">
      <header className="border-border border-b pb-8">
        <p className="text-ink-3 text-sm font-medium">Sistem Desain Slipin</p>
        <h1
          data-test="serif-heading"
          className="tracking-heading text-ink mt-2 font-serif text-4xl font-medium"
        >
          Penghasilan Anda nyata. Buktikan dengan satu laporan.
        </h1>
        <p className="measure text-ink-2 mt-3 text-base">
          Halaman rujukan internal untuk memeriksa token warna, skala tipografi,
          angka tabular, grid spasi 4 px, radius, elevasi, dan cincin fokus.
        </p>
      </header>

      <PaletteSection />
      <TypographySection />
      <SpacingElevationSection />
    </main>
  );
}
