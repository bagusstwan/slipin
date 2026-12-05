import { ArrowLeft, Ban, Clock, FileQuestion } from "lucide-react";
import { Button, EmptyState } from "@/components/ui";
import { formatTanggal } from "@/lib/format";
import type { DetailPemohonView } from "@/lib/lender-detail";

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
  const { pemohon } = detail;

  return (
    <div className="space-y-6">
      <h1
        data-test="lender-detail-heading"
        className="tracking-heading text-ink font-serif text-2xl font-medium sm:text-3xl"
      >
        {isRevoked ? "Akses laporan dicabut" : "Akses laporan kedaluwarsa"}
      </h1>

      <EmptyState
        icon={
          isRevoked ? (
            <Ban size={32} strokeWidth={1.5} />
          ) : (
            <Clock size={32} strokeWidth={1.5} />
          )
        }
        title={
          isRevoked
            ? `Izin akses ${pemohon.namaSamar} telah dicabut`
            : `Masa berlaku akses ${pemohon.namaSamar} telah berakhir`
        }
        description={
          isRevoked
            ? "Pemohon menghentikan pembagian laporan pendapatan untuk tautan ini sehingga rincian angka tidak dapat ditampilkan."
            : `Persetujuan untuk melihat laporan ini berlaku sampai ${formatTanggal(pemohon.batasAkses)} dan kini telah melewati batas waktu.`
        }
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
