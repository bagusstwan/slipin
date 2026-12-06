import { ArrowDown } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui";
import { ReportPreview } from "./report-preview";

export function HeroSection() {
  return (
    <section className="luxury-hero-glow relative overflow-x-clip">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 px-4 pt-14 pb-20 sm:px-8 sm:pt-20 sm:pb-28 lg:grid-cols-12 lg:gap-8 lg:pt-24 lg:pb-36">
        <div className="reveal-up relative z-20 space-y-7 lg:col-span-7 lg:pr-6">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="hero-hairline-draw bg-accent-dark inline-block h-px w-12"
            />
            <p className="text-accent-ink text-sm font-medium tracking-[0.03em]">
              Untuk pengemudi dan kurir multi-platform
            </p>
          </div>

          <h1 className="luxury-display-hero text-ink font-serif font-semibold lg:w-[108%]">
            <span className="block overflow-hidden pb-1">
              <span className="hero-line block">Penghasilan Anda nyata.</span>
            </span>{" "}
            <span className="block overflow-hidden pb-2">
              <span className="hero-line-delay block">
                Buktikan dengan{" "}
                <span className="luxury-text-gold font-medium italic">
                  satu laporan.
                </span>
              </span>
            </span>
          </h1>

          <p className="measure text-ink-2 text-base leading-relaxed sm:text-lg">
            Gabungkan catatan pendapatan dari semua platform, kurangi biaya
            operasional, dan bagikan laporan bersih Anda hanya dengan
            persetujuan Anda.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Button
              href="/sign-in"
              variant="primary"
              size="lg"
              className="luxury-btn-gold"
            >
              Coba Slipin
            </Button>
            <Link
              href="#how-it-works"
              className="luxury-btn-secondary duration-fast ease-standard inline-flex h-12 items-center gap-2 rounded-md border px-5 text-base font-medium transition-colors"
            >
              <span>Lihat pratinjau laporan</span>
              <ArrowDown aria-hidden="true" size={16} strokeWidth={1.5} />
            </Link>
          </div>

          <div className="pt-4">
            <div className="luxury-hairline" aria-hidden="true" />
            <p className="text-ink-3 pt-4 text-xs">
              Gratis untuk pekerja · Pratinjau dengan data Jun-Nov 2026
            </p>
          </div>
        </div>

        <div className="reveal-up-delay relative z-10 lg:col-span-5 lg:-ml-6">
          <div
            aria-hidden="true"
            className="bg-accent-light/45 pointer-events-none absolute -top-10 -right-12 h-72 w-72 rounded-[999px] blur-3xl"
          />
          <div className="lg:w-[106%] xl:w-[114%]">
            <ReportPreview />
          </div>
        </div>
      </div>
      <div className="luxury-hairline" aria-hidden="true" />
    </section>
  );
}
