import { ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/motion";
import { Card, StatusBadge } from "@/components/ui";
import { DAFTAR_PEMOHON } from "@/data";
import { formatRentangBulan, formatRupiah, formatTanggal } from "@/lib/format";
import { rataRata } from "@/lib/income";

export function LenderApplicantSection() {
  const contohPemohon = DAFTAR_PEMOHON.slice(0, 4);

  return (
    <>
      {/* Lengkungan lembut transisi dari Deep Emerald ke Ivory */}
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

      {/* Blok Ivory terang: tabel pemohon contoh yang diterima lembaga */}
      <section
        data-theme="luxury-light"
        aria-labelledby="heading-yang-diterima"
        className="bg-bg text-ink py-16 sm:py-24"
      >
        <div className="mx-auto max-w-[1200px] space-y-10 px-4 sm:px-8">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="text-accent-ink mb-2 text-sm font-medium tracking-[0.03em]">
                Format laporan
              </p>
              <h2
                id="heading-yang-diterima"
                className="tracking-heading text-ink font-serif text-3xl font-medium sm:text-5xl"
              >
                Yang diterima lembaga pembiayaan
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="measure text-ink-2 text-sm leading-relaxed sm:text-base">
                Setiap berkas menampilkan periode ringkasan 6 bulan, rata-rata
                pendapatan bersih, sumber platform, status verifikasi, dan batas
                waktu persetujuan pekerja.
              </p>
            </div>
          </div>

          <Reveal>
            <Card className="border-border-strong bg-surface shadow-e2 overflow-x-auto rounded-[24px] p-0">
              <table className="w-full border-collapse text-left text-sm">
                <caption className="sr-only">
                  Daftar contoh pemohon pembiayaan dengan nama tersamar
                </caption>
                <thead className="border-border border-b">
                  <tr>
                    <th className="text-ink-2 px-5 py-3.5 text-xs font-medium">
                      Pemohon
                    </th>
                    <th className="text-ink-2 px-5 py-3.5 text-xs font-medium">
                      Kota
                    </th>
                    <th className="text-ink-2 px-5 py-3.5 text-xs font-medium">
                      Jenis pembiayaan
                    </th>
                    <th className="text-ink-2 px-5 py-3.5 text-xs font-medium">
                      Periode
                    </th>
                    <th className="text-ink-2 px-5 py-3.5 text-right text-xs font-medium">
                      Rata-rata bersih
                    </th>
                    <th className="text-ink-2 px-5 py-3.5 text-xs font-medium">
                      Status
                    </th>
                    <th className="text-ink-2 px-5 py-3.5 text-xs font-medium">
                      Batas akses
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-border divide-y">
                  {contohPemohon.map((pemohon) => {
                    const rata = Math.round(
                      rataRata(pemohon.bersihPerBulan.map((b) => b.bersih))
                    );
                    return (
                      <tr key={pemohon.id}>
                        <td className="text-ink px-5 py-4 font-medium whitespace-nowrap">
                          {pemohon.namaSamar}
                        </td>
                        <td className="text-ink-2 px-5 py-4 whitespace-nowrap">
                          {pemohon.kota}
                        </td>
                        <td className="text-ink-2 px-5 py-4 whitespace-nowrap">
                          {pemohon.jenisPembiayaan}
                        </td>
                        <td className="text-ink-2 px-5 py-4 whitespace-nowrap">
                          {formatRentangBulan(
                            pemohon.periodeMulai,
                            pemohon.periodeSelesai
                          )}
                        </td>
                        <td className="text-ink px-5 py-4 text-right font-mono whitespace-nowrap tabular-nums">
                          {formatRupiah(rata)}
                        </td>
                        <td className="px-5 py-4 whitespace-nowrap">
                          <StatusBadge status={pemohon.status} />
                        </td>
                        <td className="text-ink-2 px-5 py-4 whitespace-nowrap">
                          {formatTanggal(pemohon.batasAkses)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </Card>
          </Reveal>

          <Reveal delayMs={100}>
            <div className="border-border-strong bg-surface-sunk flex flex-col gap-4 rounded-[20px] border p-5 sm:flex-row sm:items-start sm:p-6">
              <div className="bg-primary text-accent inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px]">
                <ShieldCheck aria-hidden="true" size={18} strokeWidth={1.5} />
              </div>
              <div className="space-y-1">
                <h3 className="tracking-heading text-ink text-lg font-medium">
                  Jaminan persetujuan pekerja
                </h3>
                <p className="measure text-ink-2 text-sm leading-relaxed">
                  Lembaga pembiayaan hanya dapat membuka laporan setelah pekerja
                  membuat tautan persetujuan khusus untuk lembaga terkait
                  (seperti Bank Contoh pada data simulasi). Pekerja dapat
                  mencabut akses kapan saja dan akses akan terhenti seketika.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Potongan miring kembali ke tema gelap Deep Emerald */}
      <div data-theme="luxury-light" className="bg-bg">
        <svg
          aria-hidden="true"
          data-theme="luxury-dark"
          viewBox="0 0 1440 48"
          preserveAspectRatio="none"
          className="text-bg block h-9 w-full sm:h-12"
        >
          <polygon points="0,48 1440,0 1440,48" fill="currentColor" />
        </svg>
      </div>
    </>
  );
}
