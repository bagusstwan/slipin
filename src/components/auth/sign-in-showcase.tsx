import { Check } from "lucide-react";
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
      className="bg-primary relative hidden overflow-hidden text-white lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:flex lg:flex-col lg:justify-between lg:px-10 lg:pt-8 lg:pb-10"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 600 720"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        className="text-accent/20 pointer-events-none absolute inset-0 h-full w-full"
      >
        <circle
          cx="480"
          cy="140"
          r="220"
          stroke="currentColor"
          strokeWidth="1"
        />
        <circle
          cx="480"
          cy="140"
          r="140"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="6 6"
        />
      </svg>

      <div className="relative space-y-6">
        <div className="space-y-3">
          <span
            aria-hidden="true"
            className="bg-accent inline-block h-px w-10"
          />
          <h2 className="tracking-heading font-serif text-3xl font-medium text-white">
            Satu ringkasan penghasilan bersih untuk semua platform.
          </h2>
        </div>

        <ul className="space-y-3 text-sm text-white/90">
          {MANFAAT_MASUK.map((butir) => (
            <li key={butir} className="flex items-start gap-2.5">
              <Check
                aria-hidden="true"
                size={16}
                strokeWidth={1.75}
                className="text-accent mt-0.5 shrink-0"
              />
              <span>{butir}</span>
            </li>
          ))}
        </ul>

        {/* Kartu pratinjau laporan melayang dengan bayangan & garis emas halus */}
        <div className="border-accent/45 bg-surface text-ink shadow-e2 overflow-hidden rounded-lg border">
          <div className="border-border bg-surface-sunk flex items-center justify-between border-b px-4 py-2.5">
            <span className="text-ink-3 font-mono text-xs">
              {contohPemohon.namaSamar} · {contohPemohon.kota}
            </span>
            <StatusBadge status={contohPemohon.status} />
          </div>
          <div className="space-y-3 p-5">
            <div>
              <p className="text-ink-2 text-xs font-medium">
                Pendapatan bersih rata-rata ({periode})
              </p>
              <p className="text-ink mt-1 font-serif text-2xl font-semibold tabular-nums">
                {formatRupiah(rataBersih)}
              </p>
            </div>
            <div className="border-border flex items-center justify-between border-t pt-3 text-xs">
              <span className="text-ink-2">
                Konsistensi {KONSISTENSI_PEKERJA.label}
              </span>
              <span className="text-accent-ink font-mono font-medium">
                {KONSISTENSI_PEKERJA.nilai}/100
              </span>
            </div>
          </div>
        </div>
      </div>

      <p className="text-accent-soft/85 border-accent/25 relative mt-8 border-t pt-4 text-xs">
        Prototype, semua data adalah data contoh
      </p>
    </aside>
  );
}
