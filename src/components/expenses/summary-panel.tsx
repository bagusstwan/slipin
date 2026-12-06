import { Card, Skeleton } from "@/components/ui";
import { formatBulan, formatRupiah } from "@/lib/format";

export interface SummaryPanelProps {
  bulan: string;
  kotor: number;
  totalBiaya: number;
  bersih: number;
  hasInvalidInput: boolean;
  loading?: boolean;
}

export function SummaryPanel({
  bulan,
  kotor,
  totalBiaya,
  bersih,
  hasInvalidInput,
  loading = false,
}: SummaryPanelProps) {
  const isDeficit = bersih < 0;

  return (
    <Card
      as="h3"
      title="Ringkasan bulan"
      description={formatBulan(bulan)}
      data-test="expenses-summary-card"
      className="border-accent-dark/35"
    >
      {loading ? (
        <div className="space-y-4">
          <Skeleton variant="line" label="Memuat pendapatan kotor" />
          <Skeleton variant="line" label="Memuat total biaya" />
          <Skeleton
            variant="block"
            label="Memuat pendapatan bersih"
            className="h-16"
          />
        </div>
      ) : (
        <div className="space-y-4">
          <dl className="space-y-3 text-sm">
            <div className="flex items-baseline justify-between gap-3">
              <dt className="text-ink-2">Pendapatan kotor</dt>
              <dd
                data-test="summary-kotor"
                className="text-ink font-mono font-medium tabular-nums"
              >
                {formatRupiah(kotor)}
              </dd>
            </div>

            <div className="flex items-baseline justify-between gap-3">
              <dt className="text-ink-2">Total biaya operasional</dt>
              <dd
                data-test="summary-total-biaya"
                className="text-danger font-mono font-medium tabular-nums"
              >
                -{formatRupiah(totalBiaya)}
              </dd>
            </div>

            <div className="border-border border-t pt-3">
              <div className="space-y-1">
                <dt className="text-ink-2 text-xs font-medium">
                  Pendapatan bersih
                </dt>
                <dd
                  data-test="summary-bersih"
                  className={
                    isDeficit
                      ? "text-danger font-mono text-2xl font-medium whitespace-nowrap tabular-nums"
                      : "text-ink font-mono text-2xl font-medium whitespace-nowrap tabular-nums"
                  }
                >
                  {formatRupiah(bersih)}
                </dd>
              </div>
              {hasInvalidInput ? (
                <p className="text-warning-ink mt-1.5 text-xs">
                  Sebagian kolom belum valid; hitungan sementara melewati kolom
                  yang error.
                </p>
              ) : null}
            </div>
          </dl>

          <p className="border-border bg-surface-sunk text-ink-3 rounded-sm border px-3 py-2 text-xs leading-relaxed">
            Catatan pratinjau: simpanan hanya dicatat pada sesi ini dan tidak
            mengubah angka rata-rata pada halaman Ringkasan.
          </p>
        </div>
      )}
    </Card>
  );
}
