import type { Metadata } from "next";
import Link from "next/link";
import { SignInFlow } from "@/components/auth";
import { SlipinMark } from "@/components/marketing";
import { SkipLink } from "@/components/shell";
import { Card, StatusBadge } from "@/components/ui";
import {
  BIAYA_BULANAN,
  DAFTAR_PEMOHON,
  KONSISTENSI_PEKERJA,
  PENDAPATAN_BULANAN,
} from "@/data";
import { formatRentangBulan, formatRupiah } from "@/lib/format";
import { hitungBersih, rataRata, totalBiaya } from "@/lib/income";

export const metadata: Metadata = {
  title: "Masuk — Slipin",
  description:
    "Masuk ke prototype Slipin sebagai pekerja gig atau petugas pembiayaan menggunakan verifikasi OTP simulasi.",
};

export default function MasukPage() {
  const bersihList = PENDAPATAN_BULANAN.map((p, index) =>
    hitungBersih(p, totalBiaya(BIAYA_BULANAN[index]))
  );
  const rataBersih = Math.round(rataRata(bersihList));
  const periode = formatRentangBulan(
    PENDAPATAN_BULANAN[0].bulan,
    PENDAPATAN_BULANAN[PENDAPATAN_BULANAN.length - 1].bulan
  );
  const contohPemohon = DAFTAR_PEMOHON[0];

  return (
    <div className="from-bg via-bg to-surface-sunk relative flex min-h-dvh flex-col overflow-x-clip bg-gradient-to-b">
      <SkipLink />

      <svg
        aria-hidden="true"
        viewBox="0 0 1200 640"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        className="text-border-strong/40 pointer-events-none absolute inset-0 h-full w-full"
      >
        <circle
          cx="980"
          cy="220"
          r="240"
          stroke="currentColor"
          strokeWidth="1"
        />
        <circle
          cx="980"
          cy="220"
          r="150"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="6 6"
        />
      </svg>

      <header className="border-border bg-surface relative z-10 border-b">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-4 sm:px-8">
          <Link
            href="/"
            className="tracking-heading text-ink inline-flex min-h-11 items-center gap-2.5 rounded-sm font-serif text-xl font-semibold"
          >
            <SlipinMark />
            <span>Slipin</span>
          </Link>
          <span className="text-ink-3 font-mono text-xs">
            Prototype simulasi OTP
          </span>
        </div>
      </header>

      <main
        id="konten"
        tabIndex={-1}
        className="relative z-10 mx-auto w-full max-w-[1200px] flex-1 px-4 py-10 outline-none sm:px-8 lg:py-16"
      >
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <SignInFlow />
          </div>

          <aside className="space-y-5 lg:col-span-5">
            {/* Pratinjau kartu laporan nyata untuk menghidupkan panel samping */}
            <div className="border-border-strong bg-surface shadow-e2 overflow-hidden rounded-lg border">
              <div className="border-border bg-surface-sunk flex items-center justify-between border-b px-4 py-2.5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="bg-border-strong h-2 w-2 rounded-lg" />
                  <span className="bg-border-strong h-2 w-2 rounded-lg" />
                  <span className="bg-border-strong h-2 w-2 rounded-lg" />
                </div>
                <span className="text-ink-3 font-mono text-xs">
                  {contohPemohon.namaSamar} · {contohPemohon.kota}
                </span>
              </div>

              <div className="space-y-4 p-5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h2 className="tracking-heading text-ink text-base font-medium">
                      Contoh laporan yang dibuka
                    </h2>
                    <p className="text-ink-3 text-xs">{periode}</p>
                  </div>
                  <StatusBadge status={contohPemohon.status} />
                </div>

                <div className="bg-primary-soft/65 border-border rounded-md border p-4">
                  <p className="text-ink-2 text-xs font-medium">
                    Pendapatan bersih rata-rata
                  </p>
                  <p className="text-ink mt-1 font-mono text-2xl font-medium tabular-nums sm:text-3xl">
                    {formatRupiah(rataBersih)}
                  </p>
                  <p className="text-primary mt-1 font-mono text-xs">
                    Konsistensi {KONSISTENSI_PEKERJA.label} (
                    {KONSISTENSI_PEKERJA.nilai}/100)
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-2 text-xs">
                  {contohPemohon.sumberData.map((platform) => (
                    <div
                      key={platform}
                      className="bg-bg border-border text-ink-2 rounded-sm border px-2.5 py-1.5 text-center capitalize"
                    >
                      {platform}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <Card as="h2" title="Akses peran prototype" className="bg-surface">
              <div className="text-ink-2 space-y-3 text-sm">
                <ul className="space-y-2.5">
                  <li className="border-border bg-bg flex items-start justify-between gap-3 rounded-sm border px-3 py-2">
                    <span>
                      <span className="text-ink font-medium">Pekerja</span> —
                      kelola rekap, biaya, simulasi & privasi
                    </span>
                    <span className="text-primary shrink-0 font-mono text-xs">
                      /app
                    </span>
                  </li>
                  <li className="border-border bg-bg flex items-start justify-between gap-3 rounded-sm border px-3 py-2">
                    <span>
                      <span className="text-ink font-medium">
                        Petugas pembiayaan
                      </span>{" "}
                      — tinjau berkas pemohon contoh
                    </span>
                    <span className="text-accent-ink shrink-0 font-mono text-xs">
                      /pembiayaan
                    </span>
                  </li>
                </ul>
                <p className="border-border text-ink-3 border-t pt-3 text-xs">
                  Catatan prototype: proses ini disimulasikan di peramban, tidak
                  mengirim SMS sungguhan, dan tidak menyimpan sesi akun.
                </p>
              </div>
            </Card>
          </aside>
        </div>
      </main>
    </div>
  );
}
