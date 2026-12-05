"use client";

import { ShieldCheck } from "lucide-react";
import { ApplicantFilters } from "./applicant-filters";
import { ApplicantTable } from "./applicant-table";
import { KpiStrip } from "./kpi-strip";
import type { LenderListClientProps } from "./types";
import { useLenderList } from "./use-lender-list";

export function LenderListClient({
  lembagaNama,
  daftarPemohon,
  tanggalHariIni,
}: LenderListClientProps) {
  const flow = useLenderList({ daftarPemohon, tanggalHariIni });
  const isLoading = flow.demoMode === "loading";

  return (
    <div className="space-y-6">
      <p role="status" aria-live="polite" className="sr-only">
        {flow.liveAnnouncement}
      </p>

      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1
            data-test="lender-heading"
            className="tracking-heading text-ink font-serif text-2xl font-medium sm:text-3xl"
          >
            Daftar pemohon pembiayaan
          </h1>
          <p className="measure text-ink-2 mt-1 text-sm">
            Laporan pendapatan bersih 6 bulan yang dibagikan pemohon kepada{" "}
            {lembagaNama}. Nama ditampilkan samar untuk menjaga privasi.
          </p>
        </div>

        <p
          data-test="lender-consent-note"
          className="border-info bg-info-soft text-ink flex items-center gap-2 rounded-md border px-3.5 py-2.5 text-xs"
        >
          <ShieldCheck
            aria-hidden="true"
            size={16}
            strokeWidth={1.5}
            className="text-info shrink-0"
          />
          <span>
            Anda melihat daftar ini atas persetujuan aktif masing-masing
            pemohon.
          </span>
        </p>
      </div>

      <KpiStrip kpi={flow.kpi} loading={isLoading} />

      <ApplicantFilters
        kueri={flow.kueri}
        status={flow.status}
        rentangBersih={flow.rentangBersih}
        tanggalAkses={flow.tanggalAkses}
        demoMode={flow.demoMode}
        hasilCount={flow.barisTampil.length}
        totalCount={flow.totalSemua}
        hasActiveFilters={flow.hasActiveFilters}
        isLoading={isLoading}
        onChangeKueri={flow.setKueri}
        onChangeStatus={flow.setStatus}
        onChangeRentangBersih={flow.setRentangBersih}
        onChangeTanggalAkses={flow.setTanggalAkses}
        onChangeDemoMode={flow.setDemoMode}
        onResetFilters={flow.resetFilters}
        onExportCsv={flow.handleExportCsv}
      />

      <ApplicantTable
        rows={flow.barisTampil}
        isLoading={isLoading}
        hasActiveFilters={flow.hasActiveFilters}
        onResetAll={flow.resetFilters}
      />
    </div>
  );
}
