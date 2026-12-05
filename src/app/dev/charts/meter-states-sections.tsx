"use client";

import { useState } from "react";
import { ChartFrame, LineChart, ZoneMeter } from "@/components/charts";
import type { LineChartDatum } from "@/components/charts";
import { Button, Card } from "@/components/ui";
import { SKENARIO_SIMULASI_DEFAULT } from "@/data";
import { formatPersen, formatRupiah } from "@/lib/format";
import { LINE_COLUMNS, RINGKASAN_ROWS } from "./gallery-data";

export function ZoneMeterSection({
  cicilanSimulasi,
  rasioSimulasi,
  zonaSimulasi,
}: {
  cicilanSimulasi: number;
  rasioSimulasi: number;
  zonaSimulasi: string;
}) {
  return (
    <section aria-labelledby="heading-meter" className="space-y-4">
      <div>
        <h2
          id="heading-meter"
          className="tracking-heading text-ink text-2xl font-medium"
        >
          ZoneMeter rasio cicilan
        </h2>
        <p className="measure text-ink-2 mt-1 text-sm">
          Simulasi {SKENARIO_SIMULASI_DEFAULT.jenisPembiayaan}{" "}
          {formatRupiah(SKENARIO_SIMULASI_DEFAULT.pokok)} selama{" "}
          {SKENARIO_SIMULASI_DEFAULT.tenorBulan} bulan menghasilkan cicilan{" "}
          {formatRupiah(cicilanSimulasi)}/bln ({formatPersen(rasioSimulasi, 1)}{" "}
          dari rata-rata bersih, zona {zonaSimulasi}).
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <Card title="Skenario simulasi default" data-test="meter-simulasi">
          <ZoneMeter
            ratio={rasioSimulasi}
            ariaLabel="Rasio cicilan skenario simulasi default"
          />
        </Card>

        <Card title="Zona Aman (0,28)" data-test="meter-aman">
          <ZoneMeter ratio={0.28} ariaLabel="Rasio cicilan zona aman 28%" />
        </Card>

        <Card title="Batas atas Waspada (0,40)" data-test="meter-waspada">
          <ZoneMeter
            ratio={0.4}
            ariaLabel="Rasio cicilan batas atas zona waspada 40%"
          />
        </Card>

        <Card title="Zona Berisiko (0,55)" data-test="meter-berisiko">
          <ZoneMeter ratio={0.55} ariaLabel="Rasio cicilan zona berisiko 55%" />
        </Card>
      </div>
    </section>
  );
}

export function ChartStatesSection({
  rataBersih,
  lineData,
  lineSummary,
}: {
  rataBersih: number;
  lineData: readonly LineChartDatum[];
  lineSummary: string;
}) {
  const [statePreviewLoading, setStatePreviewLoading] = useState(true);

  return (
    <section aria-labelledby="heading-states" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2
            id="heading-states"
            className="tracking-heading text-ink text-2xl font-medium"
          >
            Keadaan memuat dan kosong
          </h2>
          <p className="measure text-ink-2 mt-1 text-sm">
            Wadah mempertahankan tinggi saat memuat agar tata letak tidak
            melompat, dan tidak merender grafik ketika data kosong.
          </p>
        </div>
        <Button
          variant="secondary"
          size="md"
          data-test="toggle-loading-state"
          onClick={() => setStatePreviewLoading((prev) => !prev)}
        >
          {statePreviewLoading ? "Tampilkan data" : "Tampilkan memuat"}
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div data-test="frame-loading">
          <ChartFrame
            title="Contoh keadaan memuat"
            summary={`Rata-rata bersih ${formatRupiah(rataBersih)} per bulan.`}
            tableColumns={LINE_COLUMNS}
            tableRows={RINGKASAN_ROWS}
            getRowKey={(row) => row.bulan}
            loading={statePreviewLoading}
            height={260}
          >
            <LineChart
              data={lineData}
              averageValue={rataBersih}
              height={260}
              ariaLabel={`Pratinjau grafik setelah selesai memuat. ${lineSummary}`}
            />
          </ChartFrame>
        </div>

        <div data-test="frame-empty">
          <ChartFrame
            title="Contoh keadaan kosong"
            summary="Ringkasan tidak ditampilkan ketika data belum tersedia."
            tableColumns={LINE_COLUMNS}
            tableRows={[]}
            height={260}
            emptyAction={
              <Button variant="primary" size="md">
                Unggah rekap pertama
              </Button>
            }
          >
            <LineChart
              data={[]}
              height={260}
              ariaLabel="Grafik kosong tanpa data"
            />
          </ChartFrame>
        </div>
      </div>
    </section>
  );
}
