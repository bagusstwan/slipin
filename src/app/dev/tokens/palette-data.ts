export type Swatch = {
  token: string;
  hex: string;
  bgClass: string;
  textClass: string;
  sample: string;
  borderClass?: string;
};

export type SwatchGroup = {
  title: string;
  description: string;
  items: Swatch[];
};

export const CORE_SWATCH_GROUPS: SwatchGroup[] = [
  {
    title: "Pearl White & netral dingin",
    description: "Latar halaman, permukaan kartu, batas, dan pemisah.",
    items: [
      {
        token: "--bg",
        hex: "#FAF9F7",
        bgClass: "bg-bg",
        textClass: "text-ink",
        sample: "Latar halaman utama",
        borderClass: "border border-border",
      },
      {
        token: "--surface",
        hex: "#FFFFFF",
        bgClass: "bg-surface",
        textClass: "text-ink",
        sample: "Kartu dan panel",
        borderClass: "border border-border",
      },
      {
        token: "--surface-sunk",
        hex: "#F2F4F8",
        bgClass: "bg-surface-sunk",
        textClass: "text-ink",
        sample: "Header tabel dan area cekung",
        borderClass: "border border-border",
      },
      {
        token: "--border",
        hex: "rgba(17, 28, 51, 0.08)",
        bgClass: "bg-border",
        textClass: "text-ink",
        sample: "Garis batas standar",
      },
      {
        token: "--border-strong",
        hex: "rgba(17, 28, 51, 0.16)",
        bgClass: "bg-border-strong",
        textClass: "text-ink",
        sample: "Garis batas penekanan",
      },
      {
        token: "--control-border",
        hex: "rgba(17, 28, 51, 0.48)",
        bgClass: "bg-control-border",
        textClass: "text-ink",
        sample: "Garis batas kontrol formulir",
      },
    ],
  },
  {
    title: "Teks",
    description: "Tiga peran teks Ink Navy dan teks terbalik.",
    items: [
      {
        token: "--ink",
        hex: "#111C33",
        bgClass: "bg-ink",
        textClass: "text-white",
        sample: "Teks utama dan angka kunci",
      },
      {
        token: "--ink-2",
        hex: "#364158",
        bgClass: "bg-ink-2",
        textClass: "text-white",
        sample: "Teks sekunder dan keterangan",
      },
      {
        token: "--ink-3",
        hex: "#525E75",
        bgClass: "bg-ink-3",
        textClass: "text-white",
        sample: "Label dan teks tersier",
      },
      {
        token: "--ink-inverse",
        hex: "#FAF9F7",
        bgClass: "bg-white",
        textClass: "text-ink",
        sample: "Teks di atas permukaan gelap",
        borderClass: "border border-border",
      },
    ],
  },
  {
    title: "Primer",
    description: "Ink Navy untuk kontrol utama, /app, dan /lender.",
    items: [
      {
        token: "--primary",
        hex: "#111C33",
        bgClass: "bg-primary",
        textClass: "text-white",
        sample: "Aksi primer dan fokus",
      },
      {
        token: "--primary-hover",
        hex: "#1D2B4A",
        bgClass: "bg-primary-hover",
        textClass: "text-white",
        sample: "Keadaan hover primer",
      },
      {
        token: "--primary-soft",
        hex: "#EEF1F6",
        bgClass: "bg-primary-soft",
        textClass: "text-primary",
        sample: "Lencana aktif dan seleksi teks",
        borderClass: "border border-border",
      },
    ],
  },
  {
    title: "Aksen",
    description:
      "Token --accent hanya untuk isian, garis, ikon, dan grafik; teks memakai --accent-ink.",
    items: [
      {
        token: "--accent",
        hex: "#C9A45E",
        bgClass: "bg-accent",
        textClass: "text-ink",
        sample: "Isian, garis, dan ikon saja",
      },
      {
        token: "--accent-soft",
        hex: "#F6F1E7",
        bgClass: "bg-accent-soft",
        textClass: "text-accent-ink",
        sample: "Latar sorotan perhatian",
        borderClass: "border border-border",
      },
      {
        token: "--accent-ink",
        hex: "#7A5C22",
        bgClass: "bg-accent-ink",
        textClass: "text-white",
        sample: "Teks aksen kontras AA",
      },
    ],
  },
];
