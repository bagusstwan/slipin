"use client";

import { ChartFrame, LineChart } from "@/components/charts";
import { Stat, type DataTableColumn } from "@/components/ui";
import { formatBulan, formatPersen, formatRupiah } from "@/lib/format";
import type { DetailPemohonView } from "@/lib/lender-detail";

export interface SummaryAndChartProps {
  detail: Extract<DetailPemohonView, { statusAkses: "aktif" }>;
}

const CHART_COLUMNS: DataTableColumn<{ bulan: string; value: number }>[] = [
  {
    id: "bulan",
    header: "Bulan",
    accessor: (row) => formatBulan(row.bulan),
  },
  {
    id: "bersih",
    header: "Pendapatan bersih",
    align: "right",
    render: (row) => (
      <span className="font-mono font-medium tabular-nums">
        {formatRupiah(row.value)}
      </span>
    ),
  },
];

export function SummaryAndChart({ detail }: SummaryAndChartProps) {
  const kotorBiayaHelper =
    detail.rataKotor !== null && detail.rataBiaya !== null
      ? `Kotor rata-rata ${formatRupiah(detail.rataKotor)} · biaya ${formatRupiah(detail.rataBiaya)}`
      : detail.konsistensi.penjelasan;

  return (
    <section aria-labelledby="lender-summary-heading" className="space-y-6">
      <h2 id="lender-summary-heading" className="sr-only">
        Ringkasan pendapatan dan tren 6 bulan
      </h2>

      <div className="space-y-4">
        <Stat
          label="Pendapatan bersih rata-rata"
          value={formatRupiah(detail.bersihRataRata)}
          helper={kotorBiayaHelper}
          emphasis="primary"
          data-test="detail-avg-net"
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Stat
            label="Kapasitas cicilan aman (30%)"
            value={formatRupiah(detail.kapasitasAman)}
            helper="Batas cicilan bulanan yang direkomendasikan"
            data-test="detail-safe-capacity"
          />
          <Stat
            label="Konsistensi pendapatan"
            value={detail.konsistensi.label}
            helper="Evaluasi kestabilan dari unggahan 6 bulan"
            data-test="detail-consistency"
          />
          <Stat
            label={`Simulasi contoh (${detail.simulasi.jenisPembiayaan})`}
            value={formatRupiah(detail.simulasi.cicilanBulanan)}
            helper={`Rasio ${formatPersen(detail.simulasi.rasio, 1)} · zona ${detail.simulasi.labelZona}`}
            className="sm:col-span-2 lg:col-span-1"
            data-test="detail-simulation"
          />
        </div>
      </div>

      <ChartFrame
        title={`Tren pendapatan bersih (${detail.labelPeriode})`}
        summary={`Rata-rata pendapatan bersih ${formatRupiah(detail.bersihRataRata)} per bulan.`}
        tableColumns={CHART_COLUMNS}
        tableRows={detail.lineChartData}
        getRowKey={(row) => row.bulan}
        tableCaption="Pendapatan bersih bulanan pemohon"
        height={240}
      >
        <LineChart
          data={detail.lineChartData}
          averageValue={detail.bersihRataRata}
          height={240}
          ariaLabel={`Grafik pendapatan bersih bulanan ${detail.pemohon.namaSamar} periode ${detail.labelPeriode}`}
        />
      </ChartFrame>
    </section>
  );
}
