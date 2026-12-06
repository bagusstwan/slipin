import type { Metadata } from "next";
import { LenderApplicantSection } from "@/components/marketing";
import { Reveal } from "@/components/motion";
import { Button, Card } from "@/components/ui";
import { OPEN_GRAPH_IMAGES, SITE_NAME, TWITTER_IMAGES } from "@/lib/site";

const FOR_LENDERS_TITLE = "Untuk Lembaga Pembiayaan";
const FOR_LENDERS_DESCRIPTION =
  "Ringkasan penghasilan bersih pekerja gig setelah biaya kerja yang dibuka atas persetujuan pemilik data untuk membantu peninjauan lembaga pembiayaan.";

export const metadata: Metadata = {
  title: FOR_LENDERS_TITLE,
  description: FOR_LENDERS_DESCRIPTION,
  alternates: {
    canonical: "/for-lenders",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: SITE_NAME,
    url: "/for-lenders",
    title: `${FOR_LENDERS_TITLE} | ${SITE_NAME}`,
    description: FOR_LENDERS_DESCRIPTION,
    images: OPEN_GRAPH_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: `${FOR_LENDERS_TITLE} | ${SITE_NAME}`,
    description: FOR_LENDERS_DESCRIPTION,
    images: TWITTER_IMAGES,
  },
};

export default function UntukPembiayaanPage() {
  return (
    <div>
      {/* Header halaman Pearl White dengan pendar champagne halus */}
      <section className="bg-bg relative overflow-hidden py-16 sm:py-24 lg:py-28">
        <div
          aria-hidden="true"
          className="luxury-hero-glow pointer-events-none absolute inset-0"
        />

        <div className="relative mx-auto max-w-[1200px] space-y-7 px-4 sm:px-8">
          <div className="max-w-3xl space-y-5">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="hero-hairline-draw luxury-hairline inline-block w-12"
              />
              <p className="text-accent-ink text-sm font-medium tracking-[0.03em]">
                Untuk lembaga pembiayaan
              </p>
            </div>
            <h1 className="tracking-heading text-ink font-serif text-4xl leading-[1.08] font-medium sm:text-5xl lg:text-6xl">
              <span className="block overflow-hidden pb-1">
                <span className="hero-line block">
                  Ringkasan penghasilan bersih pekerja gig
                </span>
              </span>{" "}
              <span className="block overflow-hidden pb-1">
                <span className="hero-line-delay block">
                  dengan izin langsung pemilik data.
                </span>
              </span>
            </h1>
            <p className="measure text-ink-2 text-base leading-relaxed sm:text-lg">
              Slipin merangkum pendapatan dari berbagai platform dan mengurangi
              biaya operasional sehingga petugas pembiayaan menilai kemampuan
              bayar berdasarkan angka bersih, bukan omzet kotor.
            </p>
          </div>
          <div>
            <Button
              href="/lender"
              variant="primary"
              size="lg"
              className="luxury-btn-gold"
            >
              Buka portal pembiayaan
            </Button>
          </div>
        </div>
      </section>

      <LenderApplicantSection />

      {/* Model kerja sama (latar tint champagne muda, tanpa nominal harga) */}
      <section
        id="business-model"
        data-test="model-kerja-sama"
        aria-labelledby="heading-model-kerja-sama"
        className="bg-champagne-tint scroll-mt-20 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-[1200px] space-y-10 px-4 sm:px-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-accent-ink text-sm font-medium tracking-[0.03em]">
              Model keberlanjutan
            </p>
            <h2
              id="heading-model-kerja-sama"
              className="tracking-heading text-ink font-serif text-3xl font-medium sm:text-5xl"
            >
              Model kerja sama
            </h2>
            <p className="measure text-ink-2 text-sm leading-relaxed sm:text-base">
              Pekerja memakai Slipin secara gratis. Pendapatan layanan berasal
              dari lembaga pembiayaan melalui dua skema yang besaran biayanya
              ditetapkan pada tahap uji coba dengan mitra.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Reveal>
              <Card className="luxury-card h-full space-y-3 p-6 sm:p-8">
                <div className="luxury-hairline w-10" aria-hidden="true" />
                <span className="text-accent-ink block font-mono text-xs font-medium">
                  Skema 01
                </span>
                <h3 className="tracking-heading text-ink text-lg font-medium">
                  1. Biaya per laporan terverifikasi
                </h3>
                <p className="text-ink-2 text-sm leading-relaxed">
                  Dikenakan hanya ketika laporan terverifikasi dibuka oleh
                  lembaga dengan persetujuan aktif dari pekerja. Besaran
                  ditetapkan pada tahap uji coba dengan mitra.
                </p>
              </Card>
            </Reveal>
            <Reveal delayMs={100}>
              <Card className="luxury-card h-full space-y-3 p-6 sm:p-8">
                <div className="luxury-hairline w-10" aria-hidden="true" />
                <span className="text-accent-ink block font-mono text-xs font-medium">
                  Skema 02
                </span>
                <h3 className="tracking-heading text-ink text-lg font-medium">
                  2. Langganan portal untuk volume tinggi
                </h3>
                <p className="text-ink-2 text-sm leading-relaxed">
                  Skema akses portal bagi lembaga yang meninjau banyak pemohon
                  setiap bulan. Besaran ditetapkan pada tahap uji coba dengan
                  mitra.
                </p>
              </Card>
            </Reveal>
          </div>

          <div className="luxury-card p-5 sm:p-6">
            <p
              data-test="ethical-stance"
              className="measure text-ink text-sm leading-relaxed font-medium"
            >
              Slipin menampilkan pendapatan bersih dan kapasitas cicilan aman;
              bukan perantara pinjaman dan tidak menerima komisi dari pinjaman
              yang disetujui.
            </p>
          </div>
        </div>
      </section>

      {/* Batasan pratinjau (blok jangkar Ink Navy beraksen champagne gold) */}
      <section
        aria-labelledby="heading-batasan"
        className="luxury-navy-band luxury-cta-glow border-border relative border-t py-20 sm:py-24"
      >
        <div
          className="luxury-hairline absolute inset-x-0 top-0"
          aria-hidden="true"
        />
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-4 sm:px-8 md:flex-row md:items-center">
          <div className="max-w-2xl space-y-3">
            <h2
              id="heading-batasan"
              className="tracking-heading text-ink font-serif text-3xl font-medium sm:text-4xl"
            >
              Batasan pratinjau
            </h2>
            <p className="measure text-ink-2 text-sm leading-relaxed sm:text-base">
              Pratinjau ini menampilkan alur kerja produk dan bukan layanan
              komersial aktif. Belum ada kemitraan dengan bank atau lembaga
              pembiayaan sungguhan, dan seluruh data berasal dari unggahan
              pekerja (bukan koneksi API ke Gojek, Grab, atau platform lain).
            </p>
          </div>

          <Button
            href="/lender"
            variant="primary"
            size="lg"
            className="luxury-btn-gold"
          >
            Buka portal pembiayaan
          </Button>
        </div>
      </section>
    </div>
  );
}
