"use client";

import { AlertTriangle, Trash2 } from "lucide-react";
import { useState } from "react";
import { Button, Field, Input, Modal } from "@/components/ui";
import {
  KATA_KONFIRMASI_HAPUS,
  isKonfirmasiHapusValid,
} from "@/lib/export-data";

export interface DeleteDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirmDelete: () => void;
}

export function DeleteDialog({
  open,
  onClose,
  onConfirmDelete,
}: DeleteDialogProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [confirmInput, setConfirmInput] = useState("");

  const isMatch = isKonfirmasiHapusValid(confirmInput);

  function handleClose() {
    setStep(1);
    setConfirmInput("");
    onClose();
  }

  function handleFinalDelete() {
    if (!isMatch) {
      return;
    }
    setStep(1);
    setConfirmInput("");
    onConfirmDelete();
  }

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title={step === 1 ? "Hapus semua data" : "Konfirmasi penghapusan"}
      description={
        step === 1
          ? "Langkah 1 dari 2: pahami dampak penghapusan pada sesi pratinjau."
          : "Langkah 2 dari 2: ketik kata konfirmasi persis untuk melanjutkan."
      }
      size="sm"
      footer={
        step === 1 ? (
          <>
            <Button
              type="button"
              variant="secondary"
              size="md"
              onClick={handleClose}
              data-test="btn-cancel-delete-step1"
            >
              Batal
            </Button>
            <Button
              type="button"
              variant="danger"
              size="md"
              onClick={() => setStep(2)}
              data-test="btn-next-delete-step2"
            >
              Lanjutkan
            </Button>
          </>
        ) : (
          <>
            <Button
              type="button"
              variant="secondary"
              size="md"
              onClick={() => setStep(1)}
              data-test="btn-back-delete-step1"
            >
              Kembali
            </Button>
            <Button
              type="button"
              variant="danger"
              size="md"
              leadingIcon={<Trash2 size={16} strokeWidth={1.5} />}
              disabled={!isMatch}
              onClick={handleFinalDelete}
              data-test="btn-confirm-delete-all"
            >
              Hapus semua data
            </Button>
          </>
        )
      }
    >
      {step === 1 ? (
        <div className="border-danger bg-danger-soft text-danger flex items-start gap-2.5 rounded-sm border p-3 text-sm leading-relaxed">
          <AlertTriangle
            aria-hidden="true"
            size={18}
            strokeWidth={1.5}
            className="mt-0.5 shrink-0"
          />
          <div>
            <p className="font-medium">
              Daftar pihak akses dan riwayat akan dikosongkan.
            </p>
            <p className="mt-1 text-xs">
              Bila membutuhkan arsip catatan Anda, gunakan tombol Ekspor semua
              data saya terlebih dahulu sebelum menghapus.
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <Field
            label={`Ketik "${KATA_KONFIRMASI_HAPUS}" (huruf kapital semua)`}
            hint="Tombol hapus hanya aktif jika teks persis sama tanpa spasi tambahan."
            error={
              confirmInput.length > 0 && !isMatch
                ? `Harus persis "${KATA_KONFIRMASI_HAPUS}" dengan huruf kapital semua.`
                : undefined
            }
          >
            <Input
              type="text"
              value={confirmInput}
              onChange={(event) => setConfirmInput(event.target.value)}
              placeholder={KATA_KONFIRMASI_HAPUS}
              data-test="input-confirm-hapus"
              className="font-mono"
            />
          </Field>
        </div>
      )}
    </Modal>
  );
}
