"use client";

import { CountUpText, HeroTiltFrame } from "@/components/motion";
import { StatusBadge } from "@/components/ui";
import { BIAYA_BULANAN, KONSISTENSI_PEKERJA, PENDAPATAN_BULANAN } from "@/data";
import { formatRentangBulan, formatRupiah } from "@/lib/format";
import { hitungBersih, rataRata, totalBiaya } from "@/lib/income";
import { IncomeTrendChart } from "./charts";

export function ReportPreview() {
  const bersihList = PENDAPATAN_BULANAN.map((p, index) =>
    hitungBersih(p, totalBiaya(BIAYA_BULANAN[index]))
  );
  const rataBersih = Math.round(rataRata(bersihList));
  const periode = formatRentangBulan(
    PENDAPATAN_BULANAN[0].bulan,
    PENDAPATAN_BULANAN[PENDAPATAN_BULANAN.length - 1].bulan
  );

  return (
    <div data-test="report-preview" className="relative pb-6 lg:pb-8">
      <p className="sr-only">
        Pratinjau laporan pendapatan {periode}: bersih rata-rata{" "}
        {formatRupiah(rataBersih)} per bulan
      </p>

      <HeroTiltFrame>
        <div className="luxury-glass overflow-hidden p-5 sm:p-7">
          <div className="border-border flex flex-wrap items-center justify-between gap-3 border-b pb-4">
            <div>
              <p className="text-ink-2 text-xs font-medium">
                Laporan pendapatan terverifikasi
              </p>
              <p className="text-ink mt-0.5 text-sm font-medium">{periode}</p>
            </div>
            <StatusBadge status="Terverifikasi" />
          </div>

          <div className="my-5 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-ink-3 text-xs font-medium">
                Pendapatan bersih rata-rata
              </p>
              <p className="mt-1 font-serif text-3xl font-semibold sm:text-4xl">
                <CountUpText
                  data-test="preview-avg-net"
                  value={rataBersih}
                  format="rupiah"
                  className="luxury-text-gold"
                />
              </p>
            </div>
            <p className="text-ink-2 font-mono text-xs">
              per bulan · Lembaga Pembiayaan A
            </p>
          </div>

          <IncomeTrendChart height={220} />
        </div>
      </HeroTiltFrame>

      {/* Kartu kedua ringkas menimpa sudut bawah pratinjau untuk kedalaman */}
      <div
        aria-hidden="true"
        className="border-border-strong bg-surface shadow-e2 mt-4 flex items-center justify-between gap-4 rounded-[20px] border px-4 py-3 lg:absolute lg:-bottom-2 lg:-left-10 lg:mt-0 lg:w-72 lg:-rotate-2"
      >
        <div className="space-y-1">
          <StatusBadge status="Terverifikasi" />
          <p className="text-ink text-xs font-medium">
            Konsistensi {KONSISTENSI_PEKERJA.label}
          </p>
        </div>
        <p className="text-accent-ink font-mono text-xl font-medium tabular-nums">
          {KONSISTENSI_PEKERJA.nilai}/100
        </p>
      </div>
    </div>
  );
}
