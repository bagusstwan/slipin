import { Eye, History } from "lucide-react";
import { Button, Card, EmptyState } from "@/components/ui";
import type { RiwayatAkses } from "@/data/types";
import { formatTanggal } from "@/lib/format";

export interface AccessTimelineProps {
  riwayat: readonly RiwayatAkses[];
  onRestoreDemo: () => void;
}

export function AccessTimeline({
  riwayat,
  onRestoreDemo,
}: AccessTimelineProps) {
  return (
    <Card
      as="h3"
      title="Riwayat akses"
      description="Catatan urutan waktu kapan dan oleh siapa tautan laporan dibuka (terbaru dulu)."
      data-test="privacy-timeline-card"
    >
      {riwayat.length === 0 ? (
        <EmptyState
          icon={<History size={32} strokeWidth={1.5} />}
          title="Belum ada riwayat akses"
          description="Riwayat pembukaan laporan tidak tersedia karena data ilustrasi telah dihapus pada sesi ini."
          action={
            <Button
              type="button"
              variant="secondary"
              size="md"
              onClick={onRestoreDemo}
              data-test="btn-restore-demo-timeline"
            >
              Pulihkan data ilustrasi
            </Button>
          }
        />
      ) : (
        <ol
          data-test="privacy-timeline-list"
          className="border-border relative ml-2 space-y-5 border-l pl-6"
        >
          {riwayat.map((item) => (
            <li
              key={item.id}
              data-test={`timeline-item-${item.id}`}
              className="relative space-y-1"
            >
              <span
                aria-hidden="true"
                className="border-border-strong bg-surface text-accent-ink absolute top-0.5 -left-9 flex h-6 w-6 items-center justify-center rounded-lg border"
              >
                <Eye size={14} strokeWidth={1.5} />
              </span>

              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-ink text-sm font-medium">{item.lembaga}</p>
                <time
                  dateTime={item.tanggal}
                  data-test={`timeline-date-${item.id}`}
                  className="text-ink-3 font-mono text-xs whitespace-nowrap"
                >
                  {formatTanggal(item.tanggal)}
                </time>
              </div>

              <p className="text-ink-2 text-sm">{item.keterangan}</p>

              <p className="text-ink-3 font-mono text-xs">
                Tautan: {item.tautan}
              </p>
            </li>
          ))}
        </ol>
      )}
    </Card>
  );
}
