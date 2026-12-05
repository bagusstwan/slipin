import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { Badge, Card } from "@/components/ui";
import type { TandaPerhatianPemohon } from "@/lib/lender-detail";

export interface AttentionFlagsCardProps {
  tandaPerhatian: readonly TandaPerhatianPemohon[];
}

export function AttentionFlagsCard({
  tandaPerhatian,
}: AttentionFlagsCardProps) {
  return (
    <Card
      as="h2"
      title="Tanda perhatian otomatis"
      description="Disarikan dari fluktuasi pendapatan bersih antarbulan (>10%) dan tingkat kepercayaan sumber unggahan."
      data-test="lender-attention-card"
    >
      {tandaPerhatian.length === 0 ? (
        <div className="border-success bg-success-soft text-success flex items-start gap-2.5 rounded-md border p-4 text-sm">
          <CheckCircle2
            aria-hidden="true"
            size={18}
            strokeWidth={1.5}
            className="mt-0.5 shrink-0"
          />
          <div>
            <p className="font-medium">Tidak ada tanda perhatian khusus</p>
            <p className="mt-0.5 text-xs">
              Pemasukan enam bulan terakhir tidak mengalami penurunan di atas
              10% dan seluruh sumber berkepercayaan tinggi.
            </p>
          </div>
        </div>
      ) : (
        <ul className="space-y-3" data-test="lender-attention-list">
          {tandaPerhatian.map((flag) => (
            <li
              key={flag.id}
              data-test={`attention-flag-${flag.id}`}
              className="border-warning bg-warning-soft flex items-start gap-3 rounded-md border p-3.5"
            >
              <AlertTriangle
                aria-hidden="true"
                size={18}
                strokeWidth={1.5}
                className="text-warning-ink mt-0.5 shrink-0"
              />
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-ink text-sm font-medium">{flag.judul}</p>
                  <Badge tone="warning">Perlu tinjauan</Badge>
                </div>
                <p className="text-ink-2 text-xs leading-relaxed">
                  {flag.deskripsi}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
