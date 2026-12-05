"use client";

import { useState } from "react";
import { ChartFrame, LineChart, StackedBarChart } from "@/components/charts";
import { Button } from "@/components/ui";
import {
  buildChartGalleryData,
  LINE_COLUMNS,
  PLATFORM_SERIES,
  RINGKASAN_ROWS,
  STACKED_COLUMNS,
} from "./gallery-data";
import { ChartStatesSection, ZoneMeterSection } from "./meter-states-sections";

export function ChartsGalleryClient() {
  const [narrowWidth, setNarrowWidth] = useState<"full" | "narrow">("full");

  const {
    rataBersih,
    cicilanSimulasi,
    rasioSimulasi,
    zonaSimulasi,
    stackedData,
    lineData,
    stackedSummary,
    lineSummary,
  } = buildChartGalleryData();

  return (
    <div className="mt-10 space-y-12">
      {/* Section A: StackedBarChart with LineOverlay */}
      <section aria-labelledby="heading-stacked" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2
              id="heading-stacked"
              className="tracking-heading text-ink text-2xl font-medium"
            >
              StackedBarChart dengan garis bersih
            </h2>
            <p className="measure text-ink-2 mt-1 text-sm">
              Pendapatan kotor 6 bulan (Jun-Nov 2026) per platform beserta garis
              overlay pendapatan bersih.
            </p>
          </div>
          <Button
            variant="secondary"
            size="md"
            data-test="toggle-narrow-width"
            onClick={() =>
              setNarrowWidth((prev) => (prev === "full" ? "narrow" : "full"))
            }
          >
            {narrowWidth === "full"
              ? "Uji kolom sempit (320 px)"
              : "Kembalikan lebar penuh"}
          </Button>
        </div>

        <div
          data-test="narrow-chart-box"
          className={narrowWidth === "narrow" ? "max-w-xs" : "w-full"}
        >
          <div data-test="frame-stacked">
            <ChartFrame
              title="Pendapatan bulanan per platform"
              summary={stackedSummary}
              tableColumns={STACKED_COLUMNS}
              tableRows={RINGKASAN_ROWS}
              getRowKey={(row) => row.bulan}
              height={260}
            >
              <StackedBarChart
                data={stackedData}
                series={PLATFORM_SERIES}
                lineOverlay={RINGKASAN_ROWS.map((r) => r.bersih)}
                height={260}
                ariaLabel={`Grafik batang bertumpuk pendapatan bulanan Jun-Nov 2026. ${stackedSummary}`}
              />
            </ChartFrame>
          </div>
        </div>
      </section>

      {/* Section B: LineChart */}
      <section aria-labelledby="heading-line" className="space-y-4">
        <div>
          <h2
            id="heading-line"
            className="tracking-heading text-ink text-2xl font-medium"
          >
            LineChart pendapatan bersih
          </h2>
          <p className="measure text-ink-2 mt-1 text-sm">
            Tren pendapatan bersih per bulan dengan garis rata-rata dan penanda
            titik terendah.
          </p>
        </div>

        <div data-test="frame-line">
          <ChartFrame
            title="Tren pendapatan bersih bulanan"
            summary={lineSummary}
            tableColumns={LINE_COLUMNS}
            tableRows={RINGKASAN_ROWS}
            getRowKey={(row) => row.bulan}
            height={260}
          >
            <LineChart
              data={lineData}
              averageValue={rataBersih}
              height={260}
              ariaLabel={`Grafik garis pendapatan bersih bulanan Jun-Nov 2026. ${lineSummary}`}
            />
          </ChartFrame>
        </div>
      </section>

      <ZoneMeterSection
        cicilanSimulasi={cicilanSimulasi}
        rasioSimulasi={rasioSimulasi}
        zonaSimulasi={zonaSimulasi}
      />

      <ChartStatesSection
        rataBersih={rataBersih}
        lineData={lineData}
        lineSummary={lineSummary}
      />
    </div>
  );
}
