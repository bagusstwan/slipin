"use client";

import { AlertTriangle, ArrowLeft, CheckCircle2, Info } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
import {
  Badge,
  Button,
  DataTable,
  type BadgeTone,
  type DataTableColumn,
} from "@/components/ui";
import type { HasilBacaOCR, KepercayaanBaca, PlatformInfo } from "@/data/types";
import { formatRupiah, formatTanggal } from "@/lib/format";
import {
  validateEditableAmount,
  validateEditableDate,
} from "@/lib/source-validation";
import { EditableCell } from "./editable-cell";

const CONFIDENCE_META: Record<
  KepercayaanBaca,
  { tone: BadgeTone; icon: ReactNode }
> = {
  Tinggi: {
    tone: "success",
    icon: <CheckCircle2 size={14} strokeWidth={1.5} />,
  },
  Sedang: {
    tone: "info",
    icon: <Info size={14} strokeWidth={1.5} />,
  },
  "Perlu cek": {
    tone: "warning",
    icon: <AlertTriangle size={14} strokeWidth={1.5} />,
  },
};

export interface ReviewStepProps {
  rows: readonly HasilBacaOCR[];
  platforms: readonly PlatformInfo[];
  usesFallbackRows: boolean;
  focusHeading: boolean;
  onHeadingFocused: () => void;
  onUpdateAmount: (id: string, amount: number) => void;
  onUpdateDate: (id: string, date: string) => void;
  onBack: () => void;
  onSave: () => void;
}

export function ReviewStep({
  rows,
  platforms,
  usesFallbackRows,
  focusHeading,
  onHeadingFocused,
  onUpdateAmount,
  onUpdateDate,
  onBack,
  onSave,
}: ReviewStepProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (focusHeading) {
      headingRef.current?.focus();
      onHeadingFocused();
    }
  }, [focusHeading, onHeadingFocused]);

  const platformNames = new Map(platforms.map((p) => [p.id, p.nama]));

  const columns: readonly DataTableColumn<HasilBacaOCR>[] = [
    {
      id: "tanggal",
      header: "Tanggal",
      sortable: true,
      sortType: "date",
      accessor: (row) => row.tanggal,
      render: (row) => (
        <EditableCell
          displayValue={formatTanggal(row.tanggal)}
          rawValue={row.tanggal}
          ariaLabel={`Tanggal catatan ${row.id}`}
          editButtonLabel={`Ubah tanggal ${formatTanggal(row.tanggal)}`}
          validate={validateEditableDate}
          onSave={(val) => onUpdateDate(row.id, val)}
          testId={`edit-date-${row.id}`}
        />
      ),
    },
    {
      id: "platform",
      header: "Platform",
      sortable: true,
      accessor: (row) => platformNames.get(row.platform) ?? row.platform,
    },
    {
      id: "jumlah",
      header: "Jumlah",
      align: "right",
      sortable: true,
      sortType: "number",
      accessor: (row) => row.jumlah,
      render: (row) => (
        <EditableCell
          displayValue={formatRupiah(row.jumlah)}
          rawValue={String(row.jumlah)}
          ariaLabel={`Jumlah pendapatan ${formatTanggal(row.tanggal)}`}
          editButtonLabel={`Ubah jumlah ${formatRupiah(row.jumlah)} tanggal ${formatTanggal(row.tanggal)}`}
          inputType="number"
          align="right"
          validate={validateEditableAmount}
          onSave={(val) => {
            const check = validateEditableAmount(val);
            if (check.valid && check.value !== null) {
              onUpdateAmount(row.id, check.value);
            }
          }}
          testId={`edit-amount-${row.id}`}
        />
      ),
    },
    {
      id: "kepercayaan",
      header: "Kepercayaan baca",
      sortable: true,
      accessor: (row) => row.kepercayaan,
      render: (row) => {
        const meta = CONFIDENCE_META[row.kepercayaan];
        return (
          <Badge tone={meta.tone} icon={meta.icon}>
            {row.kepercayaan}
          </Badge>
        );
      },
    },
  ];

  const needReviewCount = rows.filter(
    (item) => item.kepercayaan === "Perlu cek"
  ).length;

  return (
    <section aria-labelledby="heading-langkah-3" className="space-y-6">
      <div>
        <h2
          id="heading-langkah-3"
          ref={headingRef}
          tabIndex={-1}
          className="tracking-heading text-ink font-serif text-2xl font-medium outline-none sm:text-3xl"
        >
          Tinjau hasil baca
        </h2>
        <p className="measure text-ink-2 mt-1 text-sm">
          Periksa angka dan tanggal sebelum disimpan. Klik sel tanggal atau
          jumlah untuk mengedit inline (Enter menyimpan, Esc membatalkan).
        </p>
      </div>

      {needReviewCount > 0 ? (
        <div
          role="status"
          className="border-warning bg-warning-soft text-ink flex items-start gap-2.5 rounded-md border px-4 py-3 text-sm"
        >
          <AlertTriangle
            aria-hidden="true"
            size={18}
            strokeWidth={1.5}
            className="text-warning-ink mt-0.5 shrink-0"
          />
          <p>
            Ada{" "}
            <span className="text-warning-ink font-medium">
              {needReviewCount} baris berlabel Perlu cek
            </span>{" "}
            yang disorot lembut pada tabel. Klik angka atau tanggal untuk
            memperbaiki bila diperlukan.
          </p>
        </div>
      ) : null}

      {usesFallbackRows ? (
        <p className="text-ink-3 text-xs">
          Menampilkan contoh catatan pembacaan prototype untuk tinjauan.
        </p>
      ) : null}

      <div data-test="ocr-review-table">
        <DataTable
          data={rows}
          columns={columns}
          getRowKey={(row) => row.id}
          getRowClassName={(row) =>
            row.kepercayaan === "Perlu cek"
              ? "bg-warning-soft/55 hover:bg-warning-soft/75"
              : undefined
          }
          caption="Tabel hasil baca pendapatan untuk ditinjau"
          captionHidden
          pageSize={Math.max(10, rows.length)}
          regionLabel="Tabel hasil baca OCR"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <Button
          type="button"
          variant="secondary"
          size="md"
          onClick={onBack}
          data-test="btn-back-to-step-2"
        >
          <ArrowLeft aria-hidden="true" size={16} strokeWidth={1.5} />
          <span>Kembali ke unggahan</span>
        </Button>

        <Button
          type="button"
          variant="primary"
          size="md"
          onClick={onSave}
          data-test="btn-save-sources"
        >
          Simpan ke ringkasan
        </Button>
      </div>
    </section>
  );
}
