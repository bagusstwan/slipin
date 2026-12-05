import { FileText, ShieldCheck, Upload } from "lucide-react";
import type { ReactNode } from "react";
import {
  Badge,
  DataTable,
  Skeleton,
  type BadgeTone,
  type DataTableColumn,
} from "@/components/ui";
import type { AktivitasTerbaru, JenisAktivitas } from "@/data/types";
import { formatTanggal } from "@/lib/format";

const JENIS_META: Record<
  JenisAktivitas,
  { label: string; tone: BadgeTone; icon: ReactNode }
> = {
  unggahan: {
    label: "Unggahan",
    tone: "info",
    icon: <Upload size={14} strokeWidth={1.5} />,
  },
  laporan: {
    label: "Laporan",
    tone: "success",
    icon: <FileText size={14} strokeWidth={1.5} />,
  },
  persetujuan: {
    label: "Persetujuan",
    tone: "warning",
    icon: <ShieldCheck size={14} strokeWidth={1.5} />,
  },
};

const AKTIVITAS_COLUMNS: readonly DataTableColumn<AktivitasTerbaru>[] = [
  {
    id: "tanggal",
    header: "Tanggal",
    accessor: (row) => row.tanggal,
    render: (row) => (
      <span className="font-mono text-xs whitespace-nowrap tabular-nums">
        {formatTanggal(row.tanggal)}
      </span>
    ),
  },
  {
    id: "jenis",
    header: "Jenis",
    accessor: (row) => JENIS_META[row.jenis].label,
    render: (row) => {
      const meta = JENIS_META[row.jenis];
      return (
        <Badge tone={meta.tone} icon={meta.icon}>
          {meta.label}
        </Badge>
      );
    },
  },
  {
    id: "keterangan",
    header: "Keterangan",
    accessor: (row) => row.keterangan,
  },
];

export interface ActivityTableProps {
  items: readonly AktivitasTerbaru[];
  loading?: boolean;
}

export function ActivityTable({ items, loading = false }: ActivityTableProps) {
  return (
    <section
      aria-labelledby="heading-aktivitas-terbaru"
      className="space-y-4"
      data-test="section-aktivitas"
    >
      <div>
        <h2
          id="heading-aktivitas-terbaru"
          className="tracking-heading text-ink font-serif text-xl font-medium sm:text-2xl"
        >
          Aktivitas terbaru
        </h2>
        <p className="text-ink-2 mt-1 text-sm">
          Lima catatan terakhir terkait unggahan, pembuatan laporan, dan
          persetujuan akses.
        </p>
      </div>

      {loading ? (
        <div className="border-border bg-surface shadow-e1 space-y-3 rounded-md border p-4 sm:p-6">
          <Skeleton
            variant="line"
            label="Memuat daftar aktivitas"
            className="w-1/3"
          />
          <Skeleton
            variant="block"
            label="Memuat tabel aktivitas"
            className="h-44"
          />
        </div>
      ) : (
        <DataTable
          data={items.slice(0, 5)}
          columns={AKTIVITAS_COLUMNS}
          getRowKey={(row) => row.id}
          caption="Daftar lima aktivitas terbaru pekerja"
          captionHidden
          pageSize={5}
          regionLabel="Tabel aktivitas terbaru"
        />
      )}
    </section>
  );
}
