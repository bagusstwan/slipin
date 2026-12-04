import { ArrowDown, ArrowRight, ChevronDown, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ProofBar,
  ReportPreview,
  StaticApprovalPreview,
  StaticDropzonePreview,
} from "@/components/marketing";
import { Badge, Button, Card, StatusBadge } from "@/components/ui";
import { CountUpText, Reveal } from "@/components/motion";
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
      {/* Blok 1-2: Hero dengan latar gradien satu hue & motif geometris SVG */}
      <section className="from-bg via-bg to-surface-sunk relative overflow-x-clip bg-gradient-to-b">
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 640"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          className="text-accent/35 pointer-events-none absolute inset-0 h-full w-full"
        >
          <path
            d="M780 -40C780 180 940 340 1180 340"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="6 6"
          />
          <circle
            cx="1060"
            cy="180"
            r="240"
            stroke="currentColor"
            strokeWidth="1"
            strokeOpacity="0.45"
          />
          <circle
            cx="1060"
            cy="180"
            r="140"
            stroke="currentColor"
            strokeWidth="1"
            strokeOpacity="0.35"
          />
          <line
            x1="0"
            y1="520"
            x2="1200"
            y2="520"
            stroke="currentColor"
            strokeWidth="1"
            strokeOpacity="0.3"
          />
        </svg>

        <div className="relative mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-10 px-4 py-14 sm:px-8 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:py-28">
          <div className="reveal-up space-y-6 lg:col-span-6">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="hero-hairline-draw bg-accent inline-block h-px w-10"
              />
              <p className="text-ink-2 text-sm font-medium">
                Untuk pengemudi dan kurir multi-platform
              </p>
            </div>

            <h1 className="tracking-heading text-ink font-serif text-4xl font-semibold sm:text-5xl">
              <span className="block overflow-hidden pb-1">
                <span className="hero-line block">Penghasilan Anda nyata.</span>
              </span>{" "}
              <span className="block overflow-hidden pb-1">
                <span className="hero-line-delay block">
                  Buktikan dengan satu laporan.
                </span>
              </span>
            </h1>

            <p className="measure text-ink-2 text-base leading-relaxed sm:text-lg">
              Gabungkan catatan pendapatan dari semua platform, kurangi biaya
              operasional, dan bagikan laporan bersih Anda hanya dengan
              persetujuan Anda.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button href="/sign-in" variant="primary" size="lg">
                Coba prototype
              </Button>
              <Link
                href="#how-it-works"
                className="link-luxury text-primary hover:text-accent-ink inline-flex min-h-11 items-center gap-1.5 text-sm font-medium"
              >
                <span>Lihat contoh laporan</span>
                <ArrowDown aria-hidden="true" size={16} strokeWidth={1.5} />
              </Link>
            </div>

            <div className="pt-4">
              <span
                aria-hidden="true"
                className="hero-hairline-draw bg-border block h-px w-full"
              />
              <p className="text-ink-3 pt-4 text-xs">
                Gratis untuk pekerja · Data contoh periode Jun-Nov 2026
              </p>
            </div>
          </div>

          <div className="reveal-up-delay lg:col-span-6 lg:-mr-4">
            <ReportPreview />
          </div>
        </div>
      </section>

      {/* Blok 3: Bilah bukti angka */}
      <ProofBar />

      {/* Blok 4: Cara kerja (ritme bervariasi dalam 3 langkah) */}
      <section
        id="how-it-works"
        aria-labelledby="heading-cara-kerja"
        className="scroll-mt-20 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <h2
                id="heading-cara-kerja"
                className="tracking-heading text-ink font-serif text-3xl font-medium sm:text-4xl"
              >
                Cara kerja dalam tiga langkah
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="measure text-ink-2 text-sm sm:text-base">
                Slipin tidak terhubung ke Gojek, Grab, atau platform lain. Semua
                ringkasan berasal dari tangkapan layar yang Anda unggah dan
                periksa sendiri.
              </p>
            </div>
          </div>

          <ol className="mt-12 space-y-12">
            <li className="border-border border-t pt-10">
              <Reveal
                delayMs={0}
                className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10"
              >
                <div className="space-y-3 lg:col-span-5">
                  <div className="flex items-baseline gap-3">
                    <span className="text-primary font-serif text-3xl font-medium tabular-nums">
                      01
                    </span>
                    <span className="text-ink-3 font-mono text-xs font-medium">
                      Langkah 1
                    </span>
                  </div>
                  <h3 className="text-ink text-xl font-medium">Unggah</h3>
                  <p className="measure text-ink-2 text-sm leading-relaxed">
                    Foto atau pilih tangkapan layar rekap mingguan dari aplikasi
                    yang Anda gunakan (JPG, PNG, atau PDF hingga 10 MB).
                  </p>
                </div>
                <div className="lg:col-span-7">
                  <StaticDropzonePreview />
                </div>
              </Reveal>
            </li>

            <li className="border-border border-t pt-10">
              <Reveal
                delayMs={90}
                className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10"
              >
                <div className="space-y-3 lg:order-2 lg:col-span-4">
                  <div className="flex items-baseline gap-3">
                    <span className="text-accent-ink font-serif text-3xl font-medium tabular-nums">
                      02
                    </span>
                    <span className="text-ink-3 font-mono text-xs font-medium">
                      Langkah 2
                    </span>
                  </div>
                  <h3 className="text-ink text-xl font-medium">Rapikan</h3>
                  <p className="measure text-ink-2 text-sm leading-relaxed">
                    Periksa angka yang terbaca dan kurangi biaya bensin, servis,
                    serta cicilan kendaraan agar terlihat penghasilan bersih
                    Anda.
                  </p>
                </div>
                <div className="lg:order-1 lg:col-span-8">
                  <Card className="shadow-e1 overflow-x-auto p-0">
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
              </Reveal>
            </li>

            <li className="border-border border-t pt-10">
              <Reveal
                delayMs={180}
                className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10"
              >
                <div className="space-y-3 lg:col-span-5">
                  <div className="flex items-baseline gap-3">
                    <span className="text-primary font-serif text-3xl font-medium tabular-nums">
                      03
                    </span>
                    <span className="text-ink-3 font-mono text-xs font-medium">
                      Langkah 3
                    </span>
                  </div>
                  <h3 className="text-ink text-xl font-medium">
                    Bagikan dengan izin
                  </h3>
                  <p className="measure text-ink-2 text-sm leading-relaxed">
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
              </Reveal>
            </li>
          </ol>
        </div>
      </section>

      {/* Blok 5: Pendapatan bersih, bukan kotor (selisih menonjol) */}
      <section
        aria-labelledby="heading-bersih-kotor"
        className="border-border bg-surface-sunk border-y py-16 sm:py-20"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
          <div className="max-w-2xl space-y-2">
            <h2
              id="heading-bersih-kotor"
              className="tracking-heading text-ink font-serif text-3xl font-medium sm:text-4xl"
            >
              Pendapatan bersih, bukan kotor
            </h2>
            <p className="measure text-ink-2 text-sm sm:text-base">
              Perbandingan contoh bulan {formatBulan(pendapatanNov.bulan)} pada
              data pekerja contoh sebelum dan sesudah dikurangi biaya kerja.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12 md:items-stretch">
            <Card
              as="h3"
              title="Yang terlihat di aplikasi platform"
              className="flex flex-col justify-between md:col-span-5"
            >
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
              <div className="border-border bg-bg mt-6 flex flex-wrap items-center justify-between gap-3 rounded-md border px-4 py-3.5">
                <span className="text-ink text-sm font-medium">
                  Total kotor {formatBulan(pendapatanNov.bulan)}
                </span>
                <CountUpText
                  data-test="nov-kotor"
                  value={kotorNov}
                  format="rupiah"
                  className="text-ink font-mono text-xl font-medium whitespace-nowrap"
                />
              </div>
            </Card>

            <Card
              as="h3"
              title="Yang benar-benar Anda bawa pulang"
              className="border-border-strong shadow-e2 flex flex-col justify-between md:col-span-7"
            >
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

              <div className="mt-5 space-y-3">
                <div className="bg-danger-soft border-danger/25 flex flex-wrap items-center justify-between gap-2 rounded-md border px-4 py-3">
                  <div>
                    <p className="text-ink text-sm font-medium">
                      Selisih biaya operasional
                    </p>
                    <p className="text-ink-2 text-xs">
                      Terpotong sebelum masuk tabungan atau cicilan
                    </p>
                  </div>
                  <CountUpText
                    data-test="nov-selisih"
                    value={selisihNov}
                    format="rupiah"
                    prefix="-"
                    className="text-danger font-mono text-lg font-medium whitespace-nowrap sm:text-xl"
                  />
                </div>

                <div className="bg-primary-soft border-primary/25 flex flex-wrap items-center justify-between gap-2 rounded-md border px-4 py-4">
                  <span className="text-ink text-sm font-medium">
                    Bersih {formatBulan(pendapatanNov.bulan)} (
                    {formatRupiah(kotorNov)} - {formatRupiah(jumlahBiayaNov)})
                  </span>
                  <CountUpText
                    data-test="nov-bersih"
                    value={bersihNov}
                    format="rupiah"
                    className="text-primary font-mono text-2xl font-medium whitespace-nowrap"
                  />
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Blok 6: Untuk pemberi pembiayaan */}
      <section aria-labelledby="heading-pembiayaan" className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:items-start">
          <div className="space-y-5 lg:col-span-5">
            <h2
              id="heading-pembiayaan"
              className="tracking-heading text-ink font-serif text-3xl font-medium sm:text-4xl"
            >
              Untuk pemberi pembiayaan
            </h2>
            <p className="measure text-ink-2 text-sm leading-relaxed sm:text-base">
              Pekerja memakai Slipin gratis. Pendapatan berasal dari lembaga
              pembiayaan lewat biaya per laporan terverifikasi yang dibuka atas
              persetujuan pekerja atau langganan portal, dengan besaran
              ditetapkan pada tahap uji coba dengan mitra.
            </p>
            <div className="bg-accent-soft border-border rounded-md border p-4">
              <p className="measure text-ink text-sm font-medium">
                Slipin menampilkan pendapatan bersih dan kapasitas cicilan aman;
                bukan perantara pinjaman dan tidak menerima komisi dari pinjaman
                yang disetujui.
              </p>
            </div>
            <div>
              <Link
                href="/for-lenders"
                className="link-luxury text-primary hover:text-accent-ink inline-flex min-h-11 items-center gap-1.5 text-sm font-medium"
              >
                <span>Lihat penjelasan untuk lembaga pembiayaan</span>
                <ArrowRight aria-hidden="true" size={16} strokeWidth={1.5} />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Card className="shadow-e1 overflow-x-auto p-0">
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
                    <td className="text-ink px-4 py-3.5 font-medium">
                      Ringkasan 6 bulan
                    </td>
                    <td className="text-ink-2 px-4 py-3.5 font-mono tabular-nums">
                      Rata-rata bersih {formatRupiah(rataBersih)} / bulan (
                      {pemohonContoh.sumberData.length} platform)
                    </td>
                  </tr>
                  <tr>
                    <td className="text-ink px-4 py-3.5 font-medium">
                      Konsistensi pendapatan
                    </td>
                    <td className="text-ink-2 px-4 py-3.5">
                      {KONSISTENSI_PEKERJA.label} ({KONSISTENSI_PEKERJA.nilai}
                      /100) — {KONSISTENSI_PEKERJA.penjelasan}
                    </td>
                  </tr>
                  <tr>
                    <td className="text-ink px-4 py-3.5 font-medium">
                      Status verifikasi
                    </td>
                    <td className="px-4 py-3.5">
                      <StatusBadge status={pemohonContoh.status} />
                    </td>
                  </tr>
                  <tr>
                    <td className="text-ink px-4 py-3.5 font-medium">
                      Jaminan persetujuan
                    </td>
                    <td className="text-ink-2 px-4 py-3.5">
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
        id="security"
        aria-labelledby="heading-keamanan"
        className="border-border bg-surface scroll-mt-20 border-t py-16 sm:py-24"
      >
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 px-4 sm:px-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <div className="bg-accent-soft border-accent/35 text-accent-ink inline-flex h-11 w-11 items-center justify-center rounded-md border">
              <ShieldCheck aria-hidden="true" size={20} strokeWidth={1.5} />
            </div>
            <h2
              id="heading-keamanan"
              className="tracking-heading text-ink font-serif text-3xl font-medium"
            >
              Keamanan dan kendali penuh di tangan Anda
            </h2>
            <p className="measure text-ink-2 text-sm leading-relaxed sm:text-base">
              Data penghasilan adalah catatan pribadi pekerja. Lembaga hanya
              melihat apa yang Anda izinkan.
            </p>
          </div>

          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
            {KEAMANAN_BUTIR.map((butir, idx) => (
              <li
                key={butir.judul}
                className="border-border bg-bg rounded-md border p-5"
              >
                <Reveal
                  delayMs={idx * 90}
                  className="flex h-full flex-col justify-between gap-3"
                >
                  <span className="text-accent-ink font-mono text-xs font-medium">
                    0{idx + 1}
                  </span>
                  <div className="space-y-1.5">
                    <p className="text-ink text-base font-medium">
                      {butir.judul}
                    </p>
                    <p className="text-ink-2 text-sm leading-relaxed">
                      {butir.penjelasan}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Blok 8: FAQ */}
      <section
        aria-labelledby="heading-faq"
        data-test="faq-section"
        className="border-border border-t py-16 sm:py-20"
      >
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 px-4 sm:px-8 lg:grid-cols-12">
          <div className="space-y-2 lg:col-span-4">
            <h2
              id="heading-faq"
              className="tracking-heading text-ink font-serif text-3xl font-medium"
            >
              Pertanyaan yang sering diajukan
            </h2>
            <p className="measure text-ink-2 text-sm sm:text-base">
              Penjelasan langsung tentang cara kerja, batasan prototype, dan
              perlindungan data Anda.
            </p>
          </div>

          <div className="border-border bg-surface shadow-e1 divide-border divide-y rounded-lg border px-5 sm:px-6 lg:col-span-8">
            {FAQ_ITEMS.map((item) => (
              <details key={item.pertanyaan} className="group">
                <summary className="text-ink duration-fast ease-standard hover:text-primary flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-4 text-base font-medium transition-colors">
                  <span>{item.pertanyaan}</span>
                  <ChevronDown
                    aria-hidden="true"
                    size={16}
                    strokeWidth={1.5}
                    className="text-ink-2 duration-fast ease-standard shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none"
                  />
                </summary>
                <p className="measure text-ink-2 pb-4 text-sm leading-relaxed">
                  {item.jawaban}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Blok 9: CTA penutup dengan latar beraksen satu hue & SVG geometris */}
      <section
        aria-labelledby="heading-cta-penutup"
        className="from-primary to-primary-hover border-accent/40 relative overflow-hidden border-t bg-gradient-to-br text-white"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 320"
          fill="none"
          className="text-accent/25 pointer-events-none absolute inset-0 h-full w-full"
        >
          <circle
            cx="1040"
            cy="160"
            r="210"
            stroke="currentColor"
            strokeWidth="1"
          />
          <circle
            cx="1040"
            cy="160"
            r="130"
            stroke="currentColor"
            strokeWidth="1"
          />
          <line
            x1="0"
            y1="260"
            x2="1200"
            y2="60"
            stroke="currentColor"
            strokeWidth="1"
          />
        </svg>

        <div className="relative mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-4 py-16 sm:px-8 sm:py-20 md:flex-row md:items-center">
          <div className="space-y-2">
            <h2
              id="heading-cta-penutup"
              className="tracking-heading font-serif text-3xl font-medium text-white sm:text-4xl"
            >
              Susun laporan pendapatan bersih Anda dalam lima menit.
            </h2>
            <p className="measure text-accent-soft text-sm sm:text-base">
              Coba alur prototype dengan nomor ponsel simulasi dan data contoh
              Jun-Nov 2026.
            </p>
          </div>
          <Link
            href="/sign-in"
            className="btn-luxury-sheen border-accent/60 bg-surface text-primary hover:bg-accent-soft shadow-e1 duration-fast ease-standard inline-flex h-12 shrink-0 items-center justify-center rounded-md border px-6 text-base font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Coba prototype
          </Link>
        </div>
      </section>
    </div>
  );
}
