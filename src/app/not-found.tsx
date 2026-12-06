import { ArrowLeft, FileQuestion } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { SkipLink } from "@/components/shell/skip-link";
import { Button, EmptyState } from "@/components/ui";

export const metadata: Metadata = {
  title: "Halaman Tidak Ditemukan",
  robots: {
    index: false,
    follow: false,
  },
  alternates: null,
};

export default function GlobalNotFoundPage() {
  return (
    <div className="bg-bg text-ink flex min-h-dvh flex-col">
      <SkipLink />

      <header className="border-border bg-surface sticky top-0 z-30 border-b">
        <div className="mx-auto flex min-h-16 max-w-[1360px] flex-wrap items-center justify-between gap-3 px-4 py-2 sm:px-8">
          <Link
            href="/"
            className="tracking-heading text-ink inline-flex min-h-11 items-center rounded-sm font-serif text-xl font-medium"
          >
            Slipin
          </Link>
          <nav
            aria-label="Navigasi halaman tidak ditemukan"
            className="flex flex-wrap items-center gap-2"
          >
            <Link
              href="/lender"
              className="text-ink-2 duration-fast ease-standard hover:bg-surface-sunk hover:text-ink inline-flex min-h-11 items-center rounded-md px-3 text-sm font-medium transition-colors"
            >
              Daftar pemohon
            </Link>
            <Link
              href="/"
              className="text-ink-2 duration-fast ease-standard hover:bg-surface-sunk hover:text-ink inline-flex min-h-11 items-center rounded-md px-3 text-sm font-medium transition-colors"
            >
              Beranda
            </Link>
          </nav>
        </div>
      </header>

      <main
        id="konten"
        tabIndex={-1}
        className="mx-auto w-full max-w-[1360px] flex-1 px-4 py-6 outline-none sm:px-8 lg:py-8"
      >
        <div className="space-y-6">
          <h1
            data-test="lender-detail-heading"
            className="tracking-heading text-ink font-serif text-2xl font-medium sm:text-3xl"
          >
            Pemohon tidak ditemukan
          </h1>

          <EmptyState
            headingAs="h2"
            icon={<FileQuestion size={32} strokeWidth={1.5} />}
            title="Data pemohon tidak tersedia"
            description="Tautan atau ID pemohon tidak terdaftar dalam daftar persetujuan lembaga ini."
            data-test="lender-detail-not-found"
            action={
              <Button
                href="/lender"
                variant="primary"
                size="md"
                leadingIcon={<ArrowLeft size={16} strokeWidth={1.5} />}
                data-test="btn-back-to-lender-list"
              >
                Kembali ke daftar pemohon
              </Button>
            }
          />
        </div>
      </main>
    </div>
  );
}
