"use client";

import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Lock,
} from "lucide-react";
import { useEffect, useRef } from "react";
import { Button, Card, Dropzone, type DropzoneFile } from "@/components/ui";
import type { PlatformId, PlatformInfo } from "@/data/types";
import { BLURRY_FILE_ERROR_MESSAGE } from "@/lib/source-validation";

export interface UploadStepProps {
  platforms: readonly PlatformInfo[];
  selectedPlatforms: readonly PlatformId[];
  filesByPlatform: Record<string, DropzoneFile[]>;
  hasFailedReads: boolean;
  hasSuccessReads: boolean;
  isProcessingReads: boolean;
  focusHeading: boolean;
  onHeadingFocused: () => void;
  onAddFiles: (platformId: PlatformId, files: File[]) => void;
  onRemoveFile: (platformId: PlatformId, fileId: string) => void;
  onRetryFailed: () => void;
  onBack: () => void;
  onNext: () => void;
}

export function UploadStep({
  platforms,
  selectedPlatforms,
  filesByPlatform,
  hasFailedReads,
  hasSuccessReads,
  isProcessingReads,
  focusHeading,
  onHeadingFocused,
  onAddFiles,
  onRemoveFile,
  onRetryFailed,
  onBack,
  onNext,
}: UploadStepProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (focusHeading) {
      headingRef.current?.focus();
      onHeadingFocused();
    }
  }, [focusHeading, onHeadingFocused]);

  const activePlatforms = platforms.filter((p) =>
    selectedPlatforms.includes(p.id)
  );

  return (
    <section aria-labelledby="heading-langkah-2" className="space-y-6">
      <div>
        <h2
          id="heading-langkah-2"
          ref={headingRef}
          tabIndex={-1}
          className="tracking-heading text-ink font-serif text-2xl font-medium outline-none sm:text-3xl"
        >
          Unggah tangkapan layar
        </h2>
        <p className="measure text-ink-2 mt-1 text-sm">
          Unggah rekap pendapatan dari setiap platform terpilih. Sistem membaca
          angka secara otomatis dalam simulasi 1,5 detik.
        </p>
      </div>

      {hasFailedReads ? (
        <div
          role="alert"
          data-test="upload-blurry-alert"
          className="border-danger bg-danger-soft text-danger flex flex-col gap-3 rounded-md border p-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle
              aria-hidden="true"
              size={18}
              strokeWidth={1.5}
              className="mt-0.5 shrink-0"
            />
            <div className="space-y-1">
              <p className="text-sm font-medium">{BLURRY_FILE_ERROR_MESSAGE}</p>
              <p className="text-ink-2 text-xs">
                Berkas Anda yang lain tetap tersimpan. Foto ulang bagian angka
                total dengan pencahayaan cukup lalu klik Coba lagi.
              </p>
            </div>
          </div>
          <Button
            type="button"
            variant="secondary"
            size="md"
            onClick={onRetryFailed}
            data-test="btn-retry-blurry"
            className="shrink-0"
          >
            Coba lagi
          </Button>
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          {activePlatforms.map((platform) => (
            <Card
              key={platform.id}
              as="h3"
              title={platform.nama}
              description={platform.halamanDifoto}
              data-test={`dropzone-card-${platform.id}`}
            >
              <Dropzone
                files={filesByPlatform[platform.id] ?? []}
                onFilesAdded={(files) => onAddFiles(platform.id, files)}
                onRemove={(fileId) => onRemoveFile(platform.id, fileId)}
                label={`Unggah tangkapan layar ${platform.nama}`}
              />
            </Card>
          ))}

          <p className="text-ink-3 text-xs">
            Catatan pratinjau: berkas dengan nama mengandung kata
            &ldquo;buram&rdquo; disimulasikan gagal dibaca. Berkas valid lain
            diproses 1,5 detik lalu menampilkan data ilustrasi hasil baca.
          </p>
        </div>

        <aside className="space-y-4 lg:col-span-4">
          <Card as="h3" title="Contoh tangkapan layar yang jelas">
            <ul className="text-ink-2 space-y-2.5 text-xs leading-relaxed">
              <li className="flex items-start gap-2">
                <CheckCircle2
                  aria-hidden="true"
                  size={16}
                  strokeWidth={1.5}
                  className="text-success mt-0.5 shrink-0"
                />
                <span>
                  Tanggal periode dan nominal pendapatan kotor terlihat penuh
                  tanpa terpotong.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2
                  aria-hidden="true"
                  size={16}
                  strokeWidth={1.5}
                  className="text-success mt-0.5 shrink-0"
                />
                <span>
                  Hindari pantulan layar atau kompresi terlalu kecil agar angka
                  mudah dibaca.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2
                  aria-hidden="true"
                  size={16}
                  strokeWidth={1.5}
                  className="text-success mt-0.5 shrink-0"
                />
                <span>
                  Satu berkas per minggu atau unduh riwayat bulanan format PDF
                  bila tersedia.
                </span>
              </li>
            </ul>
          </Card>

          <Card as="h3" title="Catatan privasi">
            <div className="flex items-start gap-2.5 text-xs leading-relaxed">
              <Lock
                aria-hidden="true"
                size={16}
                strokeWidth={1.5}
                className="text-accent-ink mt-0.5 shrink-0"
              />
              <p className="text-ink-2">
                Berkas unggahan hanya dipakai untuk menyusun ringkasan
                pendapatan Anda, tidak dibagikan ke lembaga pembiayaan tanpa
                persetujuan eksplisit Anda.
              </p>
            </div>
          </Card>
        </aside>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <Button
          type="button"
          variant="secondary"
          size="md"
          leadingIcon={<ArrowLeft size={16} strokeWidth={1.5} />}
          onClick={onBack}
          data-test="btn-back-to-step-1"
        >
          Kembali ke pilih platform
        </Button>

        {hasSuccessReads && !isProcessingReads && !hasFailedReads ? (
          <Button
            type="button"
            variant="primary"
            size="md"
            onClick={onNext}
            data-test="btn-to-step-3"
          >
            <span className="inline-flex items-center gap-2">
              <span>Tinjau hasil baca</span>
              <ArrowRight aria-hidden="true" size={16} strokeWidth={1.5} />
            </span>
          </Button>
        ) : null}
      </div>
    </section>
  );
}
