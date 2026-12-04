import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Token Desain — Slipin",
  robots: {
    index: false,
    follow: false,
  },
};

type Swatch = {
  token: string;
  hex: string;
  bgClass: string;
  textClass: string;
  sample: string;
  borderClass?: string;
};

type SwatchGroup = {
  title: string;
  description: string;
  items: Swatch[];
};

const SWATCH_GROUPS: SwatchGroup[] = [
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
  {
    title: "Semantik",
    description: "Status terverifikasi, peringatan, bahaya, dan informasi.",
    items: [
      {
        token: "--success",
        hex: "#1E7A46",
        bgClass: "bg-success",
        textClass: "text-white",
        sample: "Status terverifikasi",
      },
      {
        token: "--success-soft",
        hex: "#E0F1E7",
        bgClass: "bg-success-soft",
        textClass: "text-success",
        sample: "Lencana terverifikasi",
        borderClass: "border border-border",
      },
      {
        token: "--warning",
        hex: "#B7791F",
        bgClass: "bg-warning",
        textClass: "text-ink",
        sample: "Ikon dan garis waspada saja",
      },
      {
        token: "--warning-soft",
        hex: "#F8EDD5",
        bgClass: "bg-warning-soft",
        textClass: "text-warning-ink",
        sample: "Lencana perlu tinjauan",
        borderClass: "border border-border",
      },
      {
        token: "--warning-ink",
        hex: "#8A5A12",
        bgClass: "bg-warning-ink",
        textClass: "text-white",
        sample: "Teks peringatan kontras AA",
      },
      {
        token: "--danger",
        hex: "#B3322B",
        bgClass: "bg-danger",
        textClass: "text-white",
        sample: "Kesalahan dan pencabutan",
      },
      {
        token: "--danger-soft",
        hex: "#F7E3E1",
        bgClass: "bg-danger-soft",
        textClass: "text-danger",
        sample: "Lencana dicabut atau berisiko",
        borderClass: "border border-border",
      },
      {
        token: "--info",
        hex: "#2B5C8A",
        bgClass: "bg-info",
        textClass: "text-white",
        sample: "Keterangan netral",
      },
      {
        token: "--info-soft",
        hex: "#E0EAF3",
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
        hex: "#0B5B55",
        bgClass: "bg-chart-1",
        textClass: "text-white",
        sample: "Seri 1: Gojek",
      },
      {
        token: "--chart-2",
        hex: "#B7791F",
        bgClass: "bg-chart-2",
        textClass: "text-ink",
        sample: "Seri 2: Grab",
      },
      {
        token: "--chart-3",
        hex: "#6B7177",
        bgClass: "bg-chart-3",
        textClass: "text-white",
        sample: "Seri 3: Maxim",
      },
      {
        token: "--chart-4",
        hex: "#2B5C8A",
        bgClass: "bg-chart-4",
        textClass: "text-white",
        sample: "Seri 4: Lainnya",
      },
    ],
  },
];

const TYPE_SCALE = [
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

const SPACING_STEPS = [
  { token: "1 (4 px)", boxClass: "w-1" },
  { token: "2 (8 px)", boxClass: "w-2" },
  { token: "3 (12 px)", boxClass: "w-3" },
  { token: "4 (16 px)", boxClass: "w-4" },
  { token: "6 (24 px)", boxClass: "w-6" },
  { token: "8 (32 px)", boxClass: "w-8" },
  { token: "12 (48 px)", boxClass: "w-12" },
  { token: "16 (64 px)", boxClass: "w-16" },
];

export default function DesignTokensPreviewPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-8">
      <header className="border-border border-b pb-8">
        <p className="text-ink-3 text-sm font-medium">Sistem Desain Slipin</p>
        <h1
          data-test="serif-heading"
          className="tracking-heading text-ink mt-2 font-serif text-4xl font-medium"
        >
          Penghasilan Anda nyata. Buktikan dengan satu laporan.
        </h1>
        <p className="measure text-ink-2 mt-3 text-base">
          Halaman rujukan internal untuk memeriksa token warna, skala tipografi,
          angka tabular, grid spasi 4 px, radius, elevasi, dan cincin fokus.
        </p>
      </header>

      <section className="mt-12 space-y-8" aria-labelledby="heading-palet">
        <div>
          <h2
            id="heading-palet"
            className="tracking-heading text-ink text-2xl font-medium"
          >
            Palet warna
          </h2>
          <p className="measure text-ink-2 mt-1 text-sm">
            Semua komponen hanya dapat mengakses warna dari token berikut.
          </p>
        </div>

        <div className="space-y-8">
          {SWATCH_GROUPS.map((group) => (
            <div key={group.title} className="space-y-3">
              <div>
                <h3 className="text-ink text-lg font-medium">{group.title}</h3>
                <p className="text-ink-2 text-sm">{group.description}</p>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {group.items.map((item) => (
                  <div
                    key={item.token}
                    className="border-border bg-surface shadow-e1 overflow-hidden rounded-md border"
                  >
                    <div
                      className={`px-4 py-5 text-sm font-medium ${item.bgClass} ${item.textClass} ${item.borderClass ?? ""}`}
                    >
                      {item.sample}
                    </div>
                    <div className="flex items-center justify-between gap-2 px-4 py-3 text-xs">
                      <span className="text-ink font-mono">{item.token}</span>
                      <span className="text-ink-3 font-mono">{item.hex}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16 space-y-6" aria-labelledby="heading-tipografi">
        <div>
          <h2
            id="heading-tipografi"
            className="tracking-heading text-ink text-2xl font-medium"
          >
            Tipografi dan skala ukuran
          </h2>
          <p className="measure text-ink-2 mt-1 text-sm">
            IBM Plex Sans untuk antarmuka, IBM Plex Mono untuk angka dan kode,
            serta IBM Plex Serif khusus aksen judul editorial.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="border-border bg-surface shadow-e1 rounded-md border p-6">
            <p className="text-ink-3 text-xs font-medium">IBM Plex Sans</p>
            <p className="text-ink mt-2 font-sans text-lg font-normal">
              Bobot 400 untuk isi bacaan utama
            </p>
            <p className="text-ink-2 mt-1 font-sans text-base font-medium">
              Bobot 500 untuk judul bagian dan kontrol
            </p>
            <p className="text-ink-2 mt-1 font-sans text-sm font-semibold">
              Bobot 600 untuk penekanan terbatas
            </p>
          </div>
          <div className="border-border bg-surface shadow-e1 rounded-md border p-6">
            <p className="text-ink-3 text-xs font-medium">IBM Plex Serif</p>
            <p className="tracking-heading text-ink mt-2 font-serif text-xl font-medium">
              Sampel judul editorial halaman publik
            </p>
            <p className="text-ink-3 mt-2 text-xs">
              Bobot 500, tidak dipakai di dalam shell aplikasi pekerja.
            </p>
          </div>
          <div className="border-border bg-surface shadow-e1 rounded-md border p-6">
            <p className="text-ink-3 text-xs font-medium">IBM Plex Mono</p>
            <p className="text-ink mt-2 font-mono text-xl font-medium tabular-nums">
              Rp 3.710.000
            </p>
            <p className="text-ink-3 mt-2 font-mono text-xs">
              Kode verifikasi: SLP-2026-11-0482
            </p>
          </div>
        </div>

        <div className="divide-border border-border bg-surface shadow-e1 divide-y rounded-md border">
          {TYPE_SCALE.map((row) => (
            <div
              key={row.size}
              className="flex flex-col gap-2 px-4 py-4 sm:flex-row sm:items-baseline sm:gap-6 sm:px-6"
            >
              <div className="text-ink-3 w-36 shrink-0 font-mono text-xs tabular-nums">
                {row.spec} · {row.role}
              </div>
              <p
                data-scale={row.size}
                className={`text-ink min-w-0 break-words ${row.className}`}
              >
                {row.sample}
              </p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="border-border bg-surface shadow-e1 rounded-md border p-6">
            <p className="text-ink text-sm font-medium">
              Angka dengan tabular-nums
            </p>
            <div className="text-ink mt-3 space-y-1 font-sans text-lg tabular-nums">
              <p>Rp 3.710.000</p>
              <p>Rp 1.111.111</p>
              <p>Rp 2.888.888</p>
            </div>
          </div>
          <div className="border-border bg-surface shadow-e1 rounded-md border p-6">
            <p className="text-ink text-sm font-medium">
              Angka tanpa tabular-nums (proporsional)
            </p>
            <div className="text-ink mt-3 space-y-1 font-sans text-lg">
              <p>Rp 3.710.000</p>
              <p>Rp 1.111.111</p>
              <p>Rp 2.888.888</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-16 space-y-6" aria-labelledby="heading-spasi">
        <div>
          <h2
            id="heading-spasi"
            className="tracking-heading text-ink text-2xl font-medium"
          >
            Spasi, radius, elevasi, dan gerak
          </h2>
          <p className="measure text-ink-2 mt-1 text-sm">
            Semua ukuran spasi mengikuti kelipatan 4 px; dua level elevasi;
            transisi hover 120 ms.
          </p>
        </div>

        <div className="border-border bg-surface shadow-e1 rounded-md border p-6">
          <h3 className="text-ink text-base font-medium">Grid spasi 4 px</h3>
          <div className="mt-4 space-y-3">
            {SPACING_STEPS.map((step) => (
              <div key={step.token} className="flex items-center gap-4">
                <span className="text-ink-3 w-24 font-mono text-xs tabular-nums">
                  {step.token}
                </span>
                <div className={`bg-primary h-3 rounded-sm ${step.boxClass}`} />
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="border-border-strong bg-surface rounded-sm border p-6">
            <p className="text-ink-3 font-mono text-xs">rounded-sm (4 px)</p>
            <p className="text-ink mt-1 text-sm">Input dan lencana</p>
          </div>
          <div className="border-border-strong bg-surface rounded-md border p-6">
            <p className="text-ink-3 font-mono text-xs">rounded-md (8 px)</p>
            <p className="text-ink mt-1 text-sm">Kartu dan tombol</p>
          </div>
          <div className="border-border-strong bg-surface rounded-lg border p-6">
            <p className="text-ink-3 font-mono text-xs">rounded-lg (12 px)</p>
            <p className="text-ink mt-1 text-sm">Modal dan panel dialog</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div
            data-elevation="e1"
            className="border-border bg-surface shadow-e1 rounded-md border p-6"
          >
            <p className="text-ink-3 font-mono text-xs">shadow-e1</p>
            <p className="text-ink mt-1 text-sm">
              Kartu permukaan dengan garis batas 1 px dan bayangan 1 px.
            </p>
          </div>
          <div
            data-elevation="e2"
            className="border-border bg-surface shadow-e2 rounded-lg border p-6"
          >
            <p className="text-ink-3 font-mono text-xs">shadow-e2</p>
            <p className="text-ink mt-1 text-sm">
              Menu mengambang, popover, dan jendela modal.
            </p>
          </div>
        </div>

        <div
          id="fokus"
          className="border-border bg-surface shadow-e1 flex flex-wrap items-center gap-4 rounded-md border p-6"
        >
          <button
            type="button"
            data-focus-demo="button"
            className="bg-primary duration-fast ease-standard hover:bg-primary-hover min-h-11 rounded-md px-4 py-2 text-sm font-medium text-white transition-colors"
          >
            Simpan perubahan (hover 120 ms)
          </button>
          <a
            href="#fokus"
            data-focus-demo="link"
            className="text-primary duration-fast ease-standard hover:text-primary-hover inline-flex min-h-11 items-center rounded-sm px-2 text-sm font-medium transition-colors"
          >
            Tautan uji fokus keyboard
          </a>
        </div>
      </section>
    </main>
  );
}
