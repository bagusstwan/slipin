import { CORE_SWATCH_GROUPS, type SwatchGroup } from "./palette-data";

const EXTRA_SWATCH_GROUPS: SwatchGroup[] = [
  {
    title: "Semantik",
    description: "Status terverifikasi, peringatan, bahaya, dan informasi.",
    items: [
      {
        token: "--success",
        hex: "#2F6A52",
        bgClass: "bg-success",
        textClass: "text-white",
        sample: "Status terverifikasi",
      },
      {
        token: "--success-soft",
        hex: "#E8F1EC",
        bgClass: "bg-success-soft",
        textClass: "text-success",
        sample: "Lencana terverifikasi",
        borderClass: "border border-border",
      },
      {
        token: "--warning",
        hex: "#C9A45E",
        bgClass: "bg-warning",
        textClass: "text-ink",
        sample: "Ikon dan garis waspada saja",
      },
      {
        token: "--warning-soft",
        hex: "#F6F1E7",
        bgClass: "bg-warning-soft",
        textClass: "text-warning-ink",
        sample: "Lencana perlu tinjauan",
        borderClass: "border border-border",
      },
      {
        token: "--warning-ink",
        hex: "#7A5C22",
        bgClass: "bg-warning-ink",
        textClass: "text-white",
        sample: "Teks peringatan kontras AA",
      },
      {
        token: "--danger",
        hex: "#9E3F3F",
        bgClass: "bg-danger",
        textClass: "text-white",
        sample: "Kesalahan dan pencabutan",
      },
      {
        token: "--danger-soft",
        hex: "#F7EBEB",
        bgClass: "bg-danger-soft",
        textClass: "text-danger",
        sample: "Lencana dicabut atau berisiko",
        borderClass: "border border-border",
      },
      {
        token: "--info",
        hex: "#2E4F75",
        bgClass: "bg-info",
        textClass: "text-white",
        sample: "Keterangan netral",
      },
      {
        token: "--info-soft",
        hex: "#EAEFF6",
        bgClass: "bg-info-soft",
        textClass: "text-info",
        sample: "Latar pesan informasi",
        borderClass: "border border-border",
      },
    ],
  },
  {
    title: "Seri grafik",
    description: "Urutan warna tetap untuk platform pendapatan pekerja gig.",
    items: [
      {
        token: "--chart-1",
        hex: "#111C33",
        bgClass: "bg-chart-1",
        textClass: "text-white",
        sample: "Seri 1: Gojek",
      },
      {
        token: "--chart-2",
        hex: "#9A7632",
        bgClass: "bg-chart-2",
        textClass: "text-ink",
        sample: "Seri 2: Grab",
      },
      {
        token: "--chart-3",
        hex: "#525E75",
        bgClass: "bg-chart-3",
        textClass: "text-white",
        sample: "Seri 3: Maxim",
      },
      {
        token: "--chart-4",
        hex: "#7A5C22",
        bgClass: "bg-chart-4",
        textClass: "text-white",
        sample: "Seri 4: Lainnya",
      },
    ],
  },
];

export const SWATCH_GROUPS: SwatchGroup[] = [
  ...CORE_SWATCH_GROUPS,
  ...EXTRA_SWATCH_GROUPS,
];

export const TYPE_SCALE = [
  {
    size: "12",
    spec: "12/16",
    role: "Caption",
    className: "text-xs font-sans",
    sample: "Data dummy lokal untuk verifikasi skala tipografi",
  },
  {
    size: "14",
    spec: "14/20",
    role: "Body kecil",
    className: "text-sm font-sans",
    sample: "Pendapatan bersih dihitung setelah biaya operasional bulanan",
  },
  {
    size: "16",
    spec: "16/24",
    role: "Body",
    className: "text-base font-sans",
    sample: "Bagikan laporan pendapatan kepada bank hanya atas izin Anda",
  },
  {
    size: "18",
    spec: "18/28",
    role: "Lead",
    className: "text-lg font-sans",
    sample:
      "Ringkasan enam bulan membantu lembaga pembiayaan menilai stabilitas",
  },
  {
    size: "20",
    spec: "20/28",
    role: "H4",
    className: "text-xl font-medium font-sans",
    sample: "Rincian sumber pendapatan platform",
  },
  {
    size: "24",
    spec: "24/32",
    role: "H3",
    className: "text-2xl font-medium font-sans",
    sample: "Laporan pendapatan bersih Jun-Nov 2026",
  },
  {
    size: "32",
    spec: "32/40",
    role: "H2",
    className: "text-3xl font-semibold tracking-heading font-sans",
    sample: "Kapasitas cicilan aman per bulan",
  },
  {
    size: "44",
    spec: "44/52",
    role: "H1",
    className: "text-4xl font-medium tracking-heading font-sans",
    sample: "Penghasilan bersih terverifikasi",
  },
  {
    size: "56",
    spec: "56/60",
    role: "Angka hero",
    className: "text-5xl font-medium tracking-heading font-mono tabular-nums",
    sample: "Rp 3.710.000",
  },
];

export const SPACING_STEPS = [
  { token: "1 (4 px)", boxClass: "w-1" },
  { token: "2 (8 px)", boxClass: "w-2" },
  { token: "3 (12 px)", boxClass: "w-3" },
  { token: "4 (16 px)", boxClass: "w-4" },
  { token: "6 (24 px)", boxClass: "w-6" },
  { token: "8 (32 px)", boxClass: "w-8" },
  { token: "12 (48 px)", boxClass: "w-12" },
  { token: "16 (64 px)", boxClass: "w-16" },
];
