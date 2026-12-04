"use client";

import { useState } from "react";
import {
  ChartFrame,
  LineChart,
  StackedBarChart,
  ZoneMeter,
  type StackedBarSeries,
} from "@/components/charts";
import { Button, Card, type DataTableColumn } from "@/components/ui";
import {
  BIAYA_BULANAN,
  PENDAPATAN_BULANAN,
  SKENARIO_SIMULASI_DEFAULT,
} from "@/data";
import {
  formatBulan,
  formatJuta,
  formatPersen,
  formatRupiah,
} from "@/lib/format";
import { hitungBersih, hitungKotor, rataRata, totalBiaya } from "@/lib/income";
import { hitungCicilan, rasioCicilan, zonaCicilan } from "@/lib/installment";

interface RingkasanBulanRow {
  bulan: string;
  gojek: number;
  grab: number;
  maxim: number;
  kotor: number;
  biaya: number;
  bersih: number;
}

const PLATFORM_SERIES: readonly StackedBarSeries[] = [
  { id: "gojek", label: "Gojek", color: "var(--chart-1)" },
  { id: "grab", label: "Grab", color: "var(--chart-2)" },
  { id: "maxim", label: "Maxim", color: "var(--chart-3)" },
];

const RINGKASAN_ROWS: readonly RingkasanBulanRow[] = PENDAPATAN_BULANAN.map(
  (pendapatan, index) => {
    const biayaObj = BIAYA_BULANAN[index];
    return {
      bulan: pendapatan.bulan,
      gojek: pendapatan.gojek,
      grab: pendapatan.grab,
      maxim: pendapatan.maxim,
      kotor: hitungKotor(pendapatan),
      biaya: totalBiaya(biayaObj),
      bersih: hitungBersih(pendapatan, biayaObj),
    };
  }
);

const STACKED_COLUMNS: readonly DataTableColumn<RingkasanBulanRow>[] = [
  {
    id: "bulan",
    header: "Bulan",
    accessor: (row) => row.bulan,
    render: (row) => formatBulan(row.bulan),
  },
  {
    id: "gojek",
    header: "Gojek",
    align: "right",
    accessor: (row) => row.gojek,
    render: (row) => formatJuta(row.gojek),
  },
  {
    id: "grab",
    header: "Grab",
    align: "right",
    accessor: (row) => row.grab,
    render: (row) => formatJuta(row.grab),
  },
  {
    id: "maxim",
    header: "Maxim",
    align: "right",
    accessor: (row) => row.maxim,
    render: (row) => formatJuta(row.maxim),
  },
  {
    id: "kotor",
    header: "Total kotor",
    align: "right",
    accessor: (row) => row.kotor,
    render: (row) => formatJuta(row.kotor),
  },
  {
    id: "bersih",
    header: "Bersih",
    align: "right",
    accessor: (row) => row.bersih,
    render: (row) => formatJuta(row.bersih),
  },
];

const LINE_COLUMNS: readonly DataTableColumn<RingkasanBulanRow>[] = [
  {
    id: "bulan",
    header: "Bulan",
    accessor: (row) => row.bulan,
    render: (row) => formatBulan(row.bulan),
  },
  {
    id: "bersih",
    header: "Pendapatan bersih",
    align: "right",
    accessor: (row) => row.bersih,
    render: (row) => formatJuta(row.bersih),
  },
];

export function ChartsGalleryClient() {
  const [narrowWidth, setNarrowWidth] = useState<"full" | "narrow">("full");
  const [statePreviewLoading, setStatePreviewLoading] = useState(true);

  const rataKotor = Math.round(rataRata(RINGKASAN_ROWS.map((r) => r.kotor)));
  const rataBersih = Math.round(rataRata(RINGKASAN_ROWS.map((r) => r.bersih)));

  let terendah = RINGKASAN_ROWS[0];
  let tertinggi = RINGKASAN_ROWS[0];
  for (const row of RINGKASAN_ROWS) {
    if (row.bersih < terendah.bersih) {
      terendah = row;
    }
    if (row.kotor > tertinggi.kotor) {
      tertinggi = row;
    }
  }

  const cicilanSimulasi = hitungCicilan(
    SKENARIO_SIMULASI_DEFAULT.pokok,
    SKENARIO_SIMULASI_DEFAULT.bungaTahunan,
    SKENARIO_SIMULASI_DEFAULT.tenorBulan
  );
  const rasioSimulasi = rasioCicilan(cicilanSimulasi, rataBersih);
  const zonaSimulasi = zonaCicilan(rasioSimulasi);

  const stackedData = RINGKASAN_ROWS.map((row) => ({
    bulan: row.bulan,
    values: {
      gojek: row.gojek,
      grab: row.grab,
      maxim: row.maxim,
    },
  }));

  const lineData = RINGKASAN_ROWS.map((row) => ({
    bulan: row.bulan,
    value: row.bersih,
  }));

  const stackedSummary = `Rata-rata kotor ${formatRupiah(rataKotor)} dan bersih ${formatRupiah(rataBersih)} per bulan; kotor tertinggi ${formatRupiah(tertinggi.kotor)} pada ${formatBulan(tertinggi.bulan)}.`;
  const lineSummary = `Pendapatan bersih rata-rata ${formatRupiah(rataBersih)} per bulan; terendah ${formatRupiah(terendah.bersih)} pada ${formatBulan(terendah.bulan)}.`;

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

      {/* Section C: ZoneMeter */}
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
            {formatRupiah(cicilanSimulasi)}/bln (
            {formatPersen(rasioSimulasi, 1)} dari rata-rata bersih, zona{" "}
            {zonaSimulasi}).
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
            <ZoneMeter
              ratio={0.55}
              ariaLabel="Rasio cicilan zona berisiko 55%"
            />
          </Card>
        </div>
      </section>

      {/* Section D: Loading & Empty states */}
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
    </div>
  );
}
