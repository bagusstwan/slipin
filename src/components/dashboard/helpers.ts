import type { StackedBarDatum, StackedBarSeries } from "@/components/charts";
import type { DataTableColumn, StatDelta } from "@/components/ui";
import type { BiayaBulan, PendapatanBulan } from "@/data/types";
import { formatBulan, formatJuta, formatRupiah } from "@/lib/format";
import {
  hitungBersih,
  hitungKotor,
  kapasitasCicilanAman,
  rataRata,
  totalBiaya,
} from "@/lib/income";
import { ambilPeriode, buatBannerPeriode, rentangPeriode } from "@/lib/period";
import type {
  DashboardSummaryMetrics,
  DemoStateMode,
  RingkasanBulanDashboard,
} from "./types";

export const DASHBOARD_SERIES: readonly StackedBarSeries[] = [
  { id: "gojek", label: "Gojek", color: "var(--chart-1)" },
  { id: "grab", label: "Grab", color: "var(--chart-2)" },
  { id: "maxim", label: "Maxim", color: "var(--chart-3)" },
];

export const DASHBOARD_TABLE_COLUMNS: readonly DataTableColumn<RingkasanBulanDashboard>[] =
  [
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
      id: "biaya",
      header: "Biaya",
      align: "right",
      accessor: (row) => row.biaya,
      render: (row) => formatJuta(row.biaya),
    },
    {
      id: "bersih",
      header: "Bersih",
      align: "right",
      accessor: (row) => row.bersih,
      render: (row) => formatJuta(row.bersih),
    },
  ];

function gabungkanBulan(
  pendapatan: readonly PendapatanBulan[],
  biaya: readonly BiayaBulan[]
): RingkasanBulanDashboard[] {
  const biayaByBulan = new Map(biaya.map((item) => [item.bulan, item]));
  return pendapatan.map((p) => {
    const b = biayaByBulan.get(p.bulan);
    const jumlahBiaya = b ? totalBiaya(b) : 0;
    return {
      bulan: p.bulan,
      gojek: p.gojek,
      grab: p.grab,
      maxim: p.maxim,
      kotor: hitungKotor(p),
      biaya: jumlahBiaya,
      bersih: hitungBersih(p, jumlahBiaya),
    };
  });
}

function hitungDeltaBulan(
  selisih: number,
  bulanTerakhir: string,
  bulanPembanding: string,
  naikBermaknaPositif: boolean
): StatDelta {
  const namaTerakhir = formatBulan(bulanTerakhir).split(" ")[0];
  const namaPembanding = formatBulan(bulanPembanding).split(" ")[0];
  if (selisih === 0) {
    return {
      text: `${namaTerakhir} sama seperti ${namaPembanding}`,
      direction: "flat",
    };
  }
  const kata = selisih > 0 ? "naik" : "turun";
  const direction = naikBermaknaPositif
    ? selisih > 0
      ? "up"
      : "down"
    : selisih > 0
      ? "down"
      : "up";
  return {
    text: `${namaTerakhir} ${kata} ${formatRupiah(Math.abs(selisih))} dari ${namaPembanding}`,
    direction,
  };
}

export function siapkanDataDashboard(params: {
  pendapatan: readonly PendapatanBulan[];
  biaya: readonly BiayaBulan[];
  jumlahBulan: number;
  mode: DemoStateMode;
}): {
  rows: RingkasanBulanDashboard[];
  chartData: StackedBarDatum[];
  bersihOverlay: number[];
  metrics: DashboardSummaryMetrics;
  chartSummary: string;
} {
  const { pendapatan, biaya, jumlahBulan, mode } = params;

  if (mode === "empty") {
    return {
      rows: [],
      chartData: [],
      bersihOverlay: [],
      chartSummary: "Belum ada data pendapatan untuk ditampilkan.",
      metrics: {
        kotorFormatted: formatRupiah(0),
        kotorExact: formatRupiah(0),
        biayaFormatted: formatRupiah(0),
        biayaExact: formatRupiah(0),
        bersihFormatted: formatRupiah(0),
        kapasitasFormatted: formatRupiah(0),
        rentangLabel: "",
        bannerMessage: null,
        bulanTerisi: 0,
        cukupUntukLaporan: false,
      },
    };
  }

  const semuaGabung = gabungkanBulan(pendapatan, biaya);
  const sliced =
    mode === "partial"
      ? ambilPeriode(semuaGabung, 2)
      : ambilPeriode(semuaGabung, jumlahBulan);

  const kotorAvg = rataRata(sliced.map((r) => r.kotor));
  const biayaAvg = rataRata(sliced.map((r) => r.biaya));
  const bersihAvg = rataRata(sliced.map((r) => r.bersih));
  const kapasitas = kapasitasCicilanAman(bersihAvg);

  const prev = sliced.length >= 2 ? sliced[sliced.length - 2] : null;
  const last = sliced.length >= 1 ? sliced[sliced.length - 1] : null;

  const rentang = rentangPeriode(sliced);
  const bannerMessage =
    mode === "partial"
      ? buatBannerPeriode(sliced, 3)
      : buatBannerPeriode(sliced, jumlahBulan);

  const chartData: StackedBarDatum[] = sliced.map((r) => ({
    bulan: r.bulan,
    values: { gojek: r.gojek, grab: r.grab, maxim: r.maxim },
  }));

  const tertinggi = sliced.reduce(
    (best, cur) => (cur.kotor > best.kotor ? cur : best),
    sliced[0]
  );

  return {
    rows: sliced,
    chartData,
    bersihOverlay: sliced.map((r) => r.bersih),
    chartSummary: `Rata-rata kotor ${formatRupiah(kotorAvg)} dan bersih ${formatRupiah(bersihAvg)} per bulan (${rentang}); kotor tertinggi ${formatRupiah(tertinggi.kotor)} pada ${formatBulan(tertinggi.bulan)}.`,
    metrics: {
      kotorFormatted: formatJuta(kotorAvg),
      kotorExact: formatRupiah(kotorAvg),
      kotorDelta:
        prev && last
          ? hitungDeltaBulan(
              last.kotor - prev.kotor,
              last.bulan,
              prev.bulan,
              true
            )
          : undefined,
      biayaFormatted: formatJuta(biayaAvg),
      biayaExact: formatRupiah(biayaAvg),
      biayaDelta:
        prev && last
          ? hitungDeltaBulan(
              last.biaya - prev.biaya,
              last.bulan,
              prev.bulan,
              false
            )
          : undefined,
      bersihFormatted: formatRupiah(bersihAvg),
      bersihDelta:
        prev && last
          ? hitungDeltaBulan(
              last.bersih - prev.bersih,
              last.bulan,
              prev.bulan,
              true
            )
          : undefined,
      kapasitasFormatted: formatRupiah(kapasitas),
      rentangLabel: rentang,
      bannerMessage,
      bulanTerisi: sliced.length,
      cukupUntukLaporan: sliced.length >= 3,
    },
  };
}
