import { Stat } from "@/components/ui";
import type { DashboardSummaryMetrics } from "./types";

export interface StatRowProps {
  metrics: DashboardSummaryMetrics;
  loading?: boolean;
}

export function StatRow({ metrics, loading = false }: StatRowProps) {
  return (
    <section aria-labelledby="heading-stat-ringkasan" className="space-y-4">
      <h3 id="heading-stat-ringkasan" className="sr-only">
        Angka utama pendapatan bulanan
      </h3>

      <div className="relative">
        <div
          aria-hidden="true"
          className="luxury-hairline pointer-events-none absolute inset-x-6 top-0 z-10"
        />
        <Stat
          data-test="stat-bersih"
          emphasis="primary"
          loading={loading}
          label="Pendapatan bersih rata-rata"
          value={metrics.bersihFormatted}
          delta={metrics.bersihDelta}
          helper="Setelah dikurangi biaya operasional bulanan"
          className="border-accent-dark/45 bg-champagne-tint/45"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Stat
          data-test="stat-kotor"
          loading={loading}
          label="Pendapatan kotor rata-rata"
          value={metrics.kotorFormatted}
          delta={metrics.kotorDelta}
          helper={`Nilai tepat ${metrics.kotorExact} (${metrics.bulanTerisi} bulan)`}
        />

        <Stat
          data-test="stat-biaya"
          loading={loading}
          label="Biaya operasional rata-rata"
          value={metrics.biayaFormatted}
          delta={metrics.biayaDelta}
          helper={`Nilai tepat ${metrics.biayaExact} per bulan`}
        />

        <Stat
          data-test="stat-kapasitas"
          loading={loading}
          label="Kapasitas cicilan aman"
          value={metrics.kapasitasFormatted}
          helper="Batas 30% dari pendapatan bersih rata-rata"
        />
      </div>
    </section>
  );
}
