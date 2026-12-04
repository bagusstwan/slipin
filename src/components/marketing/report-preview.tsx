"use client";

import {
  StackedBarChart,
  type StackedBarDatum,
  type StackedBarSeries,
} from "@/components/charts";
import { CountUpText, HeroTiltFrame } from "@/components/motion";
import { StatusBadge } from "@/components/ui";
import { BIAYA_BULANAN, KONSISTENSI_PEKERJA, PENDAPATAN_BULANAN } from "@/data";
import { formatRentangBulan, formatRupiah } from "@/lib/format";
import { hitungBersih, rataRata, totalBiaya } from "@/lib/income";

const PREVIEW_SERIES: readonly StackedBarSeries[] = [
  { id: "gojek", label: "Gojek", color: "var(--chart-1)" },
  { id: "grab", label: "Grab", color: "var(--chart-2)" },
  { id: "maxim", label: "Maxim", color: "var(--chart-3)" },
];

export function ReportPreview() {
  const bersihList = PENDAPATAN_BULANAN.map((p, index) =>
    hitungBersih(p, totalBiaya(BIAYA_BULANAN[index]))
  );
  const rataBersih = Math.round(rataRata(bersihList));
  const periode = formatRentangBulan(
    PENDAPATAN_BULANAN[0].bulan,
    PENDAPATAN_BULANAN[PENDAPATAN_BULANAN.length - 1].bulan
  );

  const chartData: StackedBarDatum[] = PENDAPATAN_BULANAN.map((item) => ({
    bulan: item.bulan,
    values: {
      gojek: item.gojek,
      grab: item.grab,
      maxim: item.maxim,
    },
  }));

  return (
    <div data-test="report-preview" className="relative pb-6 lg:pb-8">
      <p className="sr-only">
        Contoh laporan pendapatan {periode}: bersih rata-rata{" "}
        {formatRupiah(rataBersih)} per bulan
      </p>

      <HeroTiltFrame>
        <div
          aria-hidden="true"
          className="luxury-card overflow-hidden p-5 backdrop-blur-md sm:p-7"
        >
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
              <p className="text-accent mt-1 font-serif text-3xl font-semibold sm:text-4xl">
                <CountUpText
                  data-test="preview-avg-net"
                  value={rataBersih}
                  format="rupiah"
                />
              </p>
            </div>
            <p className="text-ink-2 font-mono text-xs">
              per bulan · Bank Contoh
            </p>
          </div>

          <div style={{ height: 220 }}>
            <StackedBarChart
              data={chartData}
              series={PREVIEW_SERIES}
              lineOverlay={bersihList}
              height={220}
              ariaLabel={`Pratinjau grafik batang pendapatan ${periode}`}
            />
          </div>
        </div>
      </HeroTiltFrame>

      {/* Kartu kedua ringkas menimpa sudut bawah pratinjau untuk kedalaman */}
      <div
        aria-hidden="true"
        className="border-border-strong bg-surface-sunk shadow-e2 mt-4 flex items-center justify-between gap-4 rounded-[20px] border px-4 py-3 backdrop-blur-md lg:absolute lg:-bottom-2 lg:-left-10 lg:mt-0 lg:w-72 lg:-rotate-2"
      >
        <div className="space-y-1">
          <StatusBadge status="Terverifikasi" />
          <p className="text-ink text-xs font-medium">
            Konsistensi {KONSISTENSI_PEKERJA.label}
          </p>
        </div>
        <p className="text-accent font-mono text-xl font-medium tabular-nums">
          {KONSISTENSI_PEKERJA.nilai}/100
        </p>
      </div>
    </div>
  );
}
