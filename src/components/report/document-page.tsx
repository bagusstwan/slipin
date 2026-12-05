import { Info } from "lucide-react";
import { cn } from "@/lib/cn";
import type { DataLaporanPendapatan } from "@/lib/report";
import { DocumentHeader } from "./document-header";
import { MonthlyTable } from "./monthly-table";
import { VerificationBlock } from "./verification-block";

export type ReportZoomLevel = "100" | "75";

export interface DocumentPageProps {
  laporan: DataLaporanPendapatan;
  zoom?: ReportZoomLevel;
}

export function DocumentPage({ laporan, zoom = "100" }: DocumentPageProps) {
  return (
    <article
      aria-label="Dokumen laporan pendapatan A4"
      data-report-document="true"
      data-zoom={zoom}
      className={cn(
        "border-border-strong bg-surface shadow-e2 duration-panel ease-standard mx-auto w-full rounded-sm border transition-[max-width]",
        zoom === "75"
          ? "max-w-[528px] p-4 sm:aspect-[210/297] sm:p-5"
          : "max-w-[704px] p-5 sm:aspect-[210/297] sm:p-7"
      )}
    >
      <div className="flex h-full flex-col justify-between gap-5">
        <div className="space-y-4">
          <DocumentHeader
            nomorLaporan={laporan.nomorLaporan}
            tanggalTerbit={laporan.tanggalTerbit}
            rentangLabel={laporan.rentangLabel}
            pekerja={laporan.pekerja}
            rataKotor={laporan.rataKotor}
            rataBersih={laporan.rataBersih}
            kapasitasAman={laporan.kapasitasAman}
            konsistensi={laporan.konsistensi}
          />

          {laporan.bannerPeriode ? (
            <div
              role="note"
              data-test="doc-period-banner"
              className="border-info bg-info-soft text-ink flex items-center gap-2 rounded-sm border px-3 py-2 text-xs"
            >
              <Info
                aria-hidden="true"
                size={15}
                strokeWidth={1.5}
                className="text-info shrink-0"
              />
              <span>{laporan.bannerPeriode}</span>
            </div>
          ) : null}

          <MonthlyTable
            barisBulanan={laporan.barisBulanan}
            rataKotor={laporan.rataKotor}
            rataBiaya={laporan.rataBiaya}
            rataBersih={laporan.rataBersih}
            sertakanPlatform={laporan.opsi.sertakanPlatform}
            sertakanBiaya={laporan.opsi.sertakanBiaya}
          />
        </div>

        <VerificationBlock
          sumberData={laporan.sumberData}
          simulasi={laporan.simulasi}
          kodeVerifikasi={laporan.kodeVerifikasi}
          qrMatriks={laporan.qrMatriks}
          pernyataanPersetujuan={laporan.pernyataanPersetujuan}
          catatanPembatasan={laporan.catatanPembatasan}
        />
      </div>
    </article>
  );
}
