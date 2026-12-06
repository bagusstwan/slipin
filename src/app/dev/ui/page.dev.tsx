import type { Metadata } from "next";
import { ButtonSection, FormControlsSection } from "./actions-forms-sections";
import { BadgeAndCardSections, ToggleSection } from "./display-sections";
import { KeyboardFocusSection } from "./keyboard-section";

export const metadata: Metadata = {
  title: "Galeri Komponen UI — Slipin",
  robots: {
    index: false,
    follow: false,
  },
};

export default function UiGalleryPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-8">
      <header className="border-border border-b pb-8">
        <p className="text-ink-3 text-sm font-medium">Komponen Dasar Slipin</p>
        <h1 className="tracking-heading text-ink mt-2 font-serif text-4xl font-medium">
          Galeri komponen antarmuka dasar
        </h1>
        <p className="measure text-ink-2 mt-3 text-base">
          Katalog internal untuk memverifikasi ukuran target sentuh, kontras
          warna, status error, dan navigasi keyboard pada komponen dasar.
        </p>
      </header>

      <div className="mt-12 space-y-12">
        <ButtonSection />
        <FormControlsSection />
        <ToggleSection />
        <BadgeAndCardSections />
        <KeyboardFocusSection />
      </div>
    </main>
  );
}
