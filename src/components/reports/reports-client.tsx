"use client";

import { FileText } from "lucide-react";
import { PreviewCanvas } from "@/components/report";
import { Button, Card, EmptyState, Skeleton } from "@/components/ui";
import { SettingsPanel } from "./settings-panel";
import { ShareLinkModal } from "./share-link-modal";
import type { ReportsClientProps } from "./types";
import { useReportsFlow } from "./use-reports-flow";

export function ReportsClient(props: ReportsClientProps) {
  const flow = useReportsFlow(props);

  return (
    <div className="space-y-6">
      <p role="status" aria-live="polite" className="sr-only">
        {flow.liveAnnouncement}
      </p>

      <div data-print-hide="true">
        <h2
          data-test="reports-heading"
          className="tracking-heading text-ink font-serif text-2xl font-medium sm:text-3xl"
        >
          Pratinjau laporan
        </h2>
        <p className="measure text-ink-2 mt-1 text-sm">
          Tinjau laporan pendapatan A4 sebelum mengunduh, mencetak, atau
          membagikan tautan berbatas waktu kepada pihak pembiayaan.
        </p>
      </div>

      <div
        data-report-grid="true"
        className="grid grid-cols-1 gap-6 lg:grid-cols-12"
      >
        <div className="lg:col-span-4">
          <SettingsPanel
            periode={flow.periode}
            sertakanPlatform={flow.sertakanPlatform}
            sertakanBiaya={flow.sertakanBiaya}
            sertakanSimulasi={flow.sertakanSimulasi}
            demoMode={flow.demoMode}
            cukupData={flow.laporan.cukupData}
            isPreparingPdf={flow.isPreparingPdf}
            tautanAktif={flow.tautanAktif}
            onChangePeriode={flow.setPeriode}
            onTogglePlatform={flow.setSertakanPlatform}
            onToggleBiaya={flow.setSertakanBiaya}
            onToggleSimulasi={flow.setSertakanSimulasi}
            onChangeDemoMode={flow.setDemoMode}
            onDownloadPdf={flow.handleDownloadPdf}
            onPrintReport={flow.handlePrintReport}
            onOpenShareModal={() => flow.setIsShareModalOpen(true)}
            onRevokeAccess={flow.handleRevokeActiveLink}
            onSimulateExpiry={flow.handleSimulateExpiry}
          />
        </div>

        <div className="min-w-0 lg:col-span-8">
          {!flow.laporan.cukupData ? (
            <EmptyState
              icon={<FileText size={32} strokeWidth={1.5} />}
              title="Data belum cukup untuk membuat laporan"
              description={
                flow.laporan.bannerPeriode ??
                "Laporan membutuhkan minimal 3 bulan catatan pendapatan bersih agar rata-rata dan konsistensi dapat disajikan."
              }
              data-test="reports-insufficient-empty"
              action={
                <Button
                  type="button"
                  variant="secondary"
                  size="md"
                  onClick={() => flow.setDemoMode("normal")}
                  data-test="btn-restore-normal-report"
                >
                  Tampilkan data ilustrasi 6 bulan
                </Button>
              }
            />
          ) : flow.isPreparingPdf ? (
            <Card
              as="h3"
              title="Menyiapkan berkas PDF pratinjau"
              description="Menyusun ringkasan pendapatan dan kode verifikasi dokumen A4."
              data-test="reports-preparing-state"
            >
              <div role="status" className="space-y-4">
                <div className="bg-surface-sunk h-2 w-full overflow-hidden rounded-lg">
                  <div className="bg-primary h-full w-3/4 rounded-lg" />
                </div>
                <Skeleton variant="line" label="Menyusun kop dokumen" />
                <Skeleton variant="line" label="Menyusun tabel bulanan" />
                <Skeleton
                  variant="block"
                  label="Menyiapkan halaman A4"
                  className="h-64"
                />
              </div>
            </Card>
          ) : (
            <PreviewCanvas
              laporan={flow.laporan}
              zoom={flow.zoom}
              onZoomChange={flow.setZoom}
            />
          )}
        </div>
      </div>

      <ShareLinkModal
        open={flow.isShareModalOpen}
        onClose={() => flow.setIsShareModalOpen(false)}
        penerimaOptions={flow.penerimaOptions}
        tanggalHariIni={flow.tanggalHariIni}
        onCreateLink={flow.handleCreateShareLink}
      />
    </div>
  );
}
