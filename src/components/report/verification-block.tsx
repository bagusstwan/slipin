import { Badge } from "@/components/ui";
import { formatPersen, formatRupiah } from "@/lib/format";
import type { RingkasanSimulasiLaporan, SumberLaporanItem } from "@/lib/report";
import { QrDummy } from "./qr-dummy";

export interface VerificationBlockProps {
  sumberData: readonly SumberLaporanItem[];
  simulasi: RingkasanSimulasiLaporan | null;
  kodeVerifikasi: string;
  qrMatriks: boolean[][];
  pernyataanPersetujuan: string;
  catatanPembatasan: string;
}

export function VerificationBlock({
  sumberData,
  simulasi,
  kodeVerifikasi,
  qrMatriks,
  pernyataanPersetujuan,
  catatanPembatasan,
}: VerificationBlockProps) {
  return (
    <div className="space-y-4">
      <section aria-labelledby="doc-sources-heading" className="space-y-2">
        <h4 id="doc-sources-heading" className="text-ink text-xs font-medium">
          Sumber data yang diunggah pekerja
        </h4>
        <ul
          data-test="doc-sources-list"
          className="border-border bg-bg divide-border divide-y rounded-sm border text-xs"
        >
          {sumberData.map((sumber) => (
            <li
              key={sumber.id}
              className="flex flex-col justify-between gap-1 px-3 py-2 sm:flex-row sm:items-center"
            >
              <span className="text-ink font-medium">{sumber.nama}</span>
              <span className="text-ink-2">{sumber.halamanDifoto}</span>
            </li>
          ))}
        </ul>
      </section>

      {simulasi ? (
        <section
          aria-labelledby="doc-sim-heading"
          data-test="doc-simulation-section"
          className="border-border bg-champagne-tint/40 break-inside-avoid space-y-2 rounded-sm border p-3 text-xs"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 id="doc-sim-heading" className="text-ink font-medium">
              Ringkasan simulasi cicilan ({simulasi.jenisPembiayaan})
            </h4>
            <Badge tone="neutral">Contoh simulasi, bukan penawaran</Badge>
          </div>
          <p className="text-ink-2">
            Plafon {formatRupiah(simulasi.pokok)} · tenor {simulasi.tenorBulan}{" "}
            bulan · bunga perkiraan {formatPersen(simulasi.bungaTahunan, 1)}
            /tahun
          </p>
          <div className="flex flex-wrap items-baseline justify-between gap-2 pt-1">
            <p className="text-ink font-mono text-sm font-medium tabular-nums">
              {formatRupiah(simulasi.cicilanBulanan)} / bulan
            </p>
            <p className="text-ink-2 font-medium">
              Rasio {formatPersen(simulasi.rasio, 1)} · zona{" "}
              {simulasi.labelZona}
            </p>
          </div>
        </section>
      ) : null}

      <section
        aria-label="Verifikasi dokumen dan persetujuan"
        className="border-border-strong grid break-inside-avoid grid-cols-1 gap-4 border-t pt-4 sm:grid-cols-12"
      >
        <div className="sm:col-span-6">
          <QrDummy matriks={qrMatriks} kodeVerifikasi={kodeVerifikasi} />
        </div>

        <div className="space-y-2 text-xs sm:col-span-6">
          <p className="text-ink-2 font-medium">Pernyataan persetujuan</p>
          <p
            data-test="doc-consent-statement"
            className="text-ink leading-relaxed"
          >
            {pernyataanPersetujuan}
          </p>
        </div>
      </section>

      <footer className="border-border bg-surface-sunk rounded-sm border px-3 py-2 text-xs leading-relaxed">
        <p data-test="doc-disclaimer" className="text-ink-2">
          {catatanPembatasan}
        </p>
      </footer>
    </div>
  );
}
