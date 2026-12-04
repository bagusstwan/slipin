import type { Metadata } from "next";
import Link from "next/link";
import { ProofBar, ReportPreview } from "@/components/marketing";
import { Button } from "@/components/ui";

export const metadata: Metadata = {
  title: "Slipin — Laporan pendapatan bersih terverifikasi untuk pekerja gig",
  description:
    "Gabungkan rekap pendapatan dari semua platform, hitung pendapatan bersih setelah biaya operasional, dan bagikan laporan hanya dengan persetujuan Anda.",
};

export default function LandingPage() {
  return (
    <div>
      {/* Blok 1-2: Hero */}
      <section className="overflow-x-clip">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-10 px-4 py-12 sm:px-8 lg:grid-cols-12 lg:py-16">
          <div className="space-y-6 lg:col-span-6">
            <h1 className="tracking-heading text-ink font-serif text-4xl font-medium sm:text-5xl">
              Penghasilan Anda nyata. Buktikan dengan satu laporan.
            </h1>
            <p className="measure text-ink-2 text-base">
              Gabungkan catatan pendapatan dari semua platform, kurangi biaya
              operasional, dan bagikan laporan bersih Anda hanya dengan
              persetujuan Anda.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button href="/masuk" variant="primary" size="lg">
                Coba prototype
              </Button>
              <Link
                href="#cara-kerja"
                className="text-primary hover:text-primary-hover inline-flex min-h-11 items-center text-sm font-medium underline underline-offset-4"
              >
                Lihat contoh laporan
              </Link>
            </div>
          </div>

          <div className="overflow-hidden lg:col-span-6 lg:-mr-8">
            <ReportPreview />
          </div>
        </div>
      </section>

      {/* Blok 3: Bilah bukti angka */}
      <ProofBar />
    </div>
  );
}
