"use client";

import { ShieldOff } from "lucide-react";
import { Button, Modal } from "@/components/ui";
import type { PihakAkses } from "@/data/types";
import { formatTanggal } from "@/lib/format";

export interface RevokeDialogProps {
  target: PihakAkses | null;
  onClose: () => void;
  onConfirm: () => void;
}

export function RevokeDialog({
  target,
  onClose,
  onConfirm,
}: RevokeDialogProps) {
  return (
    <Modal
      open={Boolean(target)}
      onClose={onClose}
      title="Cabut akses lembaga"
      description={
        target
          ? `Hentikan izin ${target.lembaga} untuk melihat laporan pendapatan Anda.`
          : undefined
      }
      size="sm"
      footer={
        <>
          <Button
            type="button"
            variant="secondary"
            size="md"
            onClick={onClose}
            data-test="btn-cancel-revoke"
          >
            Batal
          </Button>
          <Button
            type="button"
            variant="danger"
            size="md"
            leadingIcon={<ShieldOff size={16} strokeWidth={1.5} />}
            onClick={onConfirm}
            data-test="btn-confirm-revoke"
          >
            Cabut akses
          </Button>
        </>
      }
    >
      {target ? (
        <div className="border-border bg-bg space-y-2 rounded-sm border p-3 text-sm">
          <p className="text-ink font-medium">{target.lembaga}</p>
          <p className="text-ink-2 text-xs">{target.dataDilihat}</p>
          <p className="text-ink-3 text-xs">
            Masa berlaku semula sampai {formatTanggal(target.masaBerlaku)}.
          </p>
        </div>
      ) : null}
    </Modal>
  );
}
