"use client";

import { CheckCircle2, Copy, Link2 } from "lucide-react";
import { useId, useRef, useState } from "react";
import { Button, Field, Input, Modal, Select, useToast } from "@/components/ui";
import {
  OPSI_MASA_BERLAKU_TAUTAN,
  type IdMasaBerlakuTautan,
} from "@/data/laporan";
import type { PihakAkses } from "@/data/types";
import { tambahHari } from "@/lib/calendar";
import { cn } from "@/lib/cn";
import { formatTanggal } from "@/lib/format";
import type { TautanAktifState } from "./types";

export interface ShareLinkModalProps {
  open: boolean;
  onClose: () => void;
  penerimaOptions: readonly PihakAkses[];
  tanggalHariIni: string;
  onCreateLink: (params: {
    lembaga: string;
    masaBerlakuId: IdMasaBerlakuTautan;
  }) => TautanAktifState;
}

export function ShareLinkModal({
  open,
  onClose,
  penerimaOptions,
  tanggalHariIni,
  onCreateLink,
}: ShareLinkModalProps) {
  const { showToast } = useToast();
  const expiryGroupName = useId();
  const linkInputRef = useRef<HTMLInputElement>(null);

  const defaultLembaga = penerimaOptions[0]?.lembaga ?? "Lembaga Pembiayaan A";
  const [selectedLembaga, setSelectedLembaga] = useState(defaultLembaga);
  const [masaBerlakuId, setMasaBerlakuId] = useState<IdMasaBerlakuTautan>("7h");
  const [createdUrl, setCreatedUrl] = useState<string | null>(null);
  const [copyFallbackMessage, setCopyFallbackMessage] = useState<string | null>(
    null
  );

  const selectedExpiryOption =
    OPSI_MASA_BERLAKU_TAUTAN.find((item) => item.id === masaBerlakuId) ??
    OPSI_MASA_BERLAKU_TAUTAN[1];
  const tanggalBerakhir = tambahHari(
    tanggalHariIni,
    selectedExpiryOption.tambahHari
  );

  function handleResetAndClose() {
    setCreatedUrl(null);
    setCopyFallbackMessage(null);
    onClose();
  }

  function handleCreate() {
    const tautan = onCreateLink({
      lembaga: selectedLembaga,
      masaBerlakuId,
    });
    setCreatedUrl(tautan.url);
    setCopyFallbackMessage(null);
    showToast({
      variant: "success",
      title: "Tautan laporan dibuat",
      description: `${tautan.lembaga} dapat melihat laporan sampai ${formatTanggal(tautan.tanggalBerakhirIso)}.`,
    });
  }

  async function handleCopy() {
    if (!createdUrl) {
      return;
    }
    try {
      if (
        navigator.clipboard &&
        typeof navigator.clipboard.writeText === "function"
      ) {
        await navigator.clipboard.writeText(createdUrl);
        setCopyFallbackMessage(null);
        showToast({
          variant: "success",
          title: "Tautan disalin",
          description:
            "Anda dapat menempelkan tautan ini untuk pihak penerima.",
        });
        return;
      }
      throw new Error("Clipboard API tidak tersedia");
    } catch {
      linkInputRef.current?.focus();
      linkInputRef.current?.select();
      setCopyFallbackMessage(
        "Penyalinan otomatis diblokir oleh peramban. Pilih teks tautan di atas lalu tekan Ctrl+C."
      );
      showToast({
        variant: "neutral",
        title: "Salin tautan secara manual",
        description: "Pilih alamat tautan pada kolom lalu tekan Ctrl+C.",
      });
    }
  }

  return (
    <Modal
      open={open}
      onClose={handleResetAndClose}
      title="Bagikan tautan laporan"
      description="Tentukan pihak penerima dan batas waktu sebelum membuat tautan khusus."
      size="md"
      footer={
        <>
          <Button
            type="button"
            variant="secondary"
            size="md"
            onClick={handleResetAndClose}
            data-test="btn-close-share-modal"
          >
            Tutup
          </Button>
          {!createdUrl ? (
            <Button
              type="button"
              variant="primary"
              size="md"
              leadingIcon={<Link2 size={16} strokeWidth={1.5} />}
              onClick={handleCreate}
              data-test="btn-create-share-link"
            >
              Buat tautan
            </Button>
          ) : null}
        </>
      }
    >
      <div className="space-y-5">
        <Field label="Pihak penerima laporan">
          <Select
            value={selectedLembaga}
            onChange={(event) => setSelectedLembaga(event.target.value)}
            data-test="select-share-recipient"
          >
            {penerimaOptions.map((item) => (
              <option key={item.id} value={item.lembaga}>
                {item.lembaga}
              </option>
            ))}
          </Select>
        </Field>

        <fieldset className="space-y-2">
          <legend className="text-ink text-sm font-medium">
            Masa berlaku tautan
          </legend>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {OPSI_MASA_BERLAKU_TAUTAN.map((opsi) => {
              const berakhirIso = tambahHari(tanggalHariIni, opsi.tambahHari);
              const selected = masaBerlakuId === opsi.id;
              return (
                <label
                  key={opsi.id}
                  data-test={`share-expiry-${opsi.id}`}
                  className={cn(
                    "duration-fast ease-standard focus-within:ring-primary flex min-h-11 cursor-pointer flex-col justify-center rounded-md border px-3 py-2 text-xs transition-colors focus-within:ring-2 focus-within:ring-offset-1",
                    selected
                      ? "border-primary bg-champagne-tint text-ink"
                      : "border-control-border bg-surface text-ink-2 hover:bg-surface-sunk"
                  )}
                >
                  <input
                    type="radio"
                    name={`expiry-${expiryGroupName}`}
                    value={opsi.id}
                    checked={selected}
                    onChange={() => setMasaBerlakuId(opsi.id)}
                    className="sr-only"
                  />
                  <span className="text-ink text-sm font-medium">
                    {opsi.label}
                  </span>
                  <span className="text-ink-3 mt-0.5">
                    sampai {formatTanggal(berakhirIso)}
                  </span>
                </label>
              );
            })}
          </div>
          <p data-test="share-expiry-summary" className="text-ink-2 text-xs">
            Akses {selectedLembaga} berakhir pada{" "}
            <strong className="text-ink font-medium">
              {formatTanggal(tanggalBerakhir)}
            </strong>{" "}
            dan dapat dicabut kapan saja.
          </p>
        </fieldset>

        {createdUrl ? (
          <div
            data-test="share-created-box"
            className="border-success bg-success-soft space-y-3 rounded-md border p-4"
          >
            <div className="text-success flex items-center gap-2 text-sm font-medium">
              <CheckCircle2 size={16} strokeWidth={1.5} aria-hidden="true" />
              <span>Tautan siap dibagikan</span>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <Input
                ref={linkInputRef}
                readOnly
                aria-label="Alamat tautan laporan"
                value={createdUrl}
                data-test="share-generated-url"
                className="font-mono text-xs"
              />
              <Button
                type="button"
                variant="secondary"
                size="md"
                leadingIcon={<Copy size={16} strokeWidth={1.5} />}
                onClick={handleCopy}
                data-test="btn-copy-share-link"
                className="shrink-0"
              >
                Salin tautan
              </Button>
            </div>

            {copyFallbackMessage ? (
              <p
                role="status"
                data-test="share-copy-fallback"
                className="text-ink-2 text-xs"
              >
                {copyFallbackMessage}
              </p>
            ) : null}
          </div>
        ) : null}
      </div>
    </Modal>
  );
}
