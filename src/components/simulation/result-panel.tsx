"use client";

import { AlertCircle, BookmarkCheck, Shield } from "lucide-react";
import { ZoneMeter } from "@/components/charts";
import { Button, Card, Toggle } from "@/components/ui";
import { formatRupiah } from "@/lib/format";
import type { SimulationSummaryView } from "@/lib/simulation-view";

export interface ResultPanelProps {
  bersihRataRata: number;
  summary: SimulationSummaryView | null;
  includeInReport: boolean;
  onSaveSimulation: () => void;
  onToggleInclude: (checked: boolean) => void;
}

export function ResultPanel({
  bersihRataRata,
  summary,
  includeInReport,
  onSaveSimulation,
  onToggleInclude,
}: ResultPanelProps) {
  return (
    <Card
      as="h3"
      title="Hasil simulasi cicilan"
      description={`Dibandingkan dengan pendapatan bersih rata-rata 6 bulan sebesar ${formatRupiah(bersihRataRata)} per bulan.`}
      data-test="sim-result-card"
    >
      {!summary ? (
        <div
          role="alert"
          data-test="sim-invalid-banner"
          className="border-danger bg-danger-soft text-danger flex items-start gap-2.5 rounded-md border p-4 text-sm"
        >
          <AlertCircle
            aria-hidden="true"
            size={18}
            strokeWidth={1.5}
            className="mt-0.5 shrink-0"
          />
          <p>
            Lengkapi seluruh parameter dengan angka valid untuk menghitung
            perkiraan cicilan dan zona keamanannya.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="border-border bg-champagne-tint/45 rounded-md border p-4 sm:p-5">
            <p className="text-ink-2 text-xs font-medium">
              Perkiraan cicilan per bulan
            </p>
            <p
              data-test="sim-monthly-installment"
              className="tracking-heading text-ink mt-1 font-mono text-3xl font-medium tabular-nums sm:text-4xl"
            >
              {formatRupiah(summary.cicilanBulanan)}
              <span className="text-ink-2 font-sans text-sm font-normal">
                {" "}
                / bulan
              </span>
            </p>
            <p
              data-test="sim-ratio-sentence"
              className="text-ink mt-2 text-sm font-medium"
            >
              {summary.kalimatRasio}
            </p>
            <p className="text-ink-2 mt-1 text-xs leading-relaxed">
              {summary.catatanZona}
            </p>
          </div>

          <div data-test="sim-zone-meter">
            <ZoneMeter
              ratio={summary.rasio}
              zone={summary.zona}
              ariaLabel="Meter zona rasio cicilan terhadap pendapatan bersih rata-rata"
            />
          </div>

          <div className="border-border flex flex-col gap-3 border-t pt-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <Button
              type="button"
              variant="secondary"
              size="md"
              leadingIcon={<BookmarkCheck size={16} strokeWidth={1.5} />}
              onClick={onSaveSimulation}
              data-test="btn-save-sim"
            >
              Simpan simulasi
            </Button>

            <Toggle
              checked={includeInReport}
              onCheckedChange={onToggleInclude}
              label="Sertakan ringkasan di laporan"
              data-test="toggle-include-report"
            />
          </div>

          <p className="border-border bg-surface-sunk text-ink-2 flex items-start gap-2 rounded-sm border px-3 py-2.5 text-xs leading-relaxed">
            <Shield
              aria-hidden="true"
              size={16}
              strokeWidth={1.5}
              className="text-accent-ink mt-0.5 shrink-0"
            />
            <span>
              Slipin bukan perantara pinjaman dan tidak menawarkan pinjaman.
              Simulasi ini disusun semata agar Anda memahami kapasitas aman
              sebelum mengambil komitmen keuangan.
            </span>
          </p>
        </div>
      )}
    </Card>
  );
}
