"use client";

import {
  AlertTriangle,
  ArrowRight,
  BadgeCheck,
  Clock,
  Users,
} from "lucide-react";
import {
  Badge,
  Button,
  Card,
  DataTable,
  Skeleton,
  StatusBadge,
  type DataTableColumn,
} from "@/components/ui";
import { formatRupiah, formatTanggal } from "@/lib/format";
import type { PemohonBarisTampil } from "@/lib/lender";

export interface ApplicantTableProps {
  rows: readonly PemohonBarisTampil[];
  isLoading: boolean;
  hasActiveFilters: boolean;
  onResetAll: () => void;
}

function isAccessActive(row: PemohonBarisTampil): boolean {
  return row.status !== "Dicabut" && !row.aksesKedaluwarsa;
}

export function ApplicantTable({
  rows,
  isLoading,
  hasActiveFilters,
  onResetAll,
}: ApplicantTableProps) {
  const columns: DataTableColumn<PemohonBarisTampil>[] = [
    {
      id: "namaSamar",
      header: "Pemohon",
      sortable: true,
      sortType: "string",
      sortValue: (row) => row.namaSamar,
      render: (row) => (
        <div>
          <span className="text-ink font-medium">{row.namaSamar}</span>
          <span className="text-ink-3 block text-xs">{row.kota}</span>
        </div>
      ),
    },
    {
      id: "jenisPembiayaan",
      header: "Jenis",
      sortable: true,
      sortType: "string",
      sortValue: (row) => row.jenisPembiayaan,
      render: (row) => <span className="text-ink">{row.jenisPembiayaan}</span>,
    },
    {
      id: "periode",
      header: "Periode",
      render: (row) => (
        <span className="text-ink-2 whitespace-nowrap">
          {isAccessActive(row) ? row.labelPeriode : "—"}
        </span>
      ),
    },
    {
      id: "bersihRataRata",
      header: "Bersih rata-rata",
      align: "right",
      sortable: true,
      sortType: "number",
      sortValue: (row) => (isAccessActive(row) ? row.bersihRataRata : -1),
      render: (row) =>
        isAccessActive(row) ? (
          <span className="text-ink font-mono font-medium whitespace-nowrap tabular-nums">
            {formatRupiah(row.bersihRataRata)}
          </span>
        ) : (
          <span className="text-ink-3 text-xs whitespace-nowrap">
            Akses berakhir
          </span>
        ),
    },
    {
      id: "kepercayaanSumber",
      header: "Kepercayaan sumber",
      sortable: true,
      sortType: "string",
      sortValue: (row) => (isAccessActive(row) ? row.kepercayaanSumber : ""),
      render: (row) =>
        isAccessActive(row) ? (
          <Badge
            tone={row.kepercayaanSumber === "Tinggi" ? "success" : "warning"}
            icon={
              row.kepercayaanSumber === "Tinggi" ? (
                <BadgeCheck size={14} strokeWidth={1.5} />
              ) : (
                <AlertTriangle size={14} strokeWidth={1.5} />
              )
            }
          >
            {row.kepercayaanSumber}
          </Badge>
        ) : (
          <span className="text-ink-3 text-xs">—</span>
        ),
    },
    {
      id: "status",
      header: "Status",
      sortable: true,
      sortType: "string",
      sortValue: (row) =>
        row.aksesKedaluwarsa && row.status !== "Dicabut"
          ? "Kedaluwarsa"
          : row.status,
      render: (row) =>
        row.aksesKedaluwarsa && row.status !== "Dicabut" ? (
          <Badge tone="warning" icon={<Clock size={14} strokeWidth={1.5} />}>
            Kedaluwarsa
          </Badge>
        ) : (
          <StatusBadge status={row.status} />
        ),
    },
    {
      id: "tanggalAkses",
      header: "Tanggal akses",
      sortable: true,
      sortType: "date",
      sortValue: (row) => row.tanggalAkses,
      render: (row) => (
        <span className="text-ink-2 whitespace-nowrap">
          {formatTanggal(row.tanggalAkses)}
        </span>
      ),
    },
    {
      id: "aksi",
      header: "Aksi",
      align: "right",
      render: (row) => (
        <Button
          href={`/lender/${row.id}`}
          variant="secondary"
          size="md"
          aria-label={`Tinjau detail ${row.namaSamar} dari ${row.kota}`}
          data-test={`btn-detail-${row.id}`}
        >
          <span className="inline-flex items-center gap-1.5">
            <span>Detail</span>
            <ArrowRight aria-hidden="true" size={14} strokeWidth={1.5} />
          </span>
        </Button>
      ),
    },
  ];

  return (
    <Card
      as="h2"
      title="Daftar laporan pemohon"
      description="Klik judul kolom untuk mengurutkan angka atau tanggal akses; klik Detail untuk membuka laporan pemohon."
      data-test="lender-table-card"
    >
      {isLoading ? (
        <div
          role="status"
          data-test="lender-table-loading"
          className="space-y-3"
        >
          <Skeleton variant="line" label="Memuat daftar pemohon" />
          <Skeleton variant="line" label="Memuat baris pertama" />
          <Skeleton
            variant="block"
            label="Memuat tabel pemohon"
            className="h-56"
          />
        </div>
      ) : (
        <DataTable
          data={rows}
          columns={columns}
          getRowKey={(row) => row.id}
          caption="Daftar pemohon yang membagikan laporan pendapatan terverifikasi"
          regionLabel="Tabel daftar pemohon pembiayaan"
          pageSize={12}
          emptyState={{
            icon: <Users size={32} strokeWidth={1.5} />,
            title: hasActiveFilters
              ? "Tidak ada pemohon yang cocok"
              : "Belum ada laporan pemohon tersedia",
            description: hasActiveFilters
              ? "Tidak ditemukan pemohon yang sesuai kata kunci atau filter yang dipilih."
              : "Daftar masih kosong pada mode demo ini. Tampilkan kembali 12 pemohon contoh untuk meninjau.",
            action: (
              <Button
                type="button"
                variant="secondary"
                size="md"
                onClick={onResetAll}
                data-test="btn-empty-reset-lender"
              >
                {hasActiveFilters
                  ? "Reset filter"
                  : "Tampilkan data contoh (12 pemohon)"}
              </Button>
            ),
          }}
        />
      )}
    </Card>
  );
}
