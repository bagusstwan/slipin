"use client";

import { ActivityTable } from "./activity-table";
import { DashboardHeader } from "./dashboard-header";
import {
  DashboardEmptyState,
  DashboardLoadingSkeleton,
} from "./dashboard-states";
import { siapkanDataDashboard } from "./helpers";
import { IncomeChartCard } from "./income-chart-card";
import { SidePanels } from "./side-panels";
import { StatRow } from "./stat-row";
import type { DashboardClientProps } from "./types";
import { useDashboardState } from "./use-dashboard-state";

export function DashboardClient({
  pendapatan,
  biaya,
  konsistensi,
  aktivitas,
}: DashboardClientProps) {
  const { periode, mode, isLoading, handleSelectPeriode, handleSelectMode } =
    useDashboardState();

  const effectiveMode = isLoading ? "loading" : mode;
  const computed = siapkanDataDashboard({
    pendapatan,
    biaya,
    jumlahBulan: periode,
    mode: effectiveMode,
  });

  const showEmpty = !isLoading && mode === "empty";

  return (
    <div className="space-y-8">
      <DashboardHeader
        rentangLabel={computed.metrics.rentangLabel}
        periode={periode}
        mode={mode}
        isLoading={isLoading}
        bannerMessage={computed.metrics.bannerMessage}
        onSelectPeriode={handleSelectPeriode}
        onSelectMode={handleSelectMode}
      />

      {isLoading ? (
        <DashboardLoadingSkeleton
          metrics={computed.metrics}
          jumlahDiminta={periode}
        />
      ) : showEmpty ? (
        <DashboardEmptyState />
      ) : (
        <div className="space-y-8">
          <StatRow metrics={computed.metrics} />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <IncomeChartCard
                chartData={computed.chartData}
                bersihOverlay={computed.bersihOverlay}
                rows={computed.rows}
                summary={computed.chartSummary}
                rentangLabel={computed.metrics.rentangLabel}
              />
            </div>

            <div className="lg:col-span-4">
              <SidePanels
                konsistensi={konsistensi}
                bulanTerisi={computed.metrics.bulanTerisi}
                jumlahDiminta={periode}
                rentangLabel={computed.metrics.rentangLabel}
                cukupUntukLaporan={computed.metrics.cukupUntukLaporan}
              />
            </div>
          </div>

          <ActivityTable items={aktivitas} />
        </div>
      )}
    </div>
  );
}
