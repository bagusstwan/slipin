"use client";

import { Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button, Field, Modal, Textarea } from "@/components/ui";
import { validasiPesanPermintaanData } from "@/lib/lender-detail";

export interface RequestDataModalProps {
  open: boolean;
  namaSamar: string;
  onClose: () => void;
  onSubmitMessage: (pesan: string) => void;
}

export function RequestDataModal({
  open,
  namaSamar,
  onClose,
  onSubmitMessage,
}: RequestDataModalProps) {
  const [pesan, setPesan] = useState("");
  const [error, setError] = useState<string | undefined>(undefined);

  function handleClose() {
    setPesan("");
    setError(undefined);
    onClose();
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const hasil = validasiPesanPermintaanData(pesan);
    if (!hasil.valid) {
      setError(hasil.error ?? "Lengkapi catatan permintaan.");
      return;
    }
    const clean = pesan.trim();
    setPesan("");
    setError(undefined);
    onSubmitMessage(clean);
  }

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title="Minta data tambahan"
      description={`Kirim permintaan dokumen tambahan ke ${namaSamar} untuk melengkapi tinjauan kelayakan.`}
      size="md"
      footer={
        <>
          <Button
            type="button"
            variant="secondary"
            size="md"
            onClick={handleClose}
            data-test="btn-cancel-request-data"
          >
            Batal
          </Button>
          <Button
            type="submit"
            form="lender-request-data-form"
            variant="primary"
            size="md"
            leadingIcon={<Send size={16} strokeWidth={1.5} />}
            data-test="btn-submit-request-data"
          >
            Kirim permintaan
          </Button>
        </>
      }
    >
      <form id="lender-request-data-form" onSubmit={handleSubmit} noValidate>
        <Field
          label="Catatan permintaan dokumen"
          hint="Contoh: mohon unggah ulang rekap Gojek minggu ke-3 atau bukti servis kendaraan November."
          error={error}
        >
          <Textarea
            rows={4}
            value={pesan}
            onChange={(event) => {
              setPesan(event.target.value);
              if (error) {
                setError(undefined);
              }
            }}
            placeholder="Tuliskan data tambahan yang dibutuhkan..."
            data-test="textarea-request-data"
          />
        </Field>
      </form>
    </Modal>
  );
}
