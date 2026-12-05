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
        label="Total pemohon aktif"
        value={String(kpi.totalPemohon)}
        helper="Membagikan laporan atas persetujuan"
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
        helper="Telah diperiksa lembaga"
        loading={loading}
        data-test="lender-kpi-verified"
      />
      <Stat
        label="Rata-rata bersih pemohon"
        value={
          kpi.rataBersihSemua > 0 ? formatJuta(kpi.rataBersihSemua) : "Rp 0"
        }
        helper="Akumulasi 6 bulan tersedia"
        loading={loading}
        data-test="lender-kpi-avg-net"
      />
    </section>
  );
}
