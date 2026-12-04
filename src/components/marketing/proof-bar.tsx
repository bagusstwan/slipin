import { CountUpText, Reveal } from "@/components/motion";

interface ProofItem {
  value: number;
  format: "percent" | "integer";
  decimals: number;
  prefix?: string;
  suffix: string;
  description: string;
  sourceText: string;
  sourceUrl: string;
  tone: "primary" | "ink" | "accent";
}

const PROOF_ITEMS: readonly ProofItem[] = [
  {
    value: 73.07,
    format: "percent",
    decimals: 2,
    suffix: "%",
    description:
      "responden pengemudi ojol berpendapatan bersih di bawah Rp 100 ribu per hari.",
    sourceText:
      'IDEAS, survei "Kondisi Ekonomi dan Kepemilikan Utang Ojol", 23-27 Agustus 2026 (Databoks Katadata, 5 November 2026)',
    sourceUrl:
      "https://databoks.katadata.co.id/datapublish/2026/11/05/ideas-mayoritas-ojol-kantongi-pendapatan-harian-kurang-dari-rp100-ribu",
    tone: "primary",
  },
  {
    value: 91,
    format: "integer",
    decimals: 0,
    prefix: "sekitar ",
    suffix: "%",
    description: "pengemudi ojol punya utang atau cicilan berjalan.",
    sourceText:
      "IDEAS bersama Great Edunesia dan Dompet Dhuafa, survei 23-27 Agustus 2026 (Katadata, 3 November 2026)",
    sourceUrl:
      "https://katadata.co.id/digital/teknologi/6ae932a0d784e/riset-91-pengemudi-ojol-punya-utang-mayoritas-pernah-terlambat-bayar",
    tone: "ink",
  },
  {
    value: 79.7,
    format: "percent",
    decimals: 1,
    suffix: "%",
    description:
      "dari pengemudi yang berutang, pernah terlambat membayar dalam tiga bulan terakhir.",
    sourceText:
      "IDEAS bersama Great Edunesia dan Dompet Dhuafa, survei 23-27 Agustus 2026 (Katadata, 3 November 2026)",
    sourceUrl:
      "https://katadata.co.id/digital/teknologi/6ae932a0d784e/riset-91-pengemudi-ojol-punya-utang-mayoritas-pernah-terlambat-bayar",
    tone: "accent",
  },
];

const FIGURE_CLASSES: Record<ProofItem["tone"], string> = {
  primary: "text-primary",
  ink: "text-ink",
  accent: "text-accent-ink",
};

const BAR_CLASSES: Record<ProofItem["tone"], string> = {
  primary: "bg-primary",
  ink: "bg-border-strong",
  accent: "bg-accent",
};

export function ProofBar() {
  return (
    <section
      aria-labelledby="heading-bukti"
      data-test="proof-bar"
      className="border-border bg-surface border-y"
    >
      <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-8 sm:py-20">
        <Reveal>
          <div className="border-border flex flex-col justify-between gap-2 border-b pb-6 sm:flex-row sm:items-end">
            <h2
              id="heading-bukti"
              className="tracking-heading text-ink font-serif text-xl font-medium sm:text-2xl"
            >
              Mengapa laporan penghasilan bersih penting bagi pengemudi
            </h2>
            <span className="text-ink-3 font-mono text-xs">
              Riset IDEAS · Agustus 2026
            </span>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-12">
          {PROOF_ITEMS.map((item, idx) => (
            <Reveal
              key={item.value}
              delayMs={idx * 100}
              className="flex flex-col justify-between gap-5"
            >
              <div>
                <div
                  aria-hidden="true"
                  className={`mb-5 h-px w-12 ${BAR_CLASSES[item.tone]}`}
                />
                <p
                  className={`tracking-heading font-serif text-4xl font-semibold sm:text-5xl ${FIGURE_CLASSES[item.tone]}`}
                >
                  <CountUpText
                    value={item.value}
                    format={item.format}
                    decimals={item.decimals}
                    prefix={item.prefix}
                    suffix={item.suffix}
                  />
                </p>
                <p className="text-ink mt-3 text-sm leading-relaxed sm:text-base">
                  {item.description}
                </p>
              </div>
              <p className="text-ink-3 border-border border-t pt-3.5 text-xs">
                <a
                  href={item.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-accent-ink underline underline-offset-4"
                >
                  {item.sourceText}
                </a>
              </p>
            </Reveal>
          ))}
        </div>

        <p data-test="proof-note" className="text-ink-3 mt-10 text-xs">
          Survei daring terhadap 531 pengemudi ojol di 51 kabupaten/kota, sampel
          nonacak lewat jaringan FSPEED; tidak mewakili seluruh pengemudi. Angka
          hanya berlaku untuk pengemudi ojol.
        </p>
      </div>
    </section>
  );
}
