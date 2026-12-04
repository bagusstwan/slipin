interface ProofItem {
  figure: string;
  description: string;
  sourceText: string;
  sourceUrl: string;
  tone: "primary" | "ink" | "accent";
}

const PROOF_ITEMS: readonly ProofItem[] = [
  {
    figure: "73,07%",
    description:
      "responden pengemudi ojol berpendapatan bersih di bawah Rp 100 ribu per hari.",
    sourceText:
      'IDEAS, survei "Kondisi Ekonomi dan Kepemilikan Utang Ojol", 23-27 Agustus 2026 (Databoks Katadata, 5 November 2026)',
    sourceUrl:
      "https://databoks.katadata.co.id/datapublish/2026/11/05/ideas-mayoritas-ojol-kantongi-pendapatan-harian-kurang-dari-rp100-ribu",
    tone: "primary",
  },
  {
    figure: "sekitar 91%",
    description: "pengemudi ojol punya utang atau cicilan berjalan.",
    sourceText:
      "IDEAS bersama Great Edunesia dan Dompet Dhuafa, survei 23-27 Agustus 2026 (Katadata, 3 November 2026)",
    sourceUrl:
      "https://katadata.co.id/digital/teknologi/6ae932a0d784e/riset-91-pengemudi-ojol-punya-utang-mayoritas-pernah-terlambat-bayar",
    tone: "ink",
  },
  {
    figure: "79,7%",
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
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-8 sm:py-16">
        <div className="border-border flex flex-col justify-between gap-2 border-b pb-5 sm:flex-row sm:items-end">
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

        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
          {PROOF_ITEMS.map((item) => (
            <div
              key={item.figure}
              className="flex flex-col justify-between gap-4"
            >
              <div>
                <div
                  aria-hidden="true"
                  className={`mb-4 h-1 w-10 rounded-sm ${BAR_CLASSES[item.tone]}`}
                />
                <p
                  className={`tracking-heading font-serif text-4xl font-semibold tabular-nums sm:text-5xl ${FIGURE_CLASSES[item.tone]}`}
                >
                  {item.figure}
                </p>
                <p className="text-ink mt-3 text-sm leading-relaxed sm:text-base">
                  {item.description}
                </p>
              </div>
              <p className="text-ink-3 border-border border-t pt-3 text-xs">
                <a
                  href={item.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-primary-hover underline underline-offset-4"
                >
                  {item.sourceText}
                </a>
              </p>
            </div>
          ))}
        </div>

        <p data-test="proof-note" className="text-ink-3 mt-8 text-xs">
          Survei daring terhadap 531 pengemudi ojol di 51 kabupaten/kota, sampel
          nonacak lewat jaringan FSPEED; tidak mewakili seluruh pengemudi. Angka
          hanya berlaku untuk pengemudi ojol.
        </p>
      </div>
    </section>
  );
}
