import { Upload } from "lucide-react";
import { Button, EmptyState } from "@/components/ui";
import { ActivityTable } from "./activity-table";
import { IncomeChartCard } from "./income-chart-card";
import { SidePanels } from "./side-panels";
import { StatRow } from "./stat-row";
import type { DashboardSummaryMetrics } from "./types";

export function DashboardEmptyState() {
  return (
    <div data-test="dashboard-empty">
      <EmptyState
        icon={<Upload size={32} strokeWidth={1.5} />}
        title="Belum ada ringkasan pendapatan"
        description="Belum ada data. Unggah rekap mingguan pertama Anda untuk melihat pendapatan bersih."
        action={
          <Button variant="primary" size="md" href="/app/sources">
            Unggah rekap pertama
          </Button>
        }
      />
    </div>
  );
}

export function DashboardLoadingSkeleton({
  metrics,
  jumlahDiminta,
}: {
  metrics: DashboardSummaryMetrics;
  jumlahDiminta: number;
}) {
  return (
    <div data-test="dashboard-loading" className="space-y-8">
      <StatRow metrics={metrics} loading />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <IncomeChartCard
            chartData={[]}
            bersihOverlay={[]}
            rows={[]}
            summary=""
            rentangLabel=""
            loading
          />
        </div>
        <div className="lg:col-span-4">
          <SidePanels
            konsistensi={{ label: "Stabil", penjelasan: "", nilai: 0 }}
            bulanTerisi={0}
            jumlahDiminta={jumlahDiminta}
            rentangLabel=""
            cukupUntukLaporan={false}
            loading
          />
        </div>
      </div>
      <ActivityTable items={[]} loading />
    </div>
  );
}
