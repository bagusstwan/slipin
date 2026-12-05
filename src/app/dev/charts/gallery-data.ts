import type { StackedBarSeries } from "@/components/charts";
import type { DataTableColumn } from "@/components/ui";
import {
  BIAYA_BULANAN,
  PENDAPATAN_BULANAN,
  SKENARIO_SIMULASI_DEFAULT,
} from "@/data";
import { formatBulan, formatJuta, formatRupiah } from "@/lib/format";
import { hitungBersih, hitungKotor, rataRata, totalBiaya } from "@/lib/income";
import { hitungCicilan, rasioCicilan, zonaCicilan } from "@/lib/installment";

export interface RingkasanBulanRow {
  bulan: string;
  gojek: number;
  grab: number;
  maxim: number;
  kotor: number;
  biaya: number;
  bersih: number;
}

export const PLATFORM_SERIES: readonly StackedBarSeries[] = [
  { id: "gojek", label: "Gojek", color: "var(--chart-1)" },
  { id: "grab", label: "Grab", color: "var(--chart-2)" },
  { id: "maxim", label: "Maxim", color: "var(--chart-3)" },
];

export const RINGKASAN_ROWS: readonly RingkasanBulanRow[] =
  PENDAPATAN_BULANAN.map((pendapatan, index) => {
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
  });

export const STACKED_COLUMNS: readonly DataTableColumn<RingkasanBulanRow>[] = [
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

export const LINE_COLUMNS: readonly DataTableColumn<RingkasanBulanRow>[] = [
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

export function buildChartGalleryData() {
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

  return {
    rataBersih,
    cicilanSimulasi,
    rasioSimulasi,
    zonaSimulasi,
    stackedData,
    lineData,
    stackedSummary,
    lineSummary,
  };
}
