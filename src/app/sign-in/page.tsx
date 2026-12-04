import type { Metadata } from "next";
import Link from "next/link";
import { SignInFlow, SignInShowcase } from "@/components/auth";
import { SlipinMark } from "@/components/marketing";
import { SkipLink } from "@/components/shell";

export const metadata: Metadata = {
  title: "Masuk — Slipin",
  description:
    "Masuk ke prototype Slipin sebagai pekerja gig atau petugas pembiayaan menggunakan verifikasi OTP simulasi.",
};

export default function SignInPage() {
  return (
    <div className="bg-bg grid min-h-dvh grid-cols-1 lg:grid-cols-12 lg:grid-rows-[auto_1fr]">
      <SkipLink />

      {/* Pita header gelap: ringkas di mobile, menyatu di puncak panel kiri navy desktop */}
      <header className="bg-primary border-accent/35 border-b px-4 py-4 text-white sm:px-8 lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:border-b-0 lg:px-10 lg:pt-10 lg:pb-0">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="tracking-heading inline-flex min-h-11 items-center gap-2.5 rounded-sm font-serif text-xl font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <SlipinMark inverted />
              <span>Slipin</span>
            </Link>
            <span className="text-accent-soft font-mono text-xs lg:hidden">
              Simulasi OTP
            </span>
          </div>
          <p className="text-accent-soft text-xs lg:hidden">
            Ringkasan penghasilan bersih terverifikasi atas persetujuan pekerja.
          </p>
        </div>
      </header>

      {/* Panel kanan latar ivory: formulir rata tengah maksimal 420px */}
      <main
        id="konten"
        tabIndex={-1}
        className="bg-bg flex items-center justify-center px-4 py-10 outline-none sm:px-8 lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:min-h-dvh lg:px-12"
      >
        <div className="w-full max-w-[420px]">
          <SignInFlow />
        </div>
      </main>

      {/* Panel kiri gelap navy pada desktop (>= 1024px) */}
      <SignInShowcase />
    </div>
  );
}
