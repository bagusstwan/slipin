import type { Metadata } from "next";
import { Button, Card, StatusBadge } from "@/components/ui";
import { DAFTAR_PEMOHON } from "@/data";
import { formatRentangBulan, formatRupiah, formatTanggal } from "@/lib/format";
import { rataRata } from "@/lib/income";

export const metadata: Metadata = {
  title: "Untuk Lembaga Pembiayaan — Slipin",
  description:
    "Informasi laporan pendapatan bersih pekerja gig yang dibuka atas persetujuan pekerja, model kerja sama, serta batasan prototype Slipin.",
};

export default function UntukPembiayaanPage() {
  const contohPemohon = DAFTAR_PEMOHON.slice(0, 4);

  return (
    <div>
      {/* Header halaman */}
      <section className="border-border bg-surface border-b py-12 sm:py-16">
        <div className="mx-auto max-w-[1200px] space-y-6 px-4 sm:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-ink-3 text-sm font-medium">
              Untuk lembaga pembiayaan
            </p>
            <h1 className="tracking-heading text-ink font-serif text-3xl font-medium sm:text-4xl lg:text-5xl">
              Ringkasan penghasilan bersih pekerja gig dengan izin langsung
              pemilik data.
            </h1>
            <p className="measure text-ink-2 text-base">
              Slipin merangkum pendapatan dari berbagai platform dan mengurangi
              biaya operasional sehingga petugas pembiayaan menilai kemampuan
              bayar berdasarkan angka bersih, bukan omzet kotor.
            </p>
          </div>
          <div>
            <Button href="/pembiayaan" variant="primary" size="lg">
              Buka portal contoh
            </Button>
          </div>
        </div>
      </section>

      {/* Tabel pemohon contoh yang diterima lembaga */}
      <section
        aria-labelledby="heading-yang-diterima"
        className="py-14 sm:py-16"
      >
        <div className="mx-auto max-w-[1200px] space-y-8 px-4 sm:px-8">
          <div className="max-w-2xl space-y-2">
            <h2
              id="heading-yang-diterima"
              className="tracking-heading text-ink text-2xl font-medium sm:text-3xl"
            >
              Yang diterima lembaga pembiayaan
            </h2>
            <p className="measure text-ink-2 text-sm sm:text-base">
              Setiap berkas menampilkan periode ringkasan 6 bulan, rata-rata
              pendapatan bersih, sumber platform, status verifikasi, dan batas
              waktu persetujuan pekerja.
            </p>
          </div>

          <Card className="overflow-x-auto p-0">
            <table className="w-full border-collapse text-left text-sm">
              <caption className="sr-only">
                Daftar contoh pemohon pembiayaan dengan nama tersamar
              </caption>
              <thead className="bg-surface-sunk border-border border-b">
                <tr>
                  <th className="text-ink-2 px-4 py-3 text-xs font-medium">
                    Pemohon
                  </th>
                  <th className="text-ink-2 px-4 py-3 text-xs font-medium">
                    Kota
                  </th>
                  <th className="text-ink-2 px-4 py-3 text-xs font-medium">
                    Jenis pembiayaan
                  </th>
                  <th className="text-ink-2 px-4 py-3 text-xs font-medium">
                    Periode
                  </th>
                  <th className="text-ink-2 px-4 py-3 text-right text-xs font-medium">
                    Rata-rata bersih
                  </th>
                  <th className="text-ink-2 px-4 py-3 text-xs font-medium">
                    Status
                  </th>
                  <th className="text-ink-2 px-4 py-3 text-xs font-medium">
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
                      <td className="text-ink px-4 py-3 font-medium whitespace-nowrap">
                        {pemohon.namaSamar}
                      </td>
                      <td className="text-ink-2 px-4 py-3 whitespace-nowrap">
                        {pemohon.kota}
                      </td>
                      <td className="text-ink-2 px-4 py-3 whitespace-nowrap">
                        {pemohon.jenisPembiayaan}
                      </td>
                      <td className="text-ink-2 px-4 py-3 whitespace-nowrap">
                        {formatRentangBulan(
                          pemohon.periodeMulai,
                          pemohon.periodeSelesai
                        )}
                      </td>
                      <td className="text-ink px-4 py-3 text-right font-mono whitespace-nowrap tabular-nums">
                        {formatRupiah(rata)}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <StatusBadge status={pemohon.status} />
                      </td>
                      <td className="text-ink-2 px-4 py-3 whitespace-nowrap">
                        {formatTanggal(pemohon.batasAkses)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </Card>

          <Card title="Jaminan persetujuan pekerja">
            <p className="measure text-ink-2 text-sm">
              Lembaga pembiayaan hanya dapat membuka laporan setelah pekerja
              membuat tautan persetujuan khusus untuk lembaga terkait (seperti
              Bank Contoh pada data simulasi). Pekerja dapat mencabut akses
              kapan saja dan akses akan terhenti seketika.
            </p>
          </Card>
        </div>
      </section>

      {/* Model kerja sama (tanpa nominal harga) */}
      <section
        id="model-kerja-sama"
        data-test="model-kerja-sama"
        aria-labelledby="heading-model-kerja-sama"
        className="border-border bg-surface scroll-mt-20 border-y py-14 sm:py-16"
      >
        <div className="mx-auto max-w-[1200px] space-y-6 px-4 sm:px-8">
          <div className="max-w-2xl space-y-2">
            <h2
              id="heading-model-kerja-sama"
              className="tracking-heading text-ink text-2xl font-medium sm:text-3xl"
            >
              Model kerja sama
            </h2>
            <p className="measure text-ink-2 text-sm sm:text-base">
              Pekerja memakai Slipin secara gratis. Pendapatan layanan berasal
              dari lembaga pembiayaan melalui dua skema yang besaran biayanya
              ditetapkan pada tahap uji coba dengan mitra.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Card title="1. Biaya per laporan terverifikasi">
              <p className="text-ink-2 text-sm">
                Dikenakan hanya ketika laporan terverifikasi dibuka oleh lembaga
                dengan persetujuan aktif dari pekerja. Besaran ditetapkan pada
                tahap uji coba dengan mitra.
              </p>
            </Card>
            <Card title="2. Langganan portal untuk volume tinggi">
              <p className="text-ink-2 text-sm">
                Skema akses portal bagi lembaga yang meninjau banyak pemohon
                setiap bulan. Besaran ditetapkan pada tahap uji coba dengan
                mitra.
              </p>
            </Card>
          </div>

          <Card className="bg-bg">
            <p
              data-test="ethical-stance"
              className="measure text-ink text-sm font-medium"
            >
              Slipin menampilkan pendapatan bersih dan kapasitas cicilan aman;
              bukan perantara pinjaman dan tidak menerima komisi dari pinjaman
              yang disetujui.
            </p>
          </Card>
        </div>
      </section>

      {/* Batasan prototype */}
      <section aria-labelledby="heading-batasan" className="py-14 sm:py-16">
        <div className="mx-auto max-w-[1200px] space-y-6 px-4 sm:px-8">
          <div className="max-w-2xl space-y-2">
            <h2
              id="heading-batasan"
              className="tracking-heading text-ink text-2xl font-medium sm:text-3xl"
            >
              Batasan prototype
            </h2>
            <p className="measure text-ink-2 text-sm sm:text-base">
              Prototype ini disusun untuk keperluan tugas kuliah Teknopreneur.
              Belum ada kemitraan dengan bank atau lembaga pembiayaan sungguhan,
              dan seluruh data berasal dari unggahan pekerja (bukan koneksi API
              ke Gojek, Grab, atau platform lain).
            </p>
          </div>

          <div>
            <Button href="/pembiayaan" variant="primary" size="lg">
              Buka portal contoh
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
