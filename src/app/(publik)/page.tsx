import { ChevronDown } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ProofBar,
  ReportPreview,
  StaticApprovalPreview,
  StaticDropzonePreview,
} from "@/components/marketing";
import { Badge, Button, Card, StatusBadge } from "@/components/ui";
import {
  BIAYA_BULANAN,
  DAFTAR_PEMOHON,
  DAFTAR_PIHAK_AKSES,
  HASIL_BACA_OCR,
  KONSISTENSI_PEKERJA,
  PENDAPATAN_BULANAN,
} from "@/data";
import { formatBulan, formatRupiah, formatTanggal } from "@/lib/format";
import { hitungBersih, hitungKotor, rataRata, totalBiaya } from "@/lib/income";

export const metadata: Metadata = {
  title: "Slipin — Laporan pendapatan bersih terverifikasi untuk pekerja gig",
  description:
    "Gabungkan rekap pendapatan dari semua platform, hitung pendapatan bersih setelah biaya operasional, dan bagikan laporan hanya dengan persetujuan Anda.",
};

const KEAMANAN_BUTIR = [
  {
    judul: "Persetujuan per pihak",
    penjelasan:
      "Pemberi pembiayaan hanya dapat membuka laporan setelah Anda menyetujui lembaga dan cakupan datanya.",
  },
  {
    judul: "Bisa dicabut kapan saja",
    penjelasan:
      "Penghentian akses dari menu Privasi berlaku seketika sehingga tautan tidak lagi menampilkan data Anda.",
  },
  {
    judul: "Tautan berlaku 7 hari",
    penjelasan:
      "Setiap tautan bagikan memiliki masa berlaku bawaan singkat agar data tidak terbuka terus-menerus.",
  },
  {
    judul: "Hapus data kapan saja",
    penjelasan:
      "Anda dapat menghapus unggahan dan catatan biaya operasional kapan pun dibutuhkan.",
  },
] as const;

const FAQ_ITEMS = [
  {
    pertanyaan: "Apakah Slipin terhubung ke Gojek?",
    jawaban:
      "Tidak. Slipin tidak terhubung ke Gojek, Grab, Maxim, atau sistem platform mana pun. Seluruh ringkasan berasal dari tangkapan layar yang Anda unggah sendiri.",
  },
  {
    pertanyaan: "Apakah laporan ini sudah diterima bank?",
    jawaban:
      "Belum. Prototype ini dibuat untuk tugas kuliah dan belum memiliki kemitraan dengan bank atau lembaga pembiayaan mana pun. Nama Bank Contoh hanya dipakai sebagai ilustrasi.",
  },
  {
    pertanyaan: "Siapa yang membayar Slipin?",
    jawaban:
      "Pekerja memakai Slipin secara gratis. Lembaga pembiayaan membayar biaya per laporan terverifikasi yang dibuka atas persetujuan pekerja atau langganan portal, dengan besaran ditetapkan pada tahap uji coba dengan mitra.",
  },
  {
    pertanyaan: "Seberapa akurat pembacaan tangkapan layar?",
    jawaban:
      "Di prototype ini pembacaan masih disimulasikan dengan data contoh. Pada produk penuh, setiap angka yang terbaca dapat Anda periksa dan koreksi terlebih dahulu sebelum disimpan.",
  },
  {
    pertanyaan: "Bagaimana saya mencabut akses bank?",
    jawaban:
      "Anda dapat membuka halaman Privasi lalu menghentikan izin akses untuk lembaga terkait. Pencabutan berlaku seketika sehingga tautan tidak lagi menampilkan laporan Anda.",
  },
  {
    pertanyaan: "Apakah Slipin mendorong saya berutang?",
    jawaban:
      "Tidak. Slipin menampilkan pendapatan bersih serta batas kapasitas cicilan aman (maksimal 30% dari rata-rata bersih), tanpa tombol ajukan pinjaman dan tanpa komisi dari pinjaman yang disetujui.",
  },
] as const;

export default function LandingPage() {
  const pendapatanNov = PENDAPATAN_BULANAN[PENDAPATAN_BULANAN.length - 1];
  const biayaNov = BIAYA_BULANAN[BIAYA_BULANAN.length - 1];
  const kotorNov = hitungKotor(pendapatanNov);
  const jumlahBiayaNov = totalBiaya(biayaNov);
  const bersihNov = hitungBersih(pendapatanNov, biayaNov);
  const selisihNov = kotorNov - bersihNov;

  const bersihSemuaBulan = PENDAPATAN_BULANAN.map((p, index) =>
    hitungBersih(p, BIAYA_BULANAN[index])
  );
  const rataBersih = Math.round(rataRata(bersihSemuaBulan));
  const pemohonContoh = DAFTAR_PEMOHON[0];
  const aksesContoh = DAFTAR_PIHAK_AKSES[0];
  const ocrContoh = HASIL_BACA_OCR.slice(0, 3);

  const rincianBiayaNov = [
    { label: "Bensin", nilai: biayaNov.bensin },
    { label: "Cicilan kendaraan", nilai: biayaNov.cicilanKendaraan },
    { label: "Servis", nilai: biayaNov.servis },
    { label: "Parkir dan tol", nilai: biayaNov.parkirTol },
    { label: "Pulsa dan paket data", nilai: biayaNov.pulsa },
    { label: "Lainnya", nilai: biayaNov.lainnya },
  ] as const;

  return (
    <div>
      {/* Blok 1-2: Hero */}
      <section className="overflow-x-clip">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-10 px-4 py-12 sm:px-8 lg:grid-cols-12 lg:py-16">
          <div className="space-y-6 lg:col-span-6">
            <h1 className="tracking-heading text-ink font-serif text-4xl font-medium sm:text-5xl">
              Penghasilan Anda nyata. Buktikan dengan satu laporan.
            </h1>
            <p className="measure text-ink-2 text-base">
              Gabungkan catatan pendapatan dari semua platform, kurangi biaya
              operasional, dan bagikan laporan bersih Anda hanya dengan
              persetujuan Anda.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button href="/masuk" variant="primary" size="lg">
                Coba prototype
              </Button>
              <Link
                href="#cara-kerja"
                className="text-primary hover:text-primary-hover inline-flex min-h-11 items-center text-sm font-medium underline underline-offset-4"
              >
                Lihat contoh laporan
              </Link>
            </div>
          </div>

          <div className="overflow-hidden lg:col-span-6 lg:-mr-8">
            <ReportPreview />
          </div>
        </div>
      </section>

      {/* Blok 3: Bilah bukti angka */}
      <ProofBar />

      {/* Blok 4: Cara kerja (timeline vertikal 3 langkah) */}
      <section
        id="cara-kerja"
        aria-labelledby="heading-cara-kerja"
        className="scroll-mt-20 py-14 sm:py-16"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
          <div className="max-w-2xl">
            <h2
              id="heading-cara-kerja"
              className="tracking-heading text-ink text-2xl font-medium sm:text-3xl"
            >
              Cara kerja dalam tiga langkah
            </h2>
            <p className="measure text-ink-2 mt-2 text-sm sm:text-base">
              Slipin tidak terhubung ke Gojek, Grab, atau platform lain. Semua
              ringkasan berasal dari tangkapan layar yang Anda unggah dan
              periksa sendiri.
            </p>
          </div>

          <ol className="mt-10 space-y-10">
            <li className="border-border grid grid-cols-1 items-start gap-6 border-t pt-8 lg:grid-cols-12">
              <div className="space-y-2 lg:col-span-5">
                <p className="text-ink-3 font-mono text-xs font-medium">
                  Langkah 1
                </p>
                <h3 className="text-ink text-xl font-medium">Unggah</h3>
                <p className="measure text-ink-2 text-sm">
                  Foto atau pilih tangkapan layar rekap mingguan dari aplikasi
                  yang Anda gunakan (JPG, PNG, atau PDF hingga 10 MB).
                </p>
              </div>
              <div className="lg:col-span-7">
                <StaticDropzonePreview />
              </div>
            </li>

            <li className="border-border grid grid-cols-1 items-start gap-6 border-t pt-8 lg:grid-cols-12">
              <div className="space-y-2 lg:col-span-5">
                <p className="text-ink-3 font-mono text-xs font-medium">
                  Langkah 2
                </p>
                <h3 className="text-ink text-xl font-medium">Rapikan</h3>
                <p className="measure text-ink-2 text-sm">
                  Periksa angka yang terbaca dan kurangi biaya bensin, servis,
                  serta cicilan kendaraan agar terlihat penghasilan bersih Anda.
                </p>
              </div>
              <div className="lg:col-span-7">
                <Card className="overflow-x-auto p-0">
                  <table className="w-full border-collapse text-left text-sm">
                    <caption className="sr-only">
                      Contoh hasil baca tangkapan layar
                    </caption>
                    <thead className="bg-surface-sunk border-border border-b">
                      <tr>
                        <th className="text-ink-2 px-4 py-3 text-xs font-medium">
                          Tanggal
                        </th>
                        <th className="text-ink-2 px-4 py-3 text-xs font-medium">
                          Platform
                        </th>
                        <th className="text-ink-2 px-4 py-3 text-right text-xs font-medium">
                          Jumlah
                        </th>
                        <th className="text-ink-2 px-4 py-3 text-xs font-medium">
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
                          <td className="text-ink px-4 py-3 whitespace-nowrap">
                            {formatTanggal(baris.tanggal)}
                          </td>
                          <td className="text-ink px-4 py-3 capitalize">
                            {baris.platform}
                          </td>
                          <td className="text-ink px-4 py-3 text-right font-mono whitespace-nowrap tabular-nums">
                            {formatRupiah(baris.jumlah)}
                          </td>
                          <td className="px-4 py-3">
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
            </li>

            <li className="border-border grid grid-cols-1 items-start gap-6 border-t pt-8 lg:grid-cols-12">
              <div className="space-y-2 lg:col-span-5">
                <p className="text-ink-3 font-mono text-xs font-medium">
                  Langkah 3
                </p>
                <h3 className="text-ink text-xl font-medium">
                  Bagikan dengan izin
                </h3>
                <p className="measure text-ink-2 text-sm">
                  Kirim tautan baca-saja ke lembaga pembiayaan seperti Bank
                  Contoh hanya setelah Anda menentukan masa berlakunya.
                </p>
              </div>
              <div className="lg:col-span-7">
                <StaticApprovalPreview
                  lembaga={aksesContoh.lembaga}
                  dataDilihat={aksesContoh.dataDilihat}
                  masaBerlaku={aksesContoh.masaBerlaku}
                />
              </div>
            </li>
          </ol>
        </div>
      </section>

      {/* Blok 5: Pendapatan bersih, bukan kotor */}
      <section
        aria-labelledby="heading-bersih-kotor"
        className="border-border bg-surface border-y py-14 sm:py-16"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
          <div className="max-w-2xl">
            <h2
              id="heading-bersih-kotor"
              className="tracking-heading text-ink text-2xl font-medium sm:text-3xl"
            >
              Pendapatan bersih, bukan kotor
            </h2>
            <p className="measure text-ink-2 mt-2 text-sm sm:text-base">
              Perbandingan contoh bulan {formatBulan(pendapatanNov.bulan)} pada
              data pekerja contoh sebelum dan sesudah dikurangi biaya kerja.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <Card title="Yang terlihat di aplikasi platform">
              <ul className="divide-border divide-y text-sm">
                <li className="flex items-center justify-between py-2.5">
                  <span className="text-ink-2">Gojek</span>
                  <span className="text-ink font-mono tabular-nums">
                    {formatRupiah(pendapatanNov.gojek)}
                  </span>
                </li>
                <li className="flex items-center justify-between py-2.5">
                  <span className="text-ink-2">Grab</span>
                  <span className="text-ink font-mono tabular-nums">
                    {formatRupiah(pendapatanNov.grab)}
                  </span>
                </li>
                <li className="flex items-center justify-between py-2.5">
                  <span className="text-ink-2">Maxim</span>
                  <span className="text-ink font-mono tabular-nums">
                    {formatRupiah(pendapatanNov.maxim)}
                  </span>
                </li>
              </ul>
              <div className="border-border mt-4 flex items-center justify-between border-t pt-4">
                <span className="text-ink text-sm font-medium">
                  Total kotor {formatBulan(pendapatanNov.bulan)}
                </span>
                <span
                  data-test="nov-kotor"
                  className="text-ink font-mono text-xl font-medium tabular-nums"
                >
                  {formatRupiah(kotorNov)}
                </span>
              </div>
            </Card>

            <Card title="Yang benar-benar Anda bawa pulang">
              <ul className="divide-border divide-y text-sm">
                {rincianBiayaNov.map((item) => (
                  <li
                    key={item.label}
                    className="flex items-center justify-between py-2"
                  >
                    <span className="text-ink-2">{item.label}</span>
                    <span className="text-ink-2 font-mono tabular-nums">
                      -{formatRupiah(item.nilai)}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="border-border mt-4 space-y-2 border-t pt-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-ink-2">
                    Total biaya operasional (selisih)
                  </span>
                  <span
                    data-test="nov-selisih"
                    className="text-danger font-mono font-medium tabular-nums"
                  >
                    -{formatRupiah(selisihNov)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-ink text-sm font-medium">
                    Bersih {formatBulan(pendapatanNov.bulan)} (
                    {formatRupiah(kotorNov)} - {formatRupiah(jumlahBiayaNov)})
                  </span>
                  <span
                    data-test="nov-bersih"
                    className="text-primary font-mono text-xl font-medium tabular-nums"
                  >
                    {formatRupiah(bersihNov)}
                  </span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Blok 6: Untuk pemberi pembiayaan */}
      <section aria-labelledby="heading-pembiayaan" className="py-14 sm:py-16">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-8 px-4 sm:px-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <h2
              id="heading-pembiayaan"
              className="tracking-heading text-ink text-2xl font-medium sm:text-3xl"
            >
              Untuk pemberi pembiayaan
            </h2>
            <p className="measure text-ink-2 text-sm sm:text-base">
              Pekerja memakai Slipin gratis. Pendapatan berasal dari lembaga
              pembiayaan lewat biaya per laporan terverifikasi yang dibuka atas
              persetujuan pekerja atau langganan portal, dengan besaran
              ditetapkan pada tahap uji coba dengan mitra.
            </p>
            <p className="measure text-ink-2 text-sm">
              Slipin menampilkan pendapatan bersih dan kapasitas cicilan aman;
              bukan perantara pinjaman dan tidak menerima komisi dari pinjaman
              yang disetujui.
            </p>
            <div>
              <Link
                href="/untuk-pembiayaan"
                className="text-primary hover:text-primary-hover inline-flex min-h-11 items-center text-sm font-medium underline underline-offset-4"
              >
                Lihat penjelasan untuk lembaga pembiayaan
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Card className="overflow-x-auto p-0">
              <table className="w-full border-collapse text-left text-sm">
                <caption className="sr-only">
                  Ringkasan data yang diterima lembaga pembiayaan
                </caption>
                <thead className="bg-surface-sunk border-border border-b">
                  <tr>
                    <th className="text-ink-2 px-4 py-3 text-xs font-medium">
                      Komponen laporan
                    </th>
                    <th className="text-ink-2 px-4 py-3 text-xs font-medium">
                      Contoh isi
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-border divide-y">
                  <tr>
                    <td className="text-ink px-4 py-3 font-medium">
                      Ringkasan 6 bulan
                    </td>
                    <td className="text-ink-2 px-4 py-3 font-mono tabular-nums">
                      Rata-rata bersih {formatRupiah(rataBersih)} / bulan (
                      {pemohonContoh.sumberData.length} platform)
                    </td>
                  </tr>
                  <tr>
                    <td className="text-ink px-4 py-3 font-medium">
                      Konsistensi pendapatan
                    </td>
                    <td className="text-ink-2 px-4 py-3">
                      {KONSISTENSI_PEKERJA.label} ({KONSISTENSI_PEKERJA.nilai}
                      /100) — {KONSISTENSI_PEKERJA.penjelasan}
                    </td>
                  </tr>
                  <tr>
                    <td className="text-ink px-4 py-3 font-medium">
                      Status verifikasi
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={pemohonContoh.status} />
                    </td>
                  </tr>
                  <tr>
                    <td className="text-ink px-4 py-3 font-medium">
                      Jaminan persetujuan
                    </td>
                    <td className="text-ink-2 px-4 py-3">
                      Dibuka hanya dengan persetujuan pekerja untuk{" "}
                      {aksesContoh.lembaga} hingga{" "}
                      {formatTanggal(aksesContoh.masaBerlaku)}.
                    </td>
                  </tr>
                </tbody>
              </table>
            </Card>
          </div>
        </div>
      </section>

      {/* Blok 7: Keamanan dan kendali */}
      <section
        id="keamanan"
        aria-labelledby="heading-keamanan"
        className="border-border bg-surface scroll-mt-20 border-t py-14 sm:py-16"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
          <div className="max-w-2xl">
            <h2
              id="heading-keamanan"
              className="tracking-heading text-ink text-2xl font-medium sm:text-3xl"
            >
              Keamanan dan kendali penuh di tangan Anda
            </h2>
            <p className="measure text-ink-2 mt-2 text-sm sm:text-base">
              Data penghasilan adalah catatan pribadi pekerja. Lembaga hanya
              melihat apa yang Anda izinkan.
            </p>
          </div>

          <ul className="divide-border border-border mt-8 divide-y border-y">
            {KEAMANAN_BUTIR.map((butir, idx) => (
              <li
                key={butir.judul}
                className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-6"
              >
                <span className="text-ink-3 font-mono text-xs font-medium sm:col-span-1">
                  0{idx + 1}
                </span>
                <p className="text-ink text-base font-medium sm:col-span-4">
                  {butir.judul}
                </p>
                <p className="measure text-ink-2 text-sm sm:col-span-7">
                  {butir.penjelasan}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Blok 8: FAQ */}
      <section
        aria-labelledby="heading-faq"
        data-test="faq-section"
        className="border-border border-t py-14 sm:py-16"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
          <div className="max-w-2xl">
            <h2
              id="heading-faq"
              className="tracking-heading text-ink text-2xl font-medium sm:text-3xl"
            >
              Pertanyaan yang sering diajukan
            </h2>
            <p className="measure text-ink-2 mt-2 text-sm sm:text-base">
              Penjelasan langsung tentang cara kerja, batasan prototype, dan
              perlindungan data Anda.
            </p>
          </div>

          <div className="border-border mt-8 divide-y border-y">
            {FAQ_ITEMS.map((item) => (
              <details key={item.pertanyaan} className="group border-border">
                <summary className="text-ink duration-fast ease-standard hover:text-primary flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-4 text-base font-medium transition-colors">
                  <span>{item.pertanyaan}</span>
                  <ChevronDown
                    aria-hidden="true"
                    size={16}
                    strokeWidth={1.5}
                    className="text-ink-2 duration-fast ease-standard shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none"
                  />
                </summary>
                <p className="measure text-ink-2 pb-4 text-sm">
                  {item.jawaban}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Blok 9: CTA penutup */}
      <section
        aria-labelledby="heading-cta-penutup"
        className="border-border bg-surface border-t py-14 sm:py-16"
      >
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-4 sm:px-8 md:flex-row md:items-center">
          <div className="space-y-2">
            <h2
              id="heading-cta-penutup"
              className="tracking-heading text-ink font-serif text-2xl font-medium sm:text-3xl"
            >
              Susun laporan pendapatan bersih Anda dalam lima menit.
            </h2>
            <p className="measure text-ink-2 text-sm sm:text-base">
              Coba alur prototype dengan nomor ponsel simulasi dan data contoh
              Jun-Nov 2026.
            </p>
          </div>
          <Button href="/masuk" variant="primary" size="lg">
            Coba prototype
          </Button>
        </div>
      </section>
    </div>
  );
}
