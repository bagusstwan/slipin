import type { Metadata } from "next";
import Link from "next/link";
import { SignInFlow, SignInShowcase } from "@/components/auth";
import { GrainOverlay, SlipinMark } from "@/components/marketing";
import { SkipLink } from "@/components/shell";

export const metadata: Metadata = {
  title: "Masuk",
  description:
    "Masuk ke pratinjau Slipin sebagai pekerja gig atau petugas pembiayaan menggunakan verifikasi OTP simulasi.",
  robots: {
    index: false,
    follow: false,
  },
  alternates: null,
};

export default function SignInPage() {
  return (
    <div className="bg-surface text-ink relative grid min-h-dvh grid-cols-1 grid-rows-[auto_1fr] lg:grid-cols-12">
      <GrainOverlay />
      <SkipLink />

      {/* Pita header terang champagne: ringkas di mobile, menyatu di puncak panel kiri desktop */}
      <header className="bg-champagne-tint text-ink border-border relative z-20 border-b px-4 py-4 sm:px-8 lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:border-r lg:border-b-0 lg:px-10 lg:pt-10 lg:pb-0">
        <div className="flex flex-col gap-1.5">
          <nav
            aria-label="Navigasi masuk"
            className="flex items-center justify-between"
          >
            <Link
              href="/"
              className="tracking-heading text-ink focus-visible:outline-accent-dark inline-flex min-h-11 items-center gap-2.5 rounded-sm font-serif text-xl font-semibold focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <SlipinMark />
              <span>Slipin</span>
            </Link>
            <span className="border-border-strong bg-surface text-accent-ink rounded-[999px] border px-2.5 py-0.5 font-mono text-xs lg:hidden">
              Simulasi OTP
            </span>
          </nav>
          <p className="text-ink-2 text-xs lg:hidden">
            Ringkasan penghasilan bersih terverifikasi atas persetujuan pekerja.
          </p>
        </div>
      </header>

      {/* Panel kanan putih murni: rata atas stabil mencegah pergeseran layout antarlangkah */}
      <main
        id="konten"
        tabIndex={-1}
        className="bg-surface text-ink relative z-20 flex items-start justify-center px-4 py-10 outline-none sm:px-8 lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:min-h-dvh lg:px-12 lg:pt-28"
      >
        <div className="w-full max-w-[440px]">
          <SignInFlow />
        </div>
      </main>

      {/* Panel kiri champagne terang pada desktop (>= 1024px) */}
      <SignInShowcase />
    </div>
  );
}
