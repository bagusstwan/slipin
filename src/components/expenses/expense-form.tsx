"use client";

import { AlertCircle, Info, RotateCcw } from "lucide-react";
import { type FormEvent } from "react";
import { Button, Card, Field, Input, Skeleton } from "@/components/ui";
import type { InfoKategoriBiaya, KunciKategoriBiaya } from "@/data/asumsiBiaya";
import type { FieldErrorsMap, MonthExpenseDraft } from "./types";

export interface ExpenseFormProps {
  kategoriMeta: readonly InfoKategoriBiaya[];
  draft: MonthExpenseDraft;
  errors: FieldErrorsMap;
  submitAttempted: boolean;
  loading?: boolean;
  onChangeValue: (key: KunciKategoriBiaya, value: string) => void;
  onChangeNote: (key: KunciKategoriBiaya, note: string) => void;
  onRegisterInputRef: (
    key: KunciKategoriBiaya,
    el: HTMLInputElement | null
  ) => void;
  onSubmit: () => void;
  onReset: () => void;
}

export function ExpenseForm({
  kategoriMeta,
  draft,
  errors,
  submitAttempted,
  loading = false,
  onChangeValue,
  onChangeNote,
  onRegisterInputRef,
  onSubmit,
  onReset,
}: ExpenseFormProps) {
  const errorEntries = kategoriMeta.filter((meta) =>
    Boolean(errors[meta.kunci])
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit();
  }

  return (
    <Card
      as="h3"
      title="Rincian biaya per kategori"
      description="Isi angka bulat rupiah per bulan dan tambahkan catatan bila perlu."
    >
      {loading ? (
        <div className="space-y-4">
          <Skeleton
            variant="block"
            label="Memuat formulir biaya"
            className="h-24"
          />
          <Skeleton
            variant="block"
            label="Memuat rincian kategori"
            className="h-44"
          />
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          {submitAttempted && errorEntries.length > 0 ? (
            <div
              role="alert"
              data-test="expenses-error-summary"
              className="border-danger bg-danger-soft text-danger flex items-start gap-2.5 rounded-md border p-4 text-sm"
            >
              <AlertCircle
                aria-hidden="true"
                size={18}
                strokeWidth={1.5}
                className="mt-0.5 shrink-0"
              />
              <div className="space-y-1">
                <p className="font-medium">
                  Periksa {errorEntries.length} kolom biaya sebelum menyimpan:
                </p>
                <ul className="list-disc pl-4 text-xs">
                  {errorEntries.map((item) => (
                    <li key={item.kunci}>
                      {item.label}: {errors[item.kunci]}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : null}

          <div className="space-y-5">
            {kategoriMeta.map((meta) => (
              <div
                key={meta.kunci}
                className="border-border grid grid-cols-1 gap-3 border-b pb-5 last:border-b-0 last:pb-0 md:grid-cols-12"
              >
                <div className="md:col-span-6">
                  <Field
                    label={meta.label}
                    hint={meta.petunjuk}
                    error={errors[meta.kunci]}
                  >
                    <Input
                      ref={(el) => onRegisterInputRef(meta.kunci, el)}
                      type="text"
                      inputMode="numeric"
                      prefix="Rp"
                      value={draft.nilai[meta.kunci]}
                      onChange={(event) =>
                        onChangeValue(meta.kunci, event.target.value)
                      }
                      data-test={`expense-input-${meta.kunci}`}
                      className="font-mono tabular-nums"
                    />
                  </Field>
                </div>

                <div className="md:col-span-6">
                  <Field label="Catatan" required={false}>
                    <Input
                      type="text"
                      value={draft.catatan[meta.kunci]}
                      onChange={(event) =>
                        onChangeNote(meta.kunci, event.target.value)
                      }
                      placeholder="Keterangan singkat (mis. ganti oli)"
                      data-test={`expense-note-${meta.kunci}`}
                    />
                  </Field>
                </div>
              </div>
            ))}
          </div>

          <div className="border-border flex flex-wrap items-center justify-between gap-3 border-t pt-5">
            <Button
              type="button"
              variant="secondary"
              size="md"
              leadingIcon={<RotateCcw size={16} strokeWidth={1.5} />}
              onClick={onReset}
              data-test="btn-reset-expenses"
            >
              Kembalikan nilai awal
            </Button>

            <Button
              type="submit"
              variant="primary"
              size="md"
              data-test="btn-save-expenses"
            >
              Simpan catatan biaya
            </Button>
          </div>

          <p
            data-test="expenses-save-prototype-note"
            className="border-border bg-surface-sunk text-ink-2 flex items-start gap-2 rounded-sm border px-3 py-2.5 text-xs leading-relaxed"
          >
            <Info
              aria-hidden="true"
              size={16}
              strokeWidth={1.5}
              className="text-info mt-0.5 shrink-0"
            />
            <span>
              Catatan pratinjau: simpanan hanya dicatat pada sesi ini dan tidak
              mengubah angka rata-rata di halaman Ringkasan.
            </span>
          </p>
        </form>
      )}
    </Card>
  );
}
