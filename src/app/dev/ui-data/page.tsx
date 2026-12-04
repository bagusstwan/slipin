import type { Metadata } from "next";
import { UiDataGalleryClient } from "./gallery-client";

export const metadata: Metadata = {
  title: "Galeri Komponen Data — Slipin",
  robots: {
    index: false,
    follow: false,
  },
};

export default function UiDataGalleryPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-8">
      <header className="border-border border-b pb-8">
        <p className="text-ink-3 text-sm font-medium">Komponen Data Slipin</p>
        <h1 className="tracking-heading text-ink mt-2 font-serif text-4xl font-medium">
          Galeri komponen data dan umpan balik
        </h1>
        <p className="measure text-ink-2 mt-3 text-base">
          Katalog internal untuk memverifikasi Stat, Skeleton, EmptyState,
          Stepper, Dropzone, Modal, Drawer, Toast, dan DataTable.
        </p>
      </header>

      <UiDataGalleryClient />
    </main>
  );
}
