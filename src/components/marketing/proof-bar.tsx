interface ProofItem {
  figure: string;
  description: string;
  sourceText: string;
  sourceUrl: string;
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
  },
  {
    figure: "sekitar 91%",
    description: "pengemudi ojol punya utang atau cicilan berjalan.",
    sourceText:
      "IDEAS bersama Great Edunesia dan Dompet Dhuafa, survei 23-27 Agustus 2026 (Katadata, 3 November 2026)",
    sourceUrl:
      "https://katadata.co.id/digital/teknologi/6ae932a0d784e/riset-91-pengemudi-ojol-punya-utang-mayoritas-pernah-terlambat-bayar",
  },
  {
    figure: "79,7%",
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
      className="border-border bg-surface border-y"
    >
      <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-8">
        <h2 id="heading-bukti" className="text-ink-2 text-sm font-medium">
          Mengapa laporan penghasilan bersih penting bagi pengemudi
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-3">
          {PROOF_ITEMS.map((item) => (
            <div
              key={item.figure}
              className="border-border flex flex-col justify-between gap-3 border-t pt-4"
            >
              <div>
                <p className="text-ink font-mono text-3xl font-medium tabular-nums sm:text-4xl">
                  {item.figure}
                </p>
                <p className="text-ink-2 mt-2 text-sm">{item.description}</p>
              </div>
              <p className="text-ink-3 text-xs">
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

        <p data-test="proof-note" className="text-ink-3 mt-6 text-xs">
          Survei daring terhadap 531 pengemudi ojol di 51 kabupaten/kota, sampel
          nonacak lewat jaringan FSPEED; tidak mewakili seluruh pengemudi. Angka
          hanya berlaku untuk pengemudi ojol.
        </p>
      </div>
    </section>
  );
}
