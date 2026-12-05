import { formatRupiah } from "@/lib/format";
import type { BarisBulananLaporan } from "@/lib/report";

export interface MonthlyTableProps {
  barisBulanan: readonly BarisBulananLaporan[];
  rataKotor: number;
  rataBiaya: number;
  rataBersih: number;
  sertakanPlatform: boolean;
  sertakanBiaya: boolean;
}

export function MonthlyTable({
  barisBulanan,
  rataKotor,
  rataBiaya,
  rataBersih,
  sertakanPlatform,
  sertakanBiaya,
}: MonthlyTableProps) {
  return (
    <section aria-labelledby="doc-monthly-heading" className="space-y-2">
      <h4 id="doc-monthly-heading" className="text-ink text-xs font-medium">
        Rincian pendapatan bulanan
      </h4>

      <div className="border-border overflow-x-auto rounded-sm border">
        <table
          data-test="doc-monthly-table"
          className="w-full border-collapse text-left text-xs"
        >
          <thead className="bg-surface-sunk text-ink-2">
            <tr className="border-border border-b">
              <th
                scope="col"
                className="px-2.5 py-2 font-medium whitespace-nowrap"
              >
                Bulan
              </th>
              {sertakanPlatform ? (
                <>
                  <th
                    scope="col"
                    data-test="doc-col-gojek"
                    className="px-2.5 py-2 text-right font-medium whitespace-nowrap"
                  >
                    Gojek
                  </th>
                  <th
                    scope="col"
                    data-test="doc-col-grab"
                    className="px-2.5 py-2 text-right font-medium whitespace-nowrap"
                  >
                    Grab
                  </th>
                  <th
                    scope="col"
                    data-test="doc-col-maxim"
                    className="px-2.5 py-2 text-right font-medium whitespace-nowrap"
                  >
                    Maxim
                  </th>
                </>
              ) : null}
              <th
                scope="col"
                data-test="doc-col-kotor"
                className="px-2.5 py-2 text-right font-medium whitespace-nowrap"
              >
                Kotor
              </th>
              {sertakanBiaya ? (
                <th
                  scope="col"
                  data-test="doc-col-biaya"
                  className="px-2.5 py-2 text-right font-medium whitespace-nowrap"
                >
                  Biaya
                </th>
              ) : null}
              <th
                scope="col"
                data-test="doc-col-bersih"
                className="px-2.5 py-2 text-right font-medium whitespace-nowrap"
              >
                Bersih
              </th>
            </tr>
          </thead>
          <tbody>
            {barisBulanan.map((row) => (
              <tr
                key={row.bulan}
                data-test={`doc-row-${row.bulan}`}
                className="border-border break-inside-avoid border-b last:border-b-0"
              >
                <td className="text-ink px-2.5 py-2 font-medium whitespace-nowrap">
                  {row.labelBulan}
                </td>
                {sertakanPlatform ? (
                  <>
                    <td className="text-ink-2 px-2.5 py-2 text-right font-mono whitespace-nowrap tabular-nums">
                      {formatRupiah(row.gojek)}
                    </td>
                    <td className="text-ink-2 px-2.5 py-2 text-right font-mono whitespace-nowrap tabular-nums">
                      {formatRupiah(row.grab)}
                    </td>
                    <td className="text-ink-2 px-2.5 py-2 text-right font-mono whitespace-nowrap tabular-nums">
                      {formatRupiah(row.maxim)}
                    </td>
                  </>
                ) : null}
                <td className="text-ink px-2.5 py-2 text-right font-mono whitespace-nowrap tabular-nums">
                  {formatRupiah(row.kotor)}
                </td>
                {sertakanBiaya ? (
                  <td className="text-danger px-2.5 py-2 text-right font-mono whitespace-nowrap tabular-nums">
                    {formatRupiah(row.biaya)}
                  </td>
                ) : null}
                <td className="text-ink px-2.5 py-2 text-right font-mono font-medium whitespace-nowrap tabular-nums">
                  {formatRupiah(row.bersih)}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot className="bg-champagne-tint/45 border-border-strong border-t">
            <tr className="break-inside-avoid">
              <th scope="row" className="text-ink px-2.5 py-2 font-medium">
                Rata-rata
              </th>
              {sertakanPlatform ? (
                <td
                  colSpan={3}
                  className="text-ink-3 px-2.5 py-2 text-right text-xs"
                >
                  Per bulan
                </td>
              ) : null}
              <td
                data-test="doc-avg-gross"
                className="text-ink px-2.5 py-2 text-right font-mono font-medium whitespace-nowrap tabular-nums"
              >
                {formatRupiah(rataKotor)}
              </td>
              {sertakanBiaya ? (
                <td
                  data-test="doc-avg-expense"
                  className="text-danger px-2.5 py-2 text-right font-mono font-medium whitespace-nowrap tabular-nums"
                >
                  {formatRupiah(rataBiaya)}
                </td>
              ) : null}
              <td
                data-test="doc-avg-net-foot"
                className="text-ink px-2.5 py-2 text-right font-mono font-medium whitespace-nowrap tabular-nums"
              >
                {formatRupiah(rataBersih)}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </section>
  );
}
