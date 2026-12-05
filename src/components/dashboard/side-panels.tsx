import { CheckCircle2, Info } from "lucide-react";
import { Badge, Card, Skeleton, StatusBadge } from "@/components/ui";
import type { KonsistensiPendapatan } from "@/data/types";

export interface SidePanelsProps {
  konsistensi: KonsistensiPendapatan;
  bulanTerisi: number;
  jumlahDiminta: number;
  rentangLabel: string;
  cukupUntukLaporan: boolean;
  loading?: boolean;
}

export function SidePanels({
  konsistensi,
  bulanTerisi,
  jumlahDiminta,
  rentangLabel,
  cukupUntukLaporan,
  loading = false,
}: SidePanelsProps) {
  if (loading) {
    return (
      <div className="space-y-6">
        <Card as="h3" title="Konsistensi pendapatan">
          <div className="space-y-3">
            <Skeleton
              variant="line"
              label="Memuat konsistensi"
              className="w-24"
            />
            <Skeleton variant="line" label="Memuat rincian konsistensi" />
            <Skeleton
              variant="line"
              label="Memuat keterangan konsistensi"
              className="w-4/5"
            />
          </div>
        </Card>
        <Card as="h3" title="Status laporan">
          <div className="space-y-3">
            <Skeleton
              variant="line"
              label="Memuat status laporan"
              className="w-32"
            />
            <Skeleton variant="line" label="Memuat keterangan status" />
          </div>
        </Card>
      </div>
    );
  }

  const selisihKurang = Math.max(0, jumlahDiminta - bulanTerisi);

  return (
    <div className="space-y-6">
      <Card
        as="h3"
        title="Konsistensi pendapatan"
        data-test="panel-konsistensi"
      >
        <div className="space-y-3">
          <Badge
            tone="success"
            icon={<CheckCircle2 size={16} strokeWidth={1.5} />}
          >
            {konsistensi.label}
          </Badge>
          <p className="text-ink text-sm leading-relaxed">
            {konsistensi.penjelasan}
          </p>
          <p className="text-ink-3 text-xs">
            Penilaian ini merangkum kestabilan pemasukan antarbulan dari
            unggahan Anda, bukan skor kredit.
          </p>
        </div>
      </Card>

      <Card as="h3" title="Status laporan" data-test="panel-status-laporan">
        <div className="space-y-3">
          <StatusBadge
            status={cukupUntukLaporan ? "Terverifikasi" : "Menunggu"}
          />
          <p className="text-ink text-sm leading-relaxed">
            {cukupUntukLaporan
              ? `${bulanTerisi} bulan catatan (${rentangLabel}) siap disusun menjadi laporan pendapatan bersih.`
              : `Baru ${bulanTerisi} bulan tercatat (${rentangLabel}). Dibutuhkan minimal 3 bulan agar laporan dapat dibagikan.`}
          </p>
          {selisihKurang > 0 ? (
            <p className="text-ink-3 flex items-start gap-1.5 text-xs">
              <Info
                aria-hidden="true"
                size={14}
                strokeWidth={1.5}
                className="text-info mt-0.5 shrink-0"
              />
              <span>
                Belum ada catatan untuk {selisihKurang} bulan tambahan dalam
                pilihan {jumlahDiminta} bulan.
              </span>
            </p>
          ) : (
            <p className="text-ink-3 text-xs">
              Syarat minimal 3 bulan terpenuhi untuk dibagikan dengan
              persetujuan Anda.
            </p>
          )}
        </div>
      </Card>
    </div>
  );
}
