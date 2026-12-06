import { Check } from "lucide-react";
import { IncomeTrendChart } from "@/components/marketing/charts";
import { StatusBadge } from "@/components/ui";
import {
  BIAYA_BULANAN,
  DAFTAR_PEMOHON,
  KONSISTENSI_PEKERJA,
  PENDAPATAN_BULANAN,
} from "@/data";
import { formatRentangBulan, formatRupiah } from "@/lib/format";
import { hitungBersih, rataRata, totalBiaya } from "@/lib/income";

const MANFAAT_MASUK = [
  "Gabungkan rekap Gojek, Grab, dan Maxim dari tangkapan layar Anda",
  "Hitung pendapatan bersih setelah bensin, servis, dan cicilan",
  "Bagikan tautan baca-saja hanya ke lembaga yang Anda izinkan",
] as const;

export function SignInShowcase() {
  const bersihList = PENDAPATAN_BULANAN.map((p, index) =>
    hitungBersih(p, totalBiaya(BIAYA_BULANAN[index]))
  );
  const rataBersih = Math.round(rataRata(bersihList));
  const periode = formatRentangBulan(
    PENDAPATAN_BULANAN[0].bulan,
    PENDAPATAN_BULANAN[PENDAPATAN_BULANAN.length - 1].bulan
  );
  const contohPemohon = DAFTAR_PEMOHON[0];

  return (
    <aside
      aria-label="Ringkasan fitur Slipin"
      className="bg-champagne-tint text-ink border-border relative z-20 hidden overflow-hidden lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:flex lg:flex-col lg:justify-between lg:border-r lg:px-10 lg:pt-8 lg:pb-10"
    >
      <div
        aria-hidden="true"
        className="luxury-hero-glow pointer-events-none absolute inset-0"
      />

      <div className="relative space-y-6">
        <div className="space-y-3">
          <div className="luxury-hairline w-12" aria-hidden="true" />
          <h2 className="tracking-heading text-ink font-serif text-3xl leading-[1.15] font-medium">
            Satu ringkasan penghasilan bersih untuk semua platform.
          </h2>
        </div>

        <ul className="divide-border divide-y text-sm">
          {MANFAAT_MASUK.map((butir) => (
            <li
              key={butir}
              className="text-ink-2 flex items-start gap-2.5 py-3"
            >
              <Check
                aria-hidden="true"
                size={16}
                strokeWidth={1.5}
                className="text-accent-ink mt-0.5 shrink-0"
              />
              <span>{butir}</span>
            </li>
          ))}
        </ul>

        {/* Kartu pratinjau kaca tipis di atas cahaya emas lembut */}
        <div className="luxury-glass overflow-hidden">
          <div className="border-border bg-surface/65 flex items-center justify-between border-b px-4 py-2.5">
            <span className="text-ink-3 font-mono text-xs">
              {contohPemohon.namaSamar} · {contohPemohon.kota}
            </span>
            <StatusBadge status={contohPemohon.status} />
          </div>
          <div className="space-y-3 p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <p className="text-ink-2 text-xs font-medium">
                  Pendapatan bersih rata-rata ({periode})
                </p>
                <p className="luxury-text-gold mt-1 font-serif text-2xl font-semibold tabular-nums">
                  {formatRupiah(rataBersih)}
                </p>
              </div>
              <span className="text-ink-3 font-mono text-xs tabular-nums">
                {KONSISTENSI_PEKERJA.nilai}/100
              </span>
            </div>

            <IncomeTrendChart compact height={150} />
          </div>
        </div>
      </div>

      <div className="relative mt-8 space-y-3">
        <div className="luxury-hairline w-full" aria-hidden="true" />
        <p className="text-ink-3 text-xs">
          Pratinjau produk. Data yang tampil adalah data ilustrasi.
        </p>
      </div>
    </aside>
  );
}
