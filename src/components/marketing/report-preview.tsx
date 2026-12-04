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
    <div data-test="report-preview" className="relative">
      <p className="sr-only">
        Contoh laporan pendapatan {periode}: bersih rata-rata{" "}
        {formatRupiah(rataBersih)} per bulan
      </p>

      <div aria-hidden="true" className="lg:w-[104%]">
        <Card className="shadow-e2 space-y-5">
          <div className="border-border flex flex-wrap items-start justify-between gap-3 border-b pb-4">
            <div>
              <p className="text-ink-2 text-xs font-medium">
                Laporan pendapatan terverifikasi
              </p>
              <p className="text-ink mt-0.5 text-sm font-medium">{periode}</p>
            </div>
            <StatusBadge status="Terverifikasi" />
          </div>

          <div>
            <p className="text-ink-2 text-sm font-medium">
              Pendapatan bersih rata-rata
            </p>
            <p
              data-test="preview-avg-net"
              className="text-ink mt-1 font-mono text-3xl font-medium tabular-nums sm:text-4xl"
            >
              {formatRupiah(rataBersih)}
            </p>
            <p className="text-ink-3 mt-1 text-xs">per bulan · Bank Contoh</p>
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
  );
}
