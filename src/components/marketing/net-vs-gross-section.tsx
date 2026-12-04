import { CountUpText, Reveal } from "@/components/motion";
import { BIAYA_BULANAN, PENDAPATAN_BULANAN } from "@/data";
import { formatBulan, formatRupiah } from "@/lib/format";
import { hitungBersih, hitungKotor, totalBiaya } from "@/lib/income";
import { NetVsGrossBars } from "./charts";

export function NetVsGrossSection() {
  const pendapatanNov = PENDAPATAN_BULANAN[PENDAPATAN_BULANAN.length - 1];
  const biayaNov = BIAYA_BULANAN[BIAYA_BULANAN.length - 1];
  const kotorNov = hitungKotor(pendapatanNov);
  const jumlahBiayaNov = totalBiaya(biayaNov);
  const bersihNov = hitungBersih(pendapatanNov, biayaNov);
  const selisihNov = kotorNov - bersihNov;

  const rincianBiayaNov = [
    { label: "Bensin", nilai: biayaNov.bensin },
    { label: "Cicilan kendaraan", nilai: biayaNov.cicilanKendaraan },
    { label: "Servis", nilai: biayaNov.servis },
    { label: "Parkir dan tol", nilai: biayaNov.parkirTol },
    { label: "Pulsa dan paket data", nilai: biayaNov.pulsa },
    { label: "Lainnya", nilai: biayaNov.lainnya },
  ] as const;

  return (
    <div className="relative z-20">
      {/* Lengkung lembut transisi dari Deep Emerald ke Ivory */}
      <div data-theme="luxury-light" className="bg-transparent">
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 56"
          preserveAspectRatio="none"
          className="text-bg block h-10 w-full sm:h-14"
        >
          <path d="M0,56 Q720,0 1440,56 L1440,56 L0,56 Z" fill="currentColor" />
        </svg>
      </div>

      <section
        data-theme="luxury-light"
        aria-labelledby="heading-bersih-kotor"
        className="bg-bg text-ink py-20 sm:py-28"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
          <Reveal>
            <div className="max-w-2xl space-y-3">
              <p className="text-accent-ink text-sm font-medium tracking-[0.03em]">
                Kejujuran angka bersih
              </p>
              <h2
                id="heading-bersih-kotor"
                className="tracking-heading text-ink font-serif text-3xl font-medium sm:text-5xl"
              >
                Pendapatan bersih, bukan kotor
              </h2>
              <p className="measure text-ink-2 text-base leading-relaxed">
                Perbandingan contoh bulan {formatBulan(pendapatanNov.bulan)}{" "}
                pada data pekerja contoh sebelum dan sesudah dikurangi biaya
                kerja.
              </p>
            </div>
          </Reveal>

          <Reveal delayMs={100} className="mt-12">
            <div className="border-border-strong bg-surface shadow-e2 overflow-hidden rounded-[24px] border">
              {/* Pita selisih biaya operasional yang menonjol */}
              <div className="bg-danger-soft border-danger/20 flex flex-wrap items-center justify-between gap-3 border-b px-6 py-4 sm:px-8">
                <div>
                  <p className="text-ink text-sm font-medium">
                    Pita selisih biaya operasional (
                    {formatBulan(pendapatanNov.bulan)})
                  </p>
                  <p className="text-ink-2 text-xs">
                    Biaya kerja yang langsung terpotong sebelum masuk tabungan
                    atau cicilan
                  </p>
                </div>
                <CountUpText
                  data-test="nov-selisih"
                  value={selisihNov}
                  format="rupiah"
                  prefix="-"
                  className="text-danger font-mono text-xl font-medium whitespace-nowrap sm:text-2xl"
                />
              </div>

              <div className="border-border border-b p-5 sm:px-8 sm:py-6">
                <NetVsGrossBars />
              </div>

              <div className="relative grid grid-cols-1 lg:grid-cols-12">
                {/* Garis diagonal halus pemisah dua sisi pada desktop */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 48 420"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-y-0 left-[41.666%] hidden h-full w-12 -translate-x-1/2 lg:block"
                >
                  <line
                    x1="38"
                    y1="0"
                    x2="10"
                    y2="420"
                    stroke="var(--accent)"
                    strokeOpacity="0.45"
                    strokeWidth="1"
                  />
                </svg>

                {/* Sisi kiri: omzet kotor dicoret halus */}
                <div className="border-border flex flex-col justify-between gap-8 border-b p-6 sm:p-8 lg:col-span-5 lg:border-b-0 lg:pr-12">
                  <div className="space-y-5">
                    <h3 className="tracking-heading text-ink text-lg font-medium">
                      Yang terlihat di aplikasi platform
                    </h3>
                    <ul className="divide-border divide-y text-sm">
                      <li className="flex items-center justify-between py-3">
                        <span className="text-ink-2">Gojek</span>
                        <span className="text-ink font-mono tabular-nums">
                          {formatRupiah(pendapatanNov.gojek)}
                        </span>
                      </li>
                      <li className="flex items-center justify-between py-3">
                        <span className="text-ink-2">Grab</span>
                        <span className="text-ink font-mono tabular-nums">
                          {formatRupiah(pendapatanNov.grab)}
                        </span>
                      </li>
                      <li className="flex items-center justify-between py-3">
                        <span className="text-ink-2">Maxim</span>
                        <span className="text-ink font-mono tabular-nums">
                          {formatRupiah(pendapatanNov.maxim)}
                        </span>
                      </li>
                    </ul>
                  </div>

                  <div className="border-border bg-surface-sunk flex flex-wrap items-baseline justify-between gap-3 rounded-md border px-4 py-4">
                    <span className="text-ink-2 text-sm font-medium">
                      Total kotor {formatBulan(pendapatanNov.bulan)}
                    </span>
                    <CountUpText
                      data-test="nov-kotor"
                      value={kotorNov}
                      format="rupiah"
                      className="text-ink-3 font-mono text-xl font-medium whitespace-nowrap line-through"
                    />
                  </div>
                </div>

                {/* Sisi kanan: pendapatan bersih besar berwarna emas */}
                <div className="flex flex-col justify-between gap-8 p-6 sm:p-8 lg:col-span-7 lg:pl-12">
                  <div className="space-y-5">
                    <h3 className="tracking-heading text-ink text-lg font-medium">
                      Yang benar-benar Anda bawa pulang
                    </h3>
                    <ul className="divide-border divide-y text-sm">
                      {rincianBiayaNov.map((item) => (
                        <li
                          key={item.label}
                          className="flex items-center justify-between py-2.5"
                        >
                          <span className="text-ink-2">{item.label}</span>
                          <span className="text-ink-2 font-mono tabular-nums">
                            -{formatRupiah(item.nilai)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-primary text-ink-inverse flex flex-wrap items-center justify-between gap-3 rounded-[14px] px-5 py-5">
                    <span className="text-sm font-medium">
                      Bersih {formatBulan(pendapatanNov.bulan)} (
                      {formatRupiah(kotorNov)} - {formatRupiah(jumlahBiayaNov)})
                    </span>
                    <CountUpText
                      data-test="nov-bersih"
                      value={bersihNov}
                      format="rupiah"
                      className="text-accent font-serif text-3xl font-semibold whitespace-nowrap sm:text-4xl"
                    />
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Potongan miring 2 derajat kembali ke latar gelap Deep Emerald */}
      <div data-theme="luxury-light" className="bg-bg">
        <svg
          aria-hidden="true"
          data-theme="luxury-dark"
          viewBox="0 0 1440 48"
          preserveAspectRatio="none"
          className="text-surface-sunk block h-9 w-full sm:h-12"
        >
          <polygon points="0,48 1440,0 1440,48" fill="currentColor" />
        </svg>
      </div>
    </div>
  );
}
