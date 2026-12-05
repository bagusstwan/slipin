"use client";

import { ChartFrame, StackedBarChart } from "@/components/charts";
import type { StackedBarDatum } from "@/components/charts";
import { DASHBOARD_SERIES, DASHBOARD_TABLE_COLUMNS } from "./helpers";
import type { RingkasanBulanDashboard } from "./types";

export interface IncomeChartCardProps {
  chartData: readonly StackedBarDatum[];
  bersihOverlay: readonly number[];
  rows: readonly RingkasanBulanDashboard[];
  summary: string;
  rentangLabel: string;
  loading?: boolean;
}

export function IncomeChartCard({
  chartData,
  bersihOverlay,
  rows,
  summary,
  rentangLabel,
  loading = false,
}: IncomeChartCardProps) {
  const title = rentangLabel
    ? `Pendapatan bulanan (${rentangLabel})`
    : "Pendapatan bulanan per platform";

  return (
    <div data-test="dashboard-chart-card">
      <ChartFrame
        title={title}
        summary={summary}
        tableColumns={DASHBOARD_TABLE_COLUMNS}
        tableRows={rows}
        getRowKey={(row) => row.bulan}
        tableCaption={`Rincian pendapatan kotor, biaya, dan bersih bulanan ${rentangLabel}`}
        loading={loading}
        height={280}
      >
        <StackedBarChart
          data={chartData}
          series={DASHBOARD_SERIES}
          lineOverlay={bersihOverlay}
          height={280}
          ariaLabel={`Grafik batang bertumpuk pendapatan per platform dengan garis pendapatan bersih periode ${rentangLabel}. ${summary}`}
        />
      </ChartFrame>
    </div>
  );
}
