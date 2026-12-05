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
    title: "Netral hangat",
    description: "Latar halaman, permukaan kartu, batas, dan pemisah.",
    items: [
      {
        token: "--bg",
        hex: "#F6F5F1",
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
        hex: "#EFEDE6",
        bgClass: "bg-surface-sunk",
        textClass: "text-ink",
        sample: "Header tabel dan area cekung",
        borderClass: "border border-border",
      },
      {
        token: "--border",
        hex: "#DEDBD1",
        bgClass: "bg-border",
        textClass: "text-ink",
        sample: "Garis batas standar",
      },
      {
        token: "--border-strong",
        hex: "#C4C0B2",
        bgClass: "bg-border-strong",
        textClass: "text-ink",
        sample: "Garis batas penekanan",
      },
      {
        token: "--control-border",
        hex: "#8A8678",
        bgClass: "bg-control-border",
        textClass: "text-ink",
        sample: "Garis batas kontrol formulir",
      },
    ],
  },
  {
    title: "Teks",
    description: "Tiga peran teks netral dan teks terbalik.",
    items: [
      {
        token: "--ink",
        hex: "#14181B",
        bgClass: "bg-ink",
        textClass: "text-white",
        sample: "Teks utama dan angka kunci",
      },
      {
        token: "--ink-2",
        hex: "#454B50",
        bgClass: "bg-ink-2",
        textClass: "text-white",
        sample: "Teks sekunder dan keterangan",
      },
      {
        token: "--ink-3",
        hex: "#60666C",
        bgClass: "bg-ink-3",
        textClass: "text-white",
        sample: "Label dan teks tersier",
      },
      {
        token: "--ink-inverse",
        hex: "#FFFFFF",
        bgClass: "bg-white",
        textClass: "text-ink",
        sample: "Teks di atas permukaan gelap",
        borderClass: "border border-border",
      },
    ],
  },
  {
    title: "Primer",
    description: "Hijau-teal tua untuk aksi utama dan penanda aktif.",
    items: [
      {
        token: "--primary",
        hex: "#0B5B55",
        bgClass: "bg-primary",
        textClass: "text-white",
        sample: "Aksi primer dan fokus",
      },
      {
        token: "--primary-hover",
        hex: "#084B46",
        bgClass: "bg-primary-hover",
        textClass: "text-white",
        sample: "Keadaan hover primer",
      },
      {
        token: "--primary-soft",
        hex: "#E1EFEC",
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
        hex: "#B7791F",
        bgClass: "bg-accent",
        textClass: "text-ink",
        sample: "Isian, garis, dan ikon saja",
      },
      {
        token: "--accent-soft",
        hex: "#F8EDD5",
        bgClass: "bg-accent-soft",
        textClass: "text-accent-ink",
        sample: "Latar sorotan perhatian",
        borderClass: "border border-border",
      },
      {
        token: "--accent-ink",
        hex: "#8A5A12",
        bgClass: "bg-accent-ink",
        textClass: "text-white",
        sample: "Teks aksen kontras AA",
      },
    ],
  },
];
