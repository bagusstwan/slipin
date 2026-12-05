import { Stat } from "@/components/ui";
import { formatJuta } from "@/lib/format";
import type { KpiPortalPembiayaan } from "@/lib/lender";

export interface KpiStripProps {
  kpi: KpiPortalPembiayaan;
  loading?: boolean;
}

export function KpiStrip({ kpi, loading = false }: KpiStripProps) {
  return (
    <section
      aria-label="Ringkasan pemohon"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
    >
      <Stat
        label="Akses aktif"
        value={String(kpi.totalAktif)}
        helper={
          kpi.totalBerakhir > 0
            ? `${kpi.totalBerakhir} akses berakhir atau dicabut tidak dihitung`
            : "Membagikan laporan atas persetujuan"
        }
        emphasis="primary"
        loading={loading}
        data-test="lender-kpi-total"
      />
      <Stat
        label="Perlu peninjauan"
        value={String(kpi.siapDitinjau)}
        helper={`${kpi.perluTinjauan} berstatus perlu tinjauan`}
        loading={loading}
        data-test="lender-kpi-review"
      />
      <Stat
        label="Terverifikasi"
        value={String(kpi.terverifikasi)}
        helper="Di antara pemohon berakses aktif"
        loading={loading}
        data-test="lender-kpi-verified"
      />
      <Stat
        label="Rata-rata bersih akses aktif"
        value={
          kpi.rataBersihSemua > 0 ? formatJuta(kpi.rataBersihSemua) : "Rp 0"
        }
        helper="Rata-rata 6 bulan dari akses aktif"
        loading={loading}
        data-test="lender-kpi-avg-net"
      />
    </section>
  );
}
