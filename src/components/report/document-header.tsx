import { ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui";
import type { KonsistensiPendapatan, Pekerja } from "@/data/types";
import { formatRupiah, formatTanggal } from "@/lib/format";

export interface DocumentHeaderProps {
  nomorLaporan: string;
  tanggalTerbit: string;
  rentangLabel: string;
  pekerja: Pekerja;
  rataKotor: number;
  rataBersih: number;
  kapasitasAman: number;
  konsistensi: KonsistensiPendapatan;
}

export function DocumentHeader({
  nomorLaporan,
  tanggalTerbit,
  rentangLabel,
  pekerja,
  rataKotor,
  rataBersih,
  kapasitasAman,
  konsistensi,
}: DocumentHeaderProps) {
  return (
    <header className="space-y-4">
      <div className="border-border-strong flex flex-wrap items-start justify-between gap-4 border-b pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="tracking-heading text-ink font-serif text-xl font-medium">
              Slipin
            </span>
            <span
              aria-hidden="true"
              className="bg-accent inline-block h-1.5 w-1.5 rounded-lg"
            />
            <span className="text-accent-ink text-xs font-medium">
              Laporan pendapatan
            </span>
          </div>
          <h3 className="tracking-heading text-ink mt-1.5 font-serif text-lg font-medium">
            Ringkasan pendapatan bersih terverifikasi
          </h3>
          <p className="text-ink-2 mt-0.5 text-xs">
            Periode laporan:{" "}
            <span data-test="doc-period-range" className="text-ink font-medium">
              {rentangLabel}
            </span>
          </p>
        </div>

        <dl className="space-y-1 text-left text-xs sm:text-right">
          <div>
            <dt className="text-ink-3">Nomor laporan</dt>
            <dd
              data-test="doc-report-number"
              className="text-ink font-mono font-medium"
            >
              {nomorLaporan}
            </dd>
          </div>
          <div>
            <dt className="text-ink-3">Tanggal terbit</dt>
            <dd data-test="doc-issue-date" className="text-ink font-medium">
              {formatTanggal(tanggalTerbit)}
            </dd>
          </div>
        </dl>
      </div>

      <section
        aria-label="Identitas pekerja"
        className="border-border bg-bg grid grid-cols-2 gap-3 rounded-sm border p-3 sm:grid-cols-4"
      >
        <div>
          <p className="text-ink-3 text-xs">Nama pekerja</p>
          <p
            data-test="doc-worker-name"
            className="text-ink text-xs font-medium"
          >
            {pekerja.nama}
          </p>
        </div>
        <div>
          <p className="text-ink-3 text-xs">Pekerjaan</p>
          <p className="text-ink text-xs font-medium">{pekerja.peran}</p>
        </div>
        <div>
          <p className="text-ink-3 text-xs">Kota</p>
          <p className="text-ink text-xs font-medium">{pekerja.kota}</p>
        </div>
        <div>
          <p className="text-ink-3 text-xs">Nomor ponsel</p>
          <p
            data-test="doc-worker-phone"
            className="text-ink font-mono text-xs font-medium tabular-nums"
          >
            •••• {pekerja.ponsel4Digit}
          </p>
        </div>
      </section>

      <section
        aria-label="Ringkasan angka utama"
        className="grid grid-cols-1 gap-3 sm:grid-cols-3"
      >
        <div className="border-accent-dark/40 bg-champagne-tint/45 rounded-sm border p-3">
          <p className="text-ink-2 text-xs font-medium">
            Rata-rata pendapatan bersih
          </p>
          <p
            data-test="doc-avg-net"
            className="text-ink mt-1 font-mono text-lg font-medium whitespace-nowrap tabular-nums"
          >
            {formatRupiah(rataBersih)}
          </p>
          <p className="text-ink-3 mt-0.5 text-xs">
            Per bulan · kotor {formatRupiah(rataKotor)}
          </p>
        </div>

        <div className="border-border bg-surface rounded-sm border p-3">
          <p className="text-ink-2 text-xs font-medium">
            Kapasitas cicilan aman (30%)
          </p>
          <p
            data-test="doc-safe-capacity"
            className="text-ink mt-1 font-mono text-base font-medium whitespace-nowrap tabular-nums"
          >
            {formatRupiah(kapasitasAman)}
          </p>
          <p className="text-ink-3 mt-0.5 text-xs">Batas maksimal per bulan</p>
        </div>

        <div className="border-border bg-surface rounded-sm border p-3">
          <p className="text-ink-2 text-xs font-medium">
            Konsistensi pendapatan
          </p>
          <div className="mt-1 flex items-center gap-2">
            <Badge
              tone="success"
              icon={<ShieldCheck size={14} strokeWidth={1.5} />}
              data-test="doc-consistency-label"
            >
              {konsistensi.label}
            </Badge>
          </div>
          <p className="text-ink-3 mt-1 text-xs">
            Berdasarkan kestabilan pemasukan periode ini
          </p>
        </div>
      </section>
    </header>
  );
}
