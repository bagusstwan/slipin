"use client";

import { CheckCircle2, Download, Info, RotateCcw, Trash2 } from "lucide-react";
import { Button, Card } from "@/components/ui";

export interface DataManagementProps {
  isDataDeleted: boolean;
  onExportData: () => void;
  onOpenDeleteModal: () => void;
  onRestoreDemo: () => void;
}

const PRINSIP_PRIVASI: readonly string[] = [
  "Data penghasilan dan biaya hanya dipakai untuk menyusun laporan milik Anda sendiri.",
  "Slipin tidak menjual atau memberikan data Anda kepada pihak lain tanpa tautan persetujuan aktif.",
  "Anda dapat mencabut izin per pihak, mengunduh salinan data, atau menghapus data sesi ini kapan saja.",
];

export function DataManagement({
  isDataDeleted,
  onExportData,
  onOpenDeleteModal,
  onRestoreDemo,
}: DataManagementProps) {
  return (
    <Card
      as="h3"
      title="Kelola data & prinsip privasi"
      description="Kendali penuh atas salinan data pribadi dan penghapusan sesi prototype."
      data-test="privacy-data-management-card"
    >
      <div className="space-y-5">
        <ul className="space-y-2.5 text-sm">
          {PRINSIP_PRIVASI.map((butir) => (
            <li key={butir} className="text-ink-2 flex items-start gap-2.5">
              <CheckCircle2
                aria-hidden="true"
                size={16}
                strokeWidth={1.5}
                className="text-success mt-0.5 shrink-0"
              />
              <span>{butir}</span>
            </li>
          ))}
        </ul>

        <div className="border-border flex flex-col gap-3 border-t pt-4 sm:flex-row sm:flex-wrap sm:items-center">
          <Button
            type="button"
            variant="secondary"
            size="md"
            leadingIcon={<Download size={16} strokeWidth={1.5} />}
            disabled={isDataDeleted}
            onClick={onExportData}
            data-test="btn-export-all-data"
          >
            Ekspor semua data saya
          </Button>

          <Button
            type="button"
            variant="danger"
            size="md"
            leadingIcon={<Trash2 size={16} strokeWidth={1.5} />}
            disabled={isDataDeleted}
            onClick={onOpenDeleteModal}
            data-test="btn-delete-all-data"
          >
            Hapus semua data
          </Button>

          {isDataDeleted ? (
            <Button
              type="button"
              variant="primary"
              size="md"
              leadingIcon={<RotateCcw size={16} strokeWidth={1.5} />}
              onClick={onRestoreDemo}
              data-test="btn-restore-demo-data"
            >
              Pulihkan data contoh (prototype)
            </Button>
          ) : null}
        </div>

        <p className="border-border bg-surface-sunk text-ink-3 flex items-start gap-2 rounded-sm border px-3 py-2 text-xs leading-relaxed">
          <Info
            aria-hidden="true"
            size={15}
            strokeWidth={1.5}
            className="mt-0.5 shrink-0"
          />
          <span>Prototype: perubahan tidak tersimpan antarhalaman.</span>
        </p>
      </div>
    </Card>
  );
}
