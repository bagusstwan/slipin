import type { Metadata } from "next";
import { ChartsGalleryClient } from "./gallery-client";

export const metadata: Metadata = {
  title: "Galeri Komponen Grafik — Slipin",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ChartsGalleryPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-8">
      <header className="border-border border-b pb-8">
        <p className="text-ink-3 text-sm font-medium">Komponen Grafik Slipin</p>
        <h1 className="tracking-heading text-ink mt-2 font-serif text-4xl font-medium">
          Galeri komponen grafik dan meter
        </h1>
        <p className="measure text-ink-2 mt-3 text-base">
          Katalog internal untuk memverifikasi ChartFrame, StackedBarChart,
          LineChart, dan ZoneMeter beserta tampilan tabel alternatif.
        </p>
      </header>

      <ChartsGalleryClient />
    </main>
  );
}
