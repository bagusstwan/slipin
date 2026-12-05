import {
  Button,
  Card,
  EmptyState,
  Skeleton,
  SkeletonStat,
  Stat,
} from "@/components/ui";
import { formatJuta, formatRupiah } from "@/lib/format";
import { computeSummaryStats } from "./gallery-data";

export function StatAndSkeletonSections() {
  const {
    rataKotor,
    rataBiaya,
    rataBersih,
    cicilanAman,
    selisihBersihNov,
    selisihBiayaNov,
  } = computeSummaryStats();

  return (
    <>
      <section aria-labelledby="heading-stat" className="space-y-6">
        <div>
          <h2
            id="heading-stat"
            className="tracking-heading text-ink text-2xl font-medium"
          >
            Stat
          </h2>
          <p className="measure text-ink-2 mt-1 text-sm">
            Ringkasan angka utama dari data dummy pekerja contoh periode Jun-Nov
            2026.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Stat
            data-test="stat-primary"
            emphasis="primary"
            label="Pendapatan bersih rata-rata"
            value={formatJuta(rataBersih)}
            delta={{
              direction: "up",
              text: `naik ${formatRupiah(selisihBersihNov)} dari Okt`,
            }}
            helper="Setelah dikurangi biaya operasional bulanan"
            className="sm:col-span-2 lg:col-span-3"
          />
          <Stat
            data-test="stat-default"
            label="Pendapatan kotor rata-rata"
            value={formatJuta(rataKotor)}
            delta={{ direction: "flat", text: "rata-rata 6 bulan terakhir" }}
          />
          <Stat
            label="Biaya operasional rata-rata"
            value={formatJuta(rataBiaya)}
            delta={{
              direction: "down",
              text: `naik ${formatRupiah(selisihBiayaNov)} dari Okt`,
            }}
          />
          <Stat
            label="Kapasitas cicilan aman"
            value={formatJuta(cicilanAman)}
            helper="Batas 30% dari pendapatan bersih rata-rata"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Stat label="Pendapatan bersih" loading />
          <SkeletonStat emphasis="primary" />
        </div>
      </section>

      <section aria-labelledby="heading-skeleton-empty" className="space-y-6">
        <div>
          <h2
            id="heading-skeleton-empty"
            className="tracking-heading text-ink text-2xl font-medium"
          >
            Skeleton dan EmptyState
          </h2>
          <p className="measure text-ink-2 mt-1 text-sm">
            Penanda pemuatan dan keadaan kosong tanpa ilustrasi dekoratif.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <Card title="Skeleton dasar" as="h3">
            <div className="space-y-3">
              <Skeleton variant="line" className="w-2/3" />
              <Skeleton variant="line" />
              <Skeleton variant="block" />
            </div>
          </Card>

          <EmptyState
            title="Belum ada data pendapatan"
            description="Unggah rekap mingguan pertama Anda untuk melihat pendapatan bersih."
            action={
              <Button variant="primary" size="md">
                Unggah rekap pendapatan
              </Button>
            }
          />
        </div>
      </section>
    </>
  );
}
