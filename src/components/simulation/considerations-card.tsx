import { AlertCircle, AlertTriangle, CheckCircle2 } from "lucide-react";
import type { ReactNode } from "react";
import { Badge, Card, type BadgeTone } from "@/components/ui";
import type { ZonaCicilan } from "@/data/types";
import { formatPersen, formatRupiah } from "@/lib/format";
import type { SimulationSummaryView } from "@/lib/simulation-view";

const ZONA_BADGE: Record<ZonaCicilan, { tone: BadgeTone; icon: ReactNode }> = {
  aman: {
    tone: "success",
    icon: <CheckCircle2 size={14} strokeWidth={1.5} />,
  },
  waspada: {
    tone: "warning",
    icon: <AlertTriangle size={14} strokeWidth={1.5} />,
  },
  berisiko: {
    tone: "danger",
    icon: <AlertCircle size={14} strokeWidth={1.5} />,
  },
};

export interface ConsiderationsCardProps {
  summary: SimulationSummaryView | null;
}

export function ConsiderationsCard({ summary }: ConsiderationsCardProps) {
  if (!summary) {
    return null;
  }

  const badgeMeta = ZONA_BADGE[summary.zonaSetelahTurun];
  const sisaDefisit = summary.sisaBulanan < 0;

  return (
    <Card
      as="h3"
      title="Yang perlu dipertimbangkan"
      data-test="sim-considerations-card"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="border-border bg-surface-sunk rounded-md border p-4">
          <p className="text-ink-2 text-xs font-medium">
            Sisa uang bulanan setelah cicilan
          </p>
          <p
            data-test="sim-remaining-income"
            className={
              sisaDefisit
                ? "text-danger mt-2 font-mono text-xl font-medium tabular-nums"
                : "text-ink mt-2 font-mono text-xl font-medium tabular-nums"
            }
          >
            {formatRupiah(summary.sisaBulanan)}
          </p>
          <p className="text-ink-3 mt-1 text-xs leading-relaxed">
            {sisaDefisit
              ? "Perkiraan cicilan melampaui pendapatan bersih rata-rata bulanan."
              : "Dana tersisa untuk kebutuhan keluarga, tabungan, dan keperluan mendadak."}
          </p>
        </div>

        <div className="border-border bg-surface-sunk rounded-md border p-4">
          <p className="text-ink-2 text-xs font-medium">
            Dampak jika pendapatan turun 20%
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <span
              data-test="sim-drop20-ratio"
              className="text-ink font-mono text-xl font-medium tabular-nums"
            >
              {formatPersen(summary.rasioSetelahTurun, 1)}
            </span>
            <Badge
              tone={badgeMeta.tone}
              icon={badgeMeta.icon}
              data-test="sim-drop20-zone"
            >
              {summary.labelZonaSetelahTurun}
            </Badge>
          </div>
          <p className="text-ink-3 mt-1 text-xs leading-relaxed">
            Jika bersih turun menjadi {formatRupiah(summary.bersihSetelahTurun)}
            /bln, porsi cicilan berpindah ke zona{" "}
            {summary.labelZonaSetelahTurun}.
          </p>
        </div>
      </div>
    </Card>
  );
}
