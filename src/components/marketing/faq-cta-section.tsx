import { ChevronDown } from "lucide-react";
import { Reveal } from "@/components/motion";
import { Button } from "@/components/ui";

const FAQ_ITEMS = [
  {
    pertanyaan: "Apakah Slipin terhubung ke Gojek?",
    jawaban:
      "Tidak. Slipin tidak terhubung ke Gojek, Grab, Maxim, atau sistem platform mana pun. Seluruh ringkasan berasal dari tangkapan layar yang Anda unggah sendiri.",
  },
  {
    pertanyaan: "Apakah laporan ini sudah diterima bank?",
    jawaban:
      "Belum. Slipin masih dalam tahap pengembangan awal dan belum bermitra dengan bank atau lembaga pembiayaan mana pun. Nama lembaga yang tampil di pratinjau bersifat ilustrasi.",
  },
  {
    pertanyaan: "Siapa yang membayar Slipin?",
    jawaban:
      "Pekerja memakai Slipin secara gratis. Lembaga pembiayaan membayar biaya per laporan terverifikasi yang dibuka atas persetujuan pekerja atau langganan portal, dengan besaran ditetapkan pada tahap uji coba dengan mitra.",
  },
  {
    pertanyaan: "Seberapa akurat pembacaan tangkapan layar?",
    jawaban:
      "Pada pratinjau ini pembacaan masih disimulasikan dengan data ilustrasi. Pada penggunaan penuh, setiap angka yang terbaca dapat Anda periksa dan koreksi terlebih dahulu sebelum disimpan.",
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

export function FaqCtaSection() {
  return (
    <>
      {/* Blok 8: FAQ (Pearl White + kartu putih dengan hairline emas) */}
      <section
        aria-labelledby="heading-faq"
        data-test="faq-section"
        className="bg-bg py-24 sm:py-32"
      >
        <div className="mx-auto grid max-w-[1000px] grid-cols-1 gap-12 px-4 sm:px-8 lg:grid-cols-12">
          <Reveal className="space-y-3 lg:col-span-4">
            <p className="text-accent-ink text-sm font-medium tracking-[0.03em]">
              Informasi penting
            </p>
            <h2
              id="heading-faq"
              className="tracking-heading text-ink font-serif text-3xl font-medium"
            >
              Pertanyaan yang sering diajukan
            </h2>
            <p className="measure text-ink-2 text-sm leading-relaxed sm:text-base">
              Penjelasan langsung tentang cara kerja, batasan pratinjau, dan
              perlindungan data Anda.
            </p>
          </Reveal>

          <div className="luxury-card divide-border divide-y px-6 py-2 lg:col-span-8">
            {FAQ_ITEMS.map((item) => (
              <details key={item.pertanyaan} className="group">
                <summary className="text-ink duration-fast ease-standard hover:text-accent-ink flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-5 text-base font-medium transition-colors">
                  <span>{item.pertanyaan}</span>
                  <ChevronDown
                    aria-hidden="true"
                    size={16}
                    strokeWidth={1.5}
                    className="text-accent-dark duration-fast ease-standard shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none"
                  />
                </summary>
                <p className="measure text-ink-2 pb-5 text-sm leading-relaxed">
                  {item.jawaban}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Blok 9: CTA penutup Ink Navy (jangkar kontras) dengan teks pearl & tombol emas logam */}
      <section
        aria-labelledby="heading-cta-penutup"
        className="luxury-navy-band luxury-cta-glow relative overflow-hidden"
      >
        <div className="luxury-hairline" aria-hidden="true" />
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-8 px-4 py-28 sm:px-8 sm:py-36 md:flex-row md:items-center">
          <Reveal className="max-w-2xl space-y-3">
            <h2
              id="heading-cta-penutup"
              className="tracking-heading text-ink font-serif text-3xl font-medium sm:text-5xl"
            >
              Susun laporan pendapatan bersih Anda dalam lima menit.
            </h2>
            <p className="measure text-ink-2 text-base leading-relaxed">
              Coba alur pratinjau dengan nomor ponsel simulasi dan data
              ilustrasi Jun-Nov 2026.
            </p>
          </Reveal>
          <Button
            href="/sign-in"
            variant="primary"
            size="lg"
            className="luxury-btn-gold"
          >
            Coba Slipin
          </Button>
        </div>
      </section>
    </>
  );
}
