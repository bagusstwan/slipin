import { Reveal } from "@/components/motion";
import { Badge, Card } from "@/components/ui";
import {
  BIAYA_BULANAN,
  DAFTAR_PIHAK_AKSES,
  HASIL_BACA_OCR,
  PENDAPATAN_BULANAN,
} from "@/data";
import { formatRupiah, formatTanggal } from "@/lib/format";
import { hitungBersih } from "@/lib/income";
import { MiniSparkline } from "./charts";
import {
  StaticApprovalPreview,
  StaticDropzonePreview,
} from "./how-it-works-preview";

function StepOutlineNumber({ num }: { num: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 90"
      className="pointer-events-none absolute top-4 right-5 h-20 w-24 select-none"
    >
      <text
        x="116"
        y="76"
        textAnchor="end"
        fill="none"
        stroke="var(--accent-dark)"
        strokeOpacity="0.22"
        strokeWidth="1.25"
        className="font-serif text-[74px] font-semibold"
      >
        {num}
      </text>
    </svg>
  );
}

export function BentoHowItWorks() {
  const ocrContoh = HASIL_BACA_OCR.slice(0, 3);
  const aksesContoh = DAFTAR_PIHAK_AKSES[0];
  const bersihSeries = PENDAPATAN_BULANAN.map((p, i) =>
    hitungBersih(p, BIAYA_BULANAN[i])
  );

  return (
    <section
      id="how-it-works"
      aria-labelledby="heading-cara-kerja"
      className="scroll-mt-20 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="text-accent-ink mb-3 text-sm font-medium tracking-[0.03em]">
                Alur penyusunan laporan
              </p>
              <h2
                id="heading-cara-kerja"
                className="tracking-heading text-ink font-serif text-3xl font-medium sm:text-5xl"
              >
                Cara kerja dalam tiga langkah
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="measure text-ink-2 text-base leading-relaxed">
                Slipin tidak terhubung ke Gojek, Grab, atau platform lain. Semua
                ringkasan berasal dari tangkapan layar yang Anda unggah dan
                periksa sendiri.
              </p>
            </div>
          </div>
        </Reveal>

        <ol className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:grid-rows-2">
          {/* Sel 01: Bento besar menimpa 2 baris di kiri dengan bingkai tipis emas logam */}
          <li className="lg:col-span-5 lg:row-span-2">
            <Reveal className="luxury-gold-frame shadow-e2 h-full">
              <div className="bg-surface relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-[23px] p-6 sm:p-8">
                <StepOutlineNumber num="01" />
                <div className="relative z-10 space-y-3 pr-16">
                  <p className="text-accent-ink font-mono text-xs font-medium tracking-[0.03em]">
                    Langkah 1
                  </p>
                  <h3 className="text-ink font-serif text-2xl font-medium">
                    Unggah
                  </h3>
                  <p className="text-ink-2 text-sm leading-relaxed">
                    Foto atau pilih tangkapan layar rekap mingguan dari aplikasi
                    yang Anda gunakan (JPG, PNG, atau PDF hingga 10 MB).
                  </p>
                </div>
                <div className="relative z-10">
                  <StaticDropzonePreview />
                </div>
              </div>
            </Reveal>
          </li>

          {/* Sel 02: Bento kanan atas */}
          <li className="lg:col-span-7">
            <Reveal
              delayMs={90}
              className="luxury-card relative flex h-full flex-col justify-between gap-5 overflow-hidden p-6 sm:p-8"
            >
              <StepOutlineNumber num="02" />
              <div className="relative z-10 max-w-lg space-y-2 pr-16">
                <p className="text-accent-ink font-mono text-xs font-medium tracking-[0.03em]">
                  Langkah 2
                </p>
                <h3 className="text-ink font-serif text-2xl font-medium">
                  Rapikan
                </h3>
                <p className="text-ink-2 text-sm leading-relaxed">
                  Periksa angka yang terbaca dan kurangi biaya bensin, servis,
                  serta cicilan kendaraan agar terlihat penghasilan bersih Anda.
                </p>
              </div>
              <div className="border-border relative z-10 flex items-center justify-between gap-4 border-t pt-3">
                <span className="text-ink-3 text-xs">
                  Ringkasan tren bersih 6 bulan terakhir
                </span>
                <MiniSparkline values={bersihSeries} />
              </div>
              <div className="relative z-10">
                <Card className="bg-surface-sunk/80 border-border overflow-x-auto p-0 shadow-none">
                  <table className="w-full border-collapse text-left text-sm">
                    <caption className="sr-only">
                      Contoh hasil baca tangkapan layar
                    </caption>
                    <thead className="bg-champagne-tint/80 border-border border-b">
                      <tr>
                        <th className="text-ink-2 px-4 py-2.5 text-xs font-medium">
                          Tanggal
                        </th>
                        <th className="text-ink-2 px-4 py-2.5 text-xs font-medium">
                          Platform
                        </th>
                        <th className="text-ink-2 px-4 py-2.5 text-right text-xs font-medium">
                          Jumlah
                        </th>
                        <th className="text-ink-2 px-4 py-2.5 text-xs font-medium">
                          Kepercayaan
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {ocrContoh.map((baris) => (
                        <tr
                          key={baris.id}
                          className="border-border border-b last:border-b-0"
                        >
                          <td className="text-ink px-4 py-2.5 whitespace-nowrap">
                            {formatTanggal(baris.tanggal)}
                          </td>
                          <td className="text-ink px-4 py-2.5 capitalize">
                            {baris.platform}
                          </td>
                          <td className="text-ink px-4 py-2.5 text-right font-mono whitespace-nowrap tabular-nums">
                            {formatRupiah(baris.jumlah)}
                          </td>
                          <td className="px-4 py-2.5">
                            <Badge
                              tone={
                                baris.kepercayaan === "Tinggi"
                                  ? "success"
                                  : "warning"
                              }
                            >
                              {baris.kepercayaan}
                            </Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </Card>
              </div>
            </Reveal>
          </li>

          {/* Sel 03: Bento kanan bawah */}
          <li className="lg:col-span-7">
            <Reveal
              delayMs={180}
              className="luxury-card relative flex h-full flex-col justify-between gap-5 overflow-hidden p-6 sm:p-8"
            >
              <StepOutlineNumber num="03" />
              <div className="relative z-10 max-w-lg space-y-2 pr-16">
                <p className="text-accent-ink font-mono text-xs font-medium tracking-[0.03em]">
                  Langkah 3
                </p>
                <h3 className="text-ink font-serif text-2xl font-medium">
                  Bagikan dengan izin
                </h3>
                <p className="text-ink-2 text-sm leading-relaxed">
                  Kirim tautan baca-saja ke lembaga pembiayaan seperti Lembaga
                  Pembiayaan A hanya setelah Anda menentukan masa berlakunya.
                </p>
              </div>
              <div className="relative z-10">
                <StaticApprovalPreview
                  lembaga={aksesContoh.lembaga}
                  dataDilihat={aksesContoh.dataDilihat}
                  masaBerlaku={aksesContoh.masaBerlaku}
                />
              </div>
            </Reveal>
          </li>
        </ol>
      </div>
    </section>
  );
}
