"use client";

import { History, Trash2 } from "lucide-react";
import { Button, Field, Select } from "@/components/ui";
import { formatBulan } from "@/lib/format";
import { AutoEstimator } from "./auto-estimator";
import { ExpenseForm } from "./expense-form";
import { SummaryPanel } from "./summary-panel";
import type { ExpensesClientProps } from "./types";
import { useExpensesFlow } from "./use-expenses-flow";

export function ExpensesClient({
  pendapatan,
  biayaAwal,
  kategoriMeta,
  asumsiBensin,
}: ExpensesClientProps) {
  const flow = useExpensesFlow({ pendapatan, biayaAwal });

  return (
    <div className="space-y-6">
      <p role="status" aria-live="polite" className="sr-only">
        {flow.liveAnnouncement}
      </p>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2
            data-test="expenses-heading"
            className="tracking-heading text-ink font-serif text-2xl font-medium sm:text-3xl"
          >
            Biaya operasional, {formatBulan(flow.selectedMonth)}
          </h2>
          <p className="measure text-ink-2 mt-1 text-sm">
            Kurangi pengeluaran kerja bulanan agar laporan menunjukkan
            pendapatan bersih yang sebenarnya.
          </p>
        </div>

        <div className="w-full sm:w-52">
          <Field label="Pilih bulan catatan">
            <Select
              value={flow.selectedMonth}
              onChange={(event) => flow.handleSelectMonth(event.target.value)}
              data-test="select-expense-month"
            >
              {biayaAwal.map((item) => (
                <option key={item.bulan} value={item.bulan}>
                  {formatBulan(item.bulan)}
                </option>
              ))}
            </Select>
          </Field>
        </div>
      </div>

      {flow.draftRestored ? (
        <div
          role="status"
          data-test="draft-restored-banner"
          className="border-info bg-info-soft text-ink flex flex-col gap-3 rounded-md border p-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-start gap-2.5">
            <History
              aria-hidden="true"
              size={18}
              strokeWidth={1.5}
              className="text-info mt-0.5 shrink-0"
            />
            <div>
              <p className="text-sm font-medium">Draf dipulihkan</p>
              <p className="text-ink-2 text-xs">
                Perubahan biaya yang belum disimpan dari sesi sebelumnya dimuat
                ulang.
              </p>
            </div>
          </div>

          <Button
            type="button"
            variant="secondary"
            size="md"
            leadingIcon={<Trash2 size={16} strokeWidth={1.5} />}
            onClick={flow.discardDraftAndResetAll}
            data-test="btn-discard-draft"
            className="shrink-0"
          >
            Buang draf
          </Button>
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="order-1 lg:sticky lg:top-24 lg:order-2 lg:col-span-4 lg:self-start">
          <SummaryPanel
            bulan={flow.selectedMonth}
            kotor={flow.summary.kotor}
            totalBiaya={flow.summary.totalBiaya}
            bersih={flow.summary.bersih}
            hasInvalidInput={flow.summary.hasInvalidInput}
            loading={flow.isSwitchingMonth}
          />
        </div>

        <div className="order-2 space-y-6 lg:order-1 lg:col-span-8">
          <AutoEstimator
            asumsi={asumsiBensin}
            onApply={flow.applyFuelEstimate}
          />

          <ExpenseForm
            kategoriMeta={kategoriMeta}
            draft={flow.currentDraft}
            errors={flow.errors}
            submitAttempted={flow.submitAttempted}
            loading={flow.isSwitchingMonth}
            onChangeValue={flow.updateFieldValue}
            onChangeNote={flow.updateFieldNote}
            onRegisterInputRef={flow.registerInputRef}
            onSubmit={flow.handleSaveSubmit}
            onReset={flow.resetCurrentMonthToInitial}
          />
        </div>
      </div>
    </div>
  );
}
