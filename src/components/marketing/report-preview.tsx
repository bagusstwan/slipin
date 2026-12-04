"use client";

import {
  StackedBarChart,
  type StackedBarDatum,
  type StackedBarSeries,
} from "@/components/charts";
import { Card, StatusBadge } from "@/components/ui";
import { BIAYA_BULANAN, PENDAPATAN_BULANAN } from "@/data";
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
    <div data-test="report-preview" className="relative py-2 lg:px-2">
      <p className="sr-only">
        Contoh laporan pendapatan {periode}: bersih rata-rata{" "}
        {formatRupiah(rataBersih)} per bulan
      </p>

      {/* Lapisan kertas belakang untuk kedalaman visual */}
      <div
        aria-hidden="true"
        className="border-border bg-surface-sunk pointer-events-none absolute inset-x-3 top-4 bottom-0 hidden rounded-lg border lg:block lg:-rotate-2"
      />

      {/* Bingkai perangkat bergaya jendela dokumen dengan rotasi ringan */}
      <div
        aria-hidden="true"
        className="duration-slow ease-standard relative transition-transform motion-reduce:transform-none motion-reduce:transition-none lg:rotate-[1.25deg] lg:hover:rotate-0"
      >
        <div className="border-border-strong bg-surface shadow-e2 overflow-hidden rounded-lg border">
          <div className="border-border bg-surface-sunk flex items-center justify-between border-b px-4 py-2.5">
            <div className="flex items-center gap-1.5">
              <span className="bg-border-strong h-2.5 w-2.5 rounded-lg" />
              <span className="bg-border-strong h-2.5 w-2.5 rounded-lg" />
              <span className="bg-border-strong h-2.5 w-2.5 rounded-lg" />
            </div>
            <span className="text-ink-3 font-mono text-xs">
              Pratinjau laporan · Bank Contoh
            </span>
          </div>

          <Card className="space-y-5 rounded-none border-0 shadow-none">
            <div className="border-border flex flex-wrap items-start justify-between gap-3 border-b pb-4">
              <div>
                <p className="text-ink-2 text-xs font-medium">
                  Laporan pendapatan terverifikasi
                </p>
                <p className="text-ink mt-0.5 text-sm font-medium">{periode}</p>
              </div>
              <StatusBadge status="Terverifikasi" />
            </div>

            <div className="bg-primary-soft/60 border-border flex flex-wrap items-end justify-between gap-4 rounded-md border p-4">
              <div>
                <p className="text-ink-2 text-xs font-medium">
                  Pendapatan bersih rata-rata
                </p>
                <p
                  data-test="preview-avg-net"
                  className="text-ink mt-1 font-mono text-3xl font-medium tabular-nums sm:text-4xl"
                >
                  {formatRupiah(rataBersih)}
                </p>
              </div>
              <p className="text-primary font-mono text-xs font-medium">
                per bulan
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
          </Card>
        </div>
      </div>
    </div>
  );
}
