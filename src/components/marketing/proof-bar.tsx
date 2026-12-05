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
  },
];

export function ProofBar() {
  return (
    <section
      aria-labelledby="heading-bukti"
      data-test="proof-bar"
      className="bg-surface"
    >
      <div className="mx-auto max-w-[1200px] px-4 py-24 sm:px-8 sm:py-32">
        <Reveal>
          <div className="flex flex-col justify-between gap-3 pb-8 sm:flex-row sm:items-end">
            <h2
              id="heading-bukti"
              className="tracking-heading text-ink font-serif text-2xl font-medium sm:text-3xl"
            >
              Mengapa laporan penghasilan bersih penting bagi pengemudi
            </h2>
            <span className="text-ink-3 font-mono text-xs tracking-[0.03em]">
              Riset IDEAS · Agustus 2026
            </span>
          </div>
          <div className="luxury-hairline" aria-hidden="true" />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-10">
          {PROOF_ITEMS.map((item, idx) => (
            <Reveal
              key={item.value}
              delayMs={idx * 100}
              className="flex flex-col justify-between gap-6"
            >
              <div>
                <p className="tracking-heading font-serif text-[4rem] leading-none font-medium sm:text-[4.75rem] lg:text-[5.25rem]">
                  <CountUpText
                    value={item.value}
                    format={item.format}
                    decimals={item.decimals}
                    prefix={item.prefix}
                    suffix={item.suffix}
                    className="luxury-text-gold"
                  />
                </p>
                <p className="text-ink mt-5 text-base leading-relaxed">
                  {item.description}
                </p>
              </div>
              <div className="space-y-3">
                <div className="luxury-hairline" aria-hidden="true" />
                <p className="text-ink-3 text-xs leading-relaxed">
                  <a
                    href={item.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent-ink hover:text-ink underline underline-offset-4 transition-colors"
                  >
                    {item.sourceText}
                  </a>
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <p data-test="proof-note" className="text-ink-3 mt-12 text-xs">
          Survei daring terhadap 531 pengemudi ojol di 51 kabupaten/kota, sampel
          nonacak lewat jaringan FSPEED; tidak mewakili seluruh pengemudi. Angka
          hanya berlaku untuk pengemudi ojol.
        </p>
      </div>
      <div className="luxury-hairline" aria-hidden="true" />
    </section>
  );
}
