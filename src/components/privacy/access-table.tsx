"use client";

import { Ban, CheckCircle2, Clock, ShieldOff } from "lucide-react";
import type { ReactNode } from "react";
import {
  Badge,
  Button,
  Card,
  DataTable,
  type DataTableColumn,
} from "@/components/ui";
import type { PihakAkses, StatusAkses } from "@/data/types";
import { formatTanggal } from "@/lib/format";

const ACCESS_STATUS_CONFIG: Record<
  StatusAkses,
  { tone: "success" | "warning" | "danger"; icon: ReactNode }
> = {
  Aktif: {
    tone: "success",
    icon: <CheckCircle2 size={14} strokeWidth={1.5} />,
  },
  Kedaluwarsa: {
    tone: "warning",
    icon: <Clock size={14} strokeWidth={1.5} />,
  },
  Dicabut: {
    tone: "danger",
    icon: <Ban size={14} strokeWidth={1.5} />,
  },
};

export interface AccessTableProps {
  daftarAkses: readonly PihakAkses[];
  onRevokeClick: (item: PihakAkses) => void;
  onRestoreDemo: () => void;
}

export function AccessTable({
  daftarAkses,
  onRevokeClick,
  onRestoreDemo,
}: AccessTableProps) {
  const columns: DataTableColumn<PihakAkses>[] = [
    {
      id: "lembaga",
      header: "Nama lembaga",
      sortable: true,
      sortType: "string",
      sortValue: (row) => row.lembaga,
      render: (row) => (
        <span className="text-ink font-medium">{row.lembaga}</span>
      ),
    },
    {
      id: "dataDilihat",
      header: "Data yang dilihat",
      render: (row) => (
        <span className="text-ink-2 inline-block max-w-xs whitespace-normal">
          {row.dataDilihat}
        </span>
      ),
    },
    {
      id: "tanggalMulai",
      header: "Tanggal mulai",
      sortable: true,
      sortType: "date",
      sortValue: (row) => row.tanggalMulai,
      render: (row) => (
        <span className="whitespace-nowrap">
          {formatTanggal(row.tanggalMulai)}
        </span>
      ),
    },
    {
      id: "masaBerlaku",
      header: "Masa berlaku",
      sortable: true,
      sortType: "date",
      sortValue: (row) => row.masaBerlaku,
      render: (row) => (
        <span className="whitespace-nowrap">
          {formatTanggal(row.masaBerlaku)}
        </span>
      ),
    },
    {
      id: "status",
      header: "Status",
      sortable: true,
      sortType: "string",
      sortValue: (row) => row.status,
      render: (row) => {
        const meta = ACCESS_STATUS_CONFIG[row.status];
        return (
          <Badge
            tone={meta.tone}
            icon={meta.icon}
            data-test={`access-status-${row.id}`}
          >
            {row.status}
          </Badge>
        );
      },
    },
    {
      id: "aksi",
      header: "Aksi",
      align: "right",
      render: (row) => {
        const sudahDicabut = row.status === "Dicabut";
        return (
          <Button
            type="button"
            variant="secondary"
            size="md"
            leadingIcon={<ShieldOff size={16} strokeWidth={1.5} />}
            disabled={sudahDicabut}
            aria-label={`Cabut akses ${row.lembaga}`}
            onClick={() => onRevokeClick(row)}
            data-test={`btn-revoke-${row.id}`}
          >
            Cabut
          </Button>
        );
      },
    },
  ];

  return (
    <Card
      as="h3"
      title="Pihak yang punya akses"
      description="Daftar lembaga yang pernah menerima tautan persetujuan laporan Anda."
      data-test="privacy-access-card"
    >
      <DataTable
        data={daftarAkses}
        columns={columns}
        getRowKey={(row) => row.id}
        caption="Daftar pihak yang punya akses laporan pendapatan"
        regionLabel="Tabel pihak yang punya akses"
        pageSize={5}
        emptyState={{
          icon: <ShieldOff size={32} strokeWidth={1.5} />,
          title: "Belum ada pihak yang memiliki akses",
          description:
            "Semua data izin akses telah dikosongkan pada sesi ini. Pulihkan data ilustrasi untuk mencoba ulang.",
          action: (
            <Button
              type="button"
              variant="secondary"
              size="md"
              onClick={onRestoreDemo}
              data-test="btn-restore-demo-table"
            >
              Pulihkan data ilustrasi
            </Button>
          ),
        }}
      />
    </Card>
  );
}
