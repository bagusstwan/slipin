import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/motion";
import { StatusBadge } from "@/components/ui";
import {
  BIAYA_BULANAN,
  DAFTAR_PEMOHON,
  DAFTAR_PIHAK_AKSES,
  KONSISTENSI_PEKERJA,
  PENDAPATAN_BULANAN,
} from "@/data";
import { formatRupiah, formatTanggal } from "@/lib/format";
import { hitungBersih, rataRata } from "@/lib/income";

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

export function LenderSecuritySection() {
  const bersihSemuaBulan = PENDAPATAN_BULANAN.map((p, index) =>
    hitungBersih(p, BIAYA_BULANAN[index])
  );
  const rataBersih = Math.round(rataRata(bersihSemuaBulan));
  const pemohonContoh = DAFTAR_PEMOHON[0];
  const aksesContoh = DAFTAR_PIHAK_AKSES[0];

  return (
    <>
      {/* Blok 6: Untuk pemberi pembiayaan (gelap, kontainer 1000px) */}
      <section
        aria-labelledby="heading-pembiayaan"
        className="bg-surface-sunk relative z-20 py-24 sm:py-32"
      >
        <div className="mx-auto max-w-[1000px] px-4 sm:px-8">
          <Reveal>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
              <div className="space-y-5 lg:col-span-5">
                <p className="text-accent-ink text-sm font-medium tracking-[0.03em]">
                  Untuk lembaga pembiayaan
                </p>
                <h2
                  id="heading-pembiayaan"
                  className="tracking-heading text-ink font-serif text-3xl font-medium sm:text-4xl"
                >
                  Untuk pemberi pembiayaan
                </h2>
                <p className="measure text-ink-2 text-sm leading-relaxed sm:text-base">
                  Pekerja memakai Slipin gratis. Pendapatan berasal dari lembaga
                  pembiayaan lewat biaya per laporan terverifikasi yang dibuka
                  atas persetujuan pekerja atau langganan portal, dengan besaran
                  ditetapkan pada tahap uji coba dengan mitra.
                </p>
                <div className="bg-accent-soft border-border rounded-md border p-4">
                  <p className="measure text-ink text-sm font-medium">
                    Slipin menampilkan pendapatan bersih dan kapasitas cicilan
                    aman; bukan perantara pinjaman dan tidak menerima komisi
                    dari pinjaman yang disetujui.
                  </p>
                </div>
                <div>
                  <Link
                    href="/for-lenders"
                    className="link-luxury text-accent-ink hover:text-ink inline-flex min-h-11 items-center gap-1.5 text-sm font-medium"
                  >
                    <span>Lihat penjelasan untuk lembaga pembiayaan</span>
                    <ArrowRight
                      aria-hidden="true"
                      size={16}
                      strokeWidth={1.5}
                    />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="luxury-card overflow-x-auto p-0">
                  <table className="w-full border-collapse text-left text-sm">
                    <caption className="sr-only">
                      Ringkasan data yang diterima lembaga pembiayaan
                    </caption>
                    <thead className="border-border border-b">
                      <tr>
                        <th className="text-ink-3 px-5 py-3.5 text-xs font-medium">
                          Komponen laporan
                        </th>
                        <th className="text-ink-3 px-5 py-3.5 text-xs font-medium">
                          Contoh isi
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-border divide-y">
                      <tr>
                        <td className="text-ink px-5 py-4 font-medium">
                          Ringkasan 6 bulan
                        </td>
                        <td className="text-ink-2 px-5 py-4 font-mono tabular-nums">
                          Rata-rata bersih {formatRupiah(rataBersih)} / bulan (
                          {pemohonContoh.sumberData.length} platform)
                        </td>
                      </tr>
                      <tr>
                        <td className="text-ink px-5 py-4 font-medium">
                          Konsistensi pendapatan
                        </td>
                        <td className="text-ink-2 px-5 py-4">
                          {KONSISTENSI_PEKERJA.label} (
                          {KONSISTENSI_PEKERJA.nilai}/100) —{" "}
                          {KONSISTENSI_PEKERJA.penjelasan}
                        </td>
                      </tr>
                      <tr>
                        <td className="text-ink px-5 py-4 font-medium">
                          Status verifikasi
                        </td>
                        <td className="px-5 py-4">
                          <StatusBadge status={pemohonContoh.status} />
                        </td>
                      </tr>
                      <tr>
                        <td className="text-ink px-5 py-4 font-medium">
                          Jaminan persetujuan
                        </td>
                        <td className="text-ink-2 px-5 py-4">
                          Dibuka hanya dengan persetujuan pekerja untuk{" "}
                          {aksesContoh.lembaga} hingga{" "}
                          {formatTanggal(aksesContoh.masaBerlaku)}.
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Transisi miring ke bagian terang Keamanan */}
      <div className="relative z-20">
        <div data-theme="luxury-light" className="bg-transparent">
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 48"
            preserveAspectRatio="none"
            className="text-bg block h-9 w-full sm:h-12"
          >
            <polygon points="0,48 1440,0 1440,48" fill="currentColor" />
          </svg>
        </div>

        <section
          id="security"
          data-theme="luxury-light"
          aria-labelledby="heading-keamanan"
          className="bg-bg text-ink scroll-mt-20 py-24 sm:py-32"
        >
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-12 px-4 sm:px-8 lg:grid-cols-12">
            <Reveal className="space-y-4 lg:col-span-4">
              <p className="text-accent-ink text-sm font-medium tracking-[0.03em]">
                Hak akses pemilik data
              </p>
              <h2
                id="heading-keamanan"
                className="tracking-heading text-ink font-serif text-3xl font-medium sm:text-4xl"
              >
                Keamanan dan kendali penuh di tangan Anda
              </h2>
              <p className="measure text-ink-2 text-base leading-relaxed">
                Data penghasilan adalah catatan pribadi pekerja. Lembaga hanya
                melihat apa yang Anda izinkan.
              </p>
            </Reveal>

            {/* Daftar bergaris editorial (bukan kartu ikon seragam) */}
            <ul className="divide-border border-border divide-y border-y lg:col-span-8">
              {KEAMANAN_BUTIR.map((butir, idx) => (
                <li key={butir.judul} className="py-6">
                  <Reveal
                    delayMs={idx * 80}
                    className="grid grid-cols-1 gap-2 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                  >
                    <span className="text-accent-ink font-serif text-xl font-medium sm:col-span-1">
                      0{idx + 1}
                    </span>
                    <p className="text-ink text-base font-medium sm:col-span-4">
                      {butir.judul}
                    </p>
                    <p className="measure text-ink-2 text-sm leading-relaxed sm:col-span-7">
                      {butir.penjelasan}
                    </p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div data-theme="luxury-light" className="bg-bg">
          <svg
            aria-hidden="true"
            data-theme="luxury-dark"
            viewBox="0 0 1440 56"
            preserveAspectRatio="none"
            className="text-bg block h-10 w-full sm:h-14"
          >
            <path
              d="M0,0 Q720,56 1440,0 L1440,56 L0,56 Z"
              fill="currentColor"
            />
          </svg>
        </div>
      </div>
    </>
  );
}
