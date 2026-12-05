import { AlertTriangle, BadgeCheck } from "lucide-react";
import { Badge, Card } from "@/components/ui";
import { formatRupiah } from "@/lib/format";
import type { DetailPemohonView } from "@/lib/lender-detail";

export interface MonthlyAndSourcesProps {
  detail: Extract<DetailPemohonView, { statusAkses: "aktif" }>;
}

export function MonthlyAndSources({ detail }: MonthlyAndSourcesProps) {
  const showGrossExpense =
    detail.rataKotor !== null && detail.rataBiaya !== null;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <Card
          as="h2"
          title="Rincian pendapatan bulanan"
          description={`Data ${detail.barisBulanan.length} bulan tersedia (${detail.labelPeriode}).`}
          data-test="detail-monthly-card"
        >
          <div className="border-border overflow-x-auto rounded-md border">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="bg-surface-sunk text-ink-2 text-xs">
                <tr className="border-border border-b">
                  <th scope="col" className="px-3 py-3 font-medium">
                    Bulan
                  </th>
                  {showGrossExpense ? (
                    <>
                      <th
                        scope="col"
                        className="px-3 py-3 text-right font-medium"
                      >
                        Kotor
                      </th>
                      <th
                        scope="col"
                        className="px-3 py-3 text-right font-medium"
                      >
                        Biaya
                      </th>
                    </>
                  ) : null}
                  <th scope="col" className="px-3 py-3 text-right font-medium">
                    Bersih
                  </th>
                  <th scope="col" className="px-3 py-3 text-right font-medium">
                    Perubahan
                  </th>
                </tr>
              </thead>
              <tbody>
                {detail.barisBulanan.map((row) => (
                  <tr
                    key={row.bulan}
                    className="border-border border-b last:border-b-0"
                  >
                    <td className="text-ink px-3 py-3 font-medium whitespace-nowrap">
                      {row.labelBulan}
                    </td>
                    {showGrossExpense ? (
                      <>
                        <td className="text-ink-2 px-3 py-3 text-right font-mono whitespace-nowrap tabular-nums">
                          {formatRupiah(row.kotor ?? 0)}
                        </td>
                        <td className="text-danger px-3 py-3 text-right font-mono whitespace-nowrap tabular-nums">
                          {formatRupiah(row.biaya ?? 0)}
                        </td>
                      </>
                    ) : null}
                    <td className="text-ink px-3 py-3 text-right font-mono font-medium whitespace-nowrap tabular-nums">
                      {formatRupiah(row.bersih)}
                    </td>
                    <td className="text-ink-2 px-3 py-3 text-right font-mono text-xs whitespace-nowrap tabular-nums">
                      {row.selisihSebelumnya === null
                        ? "-"
                        : row.selisihSebelumnya >= 0
                          ? `+${formatRupiah(row.selisihSebelumnya)}`
                          : formatRupiah(row.selisihSebelumnya)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      <div className="lg:col-span-5">
        <Card
          as="h2"
          title="Sumber data terlampir"
          description="Rekap penghasilan yang diunggah oleh pemohon."
          data-test="detail-sources-card"
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2 text-sm">
              <span className="text-ink-2">Kepercayaan sumber:</span>
              <Badge
                tone={
                  detail.pemohon.kepercayaanSumber === "Tinggi"
                    ? "success"
                    : "warning"
                }
                icon={
                  detail.pemohon.kepercayaanSumber === "Tinggi" ? (
                    <BadgeCheck size={14} strokeWidth={1.5} />
                  ) : (
                    <AlertTriangle size={14} strokeWidth={1.5} />
                  )
                }
              >
                {detail.pemohon.kepercayaanSumber}
              </Badge>
            </div>

            <ul className="border-border divide-border divide-y rounded-md border text-sm">
              {detail.sumberData.map((sumber) => (
                <li key={sumber.id} className="space-y-1 p-3.5">
                  <p className="text-ink font-medium">{sumber.nama}</p>
                  <p className="text-ink-2 text-xs leading-relaxed">
                    {sumber.halamanDifoto}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Card>
      </div>
    </div>
  );
}
