import { ArrowLeft, Ban, Clock, FileQuestion } from "lucide-react";
import { Badge, Button, EmptyState } from "@/components/ui";
import { formatTanggal } from "@/lib/format";
import type { DetailPemohonView } from "@/lib/lender-detail";
import { cn } from "@/lib/cn";

export interface DetailStatesProps {
  detail: Exclude<DetailPemohonView, { statusAkses: "aktif" }>;
}

export function DetailStates({ detail }: DetailStatesProps) {
  if (detail.statusAkses === "tidak_ditemukan") {
    return (
      <div className="space-y-6">
        <h1
          data-test="lender-detail-heading"
          className="tracking-heading text-ink font-serif text-2xl font-medium sm:text-3xl"
        >
          Pemohon tidak ditemukan
        </h1>

        <EmptyState
          headingAs="h2"
          icon={<FileQuestion size={32} strokeWidth={1.5} />}
          title="Data pemohon tidak tersedia"
          description="Tautan atau ID pemohon tidak terdaftar dalam daftar persetujuan lembaga ini."
          data-test="lender-detail-not-found"
          action={
            <Button
              href="/lender"
              variant="primary"
              size="md"
              leadingIcon={<ArrowLeft size={16} strokeWidth={1.5} />}
              data-test="btn-back-to-lender-list"
            >
              Kembali ke daftar pemohon
            </Button>
          }
        />
      </div>
    );
  }

  const isRevoked = detail.statusAkses === "dicabut";
  const { identitas } = detail;

  return (
    <div className="space-y-6">
      <div
        role="status"
        data-test="detail-access-ribbon"
        className={cn(
          "text-ink flex flex-wrap items-center gap-2.5 rounded-md border px-4 py-3 text-sm",
          isRevoked
            ? "border-danger bg-danger-soft"
            : "border-warning bg-warning-soft"
        )}
      >
        {isRevoked ? (
          <Ban
            aria-hidden="true"
            size={18}
            strokeWidth={1.5}
            className="text-danger shrink-0"
          />
        ) : (
          <Clock
            aria-hidden="true"
            size={18}
            strokeWidth={1.5}
            className="text-warning-ink shrink-0"
          />
        )}
        <span>
          {isRevoked
            ? "Status akses: Dicabut oleh pemohon. Rincian pendapatan disembunyikan."
            : `Status akses: Kedaluwarsa sejak ${formatTanggal(identitas.batasAkses)}. Rincian pendapatan disembunyikan.`}
        </span>
      </div>

      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-3">
          <h1
            data-test="lender-detail-heading"
            className="tracking-heading text-ink font-serif text-2xl font-medium sm:text-3xl"
          >
            {isRevoked ? "Akses laporan dicabut" : "Akses laporan kedaluwarsa"}
          </h1>
          <Badge
            tone={isRevoked ? "danger" : "warning"}
            icon={
              isRevoked ? (
                <Ban size={14} strokeWidth={1.5} />
              ) : (
                <Clock size={14} strokeWidth={1.5} />
              )
            }
            data-test="detail-status-badge"
          >
            {isRevoked ? "Dicabut" : "Kedaluwarsa"}
          </Badge>
        </div>
        <p data-test="detail-masked-identity" className="text-ink-2 text-sm">
          {identitas.namaSamar} · {identitas.kota} · {identitas.jenisPembiayaan}
        </p>
      </div>

      <EmptyState
        headingAs="h2"
        icon={
          isRevoked ? (
            <Ban size={32} strokeWidth={1.5} />
          ) : (
            <Clock size={32} strokeWidth={1.5} />
          )
        }
        title={
          isRevoked
            ? `Izin akses ${identitas.namaSamar} telah dicabut`
            : `Masa berlaku akses ${identitas.namaSamar} telah berakhir`
        }
        description="Akses ke laporan ini sudah berakhir. Minta pekerja membagikan laporan baru."
        data-test={
          isRevoked ? "lender-detail-revoked" : "lender-detail-expired"
        }
        action={
          <Button
            href="/lender"
            variant="primary"
            size="md"
            leadingIcon={<ArrowLeft size={16} strokeWidth={1.5} />}
            data-test="btn-back-to-lender-list"
          >
            Kembali ke daftar pemohon
          </Button>
        }
      />
    </div>
  );
}
