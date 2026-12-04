"use client";

import { AlertCircle, CheckCircle2, FileText, Upload, X } from "lucide-react";
import { useId, useRef, useState } from "react";
import type { DragEvent, KeyboardEvent, Ref } from "react";
import { cn } from "@/lib/cn";

export type DropzoneFileStatus = "menunggu" | "memproses" | "selesai" | "gagal";

export interface DropzoneFile {
  id: string;
  name: string;
  size: number;
  progress: number;
  status: DropzoneFileStatus;
  errorMessage?: string;
}

export interface DropzoneProps {
  accept?: readonly string[];
  maxSizeMB?: number;
  files: readonly DropzoneFile[];
  onFilesAdded: (files: File[]) => void;
  onRemove: (id: string) => void;
  label?: string;
  multiple?: boolean;
  disabled?: boolean;
  className?: string;
  ref?: Ref<HTMLDivElement>;
}

const DEFAULT_ACCEPT = [
  ".jpg",
  ".jpeg",
  ".png",
  ".pdf",
  "image/jpeg",
  "image/png",
  "application/pdf",
] as const;

const STATUS_LABEL: Record<DropzoneFileStatus, string> = {
  menunggu: "Menunggu",
  memproses: "Memproses",
  selesai: "Selesai",
  gagal: "Gagal",
};

function formatFileSize(bytes: number): string {
  if (bytes < 1024) {
    return `${bytes} B`;
  }
  const kb = bytes / 1024;
  if (kb < 1024) {
    return `${Math.round(kb)} KB`;
  }
  const mb = (kb / 1024).toFixed(1).replace(".", ",");
  return `${mb} MB`;
}

function isFileAccepted(file: File, accept: readonly string[]): boolean {
  const mime = file.type.toLowerCase();
  const lowerName = file.name.toLowerCase();
  return accept.some((rule) => {
    const normalized = rule.trim().toLowerCase();
    if (!normalized) {
      return false;
    }
    if (normalized.startsWith(".")) {
      return lowerName.endsWith(normalized);
    }
    if (normalized.endsWith("/*")) {
      return mime.startsWith(normalized.slice(0, -1));
    }
    return mime === normalized;
  });
}

export function Dropzone({
  accept = DEFAULT_ACCEPT,
  maxSizeMB = 10,
  files,
  onFilesAdded,
  onRemove,
  label = "Unggah tangkapan layar pendapatan",
  multiple = true,
  disabled = false,
  className,
  ref,
}: DropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const labelId = useId();
  const helperId = useId();
  const errorId = useId();
  const [isDragging, setIsDragging] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const maxBytes = maxSizeMB * 1024 * 1024;

  function processIncoming(fileList: FileList | null) {
    if (!fileList || fileList.length === 0 || disabled) {
      return;
    }

    const valid: File[] = [];
    let nextError: string | null = null;

    for (const file of Array.from(fileList)) {
      if (!isFileAccepted(file, accept)) {
        nextError = "Format berkas tidak didukung. Gunakan JPG, PNG, atau PDF.";
        continue;
      }
      if (file.size > maxBytes) {
        nextError = `Ukuran berkas melebihi ${maxSizeMB} MB.`;
        continue;
      }
      valid.push(file);
    }

    setErrorMessage(nextError);
    if (valid.length > 0) {
      onFilesAdded(multiple ? valid : [valid[0]]);
    }
  }

  function openPicker() {
    if (!disabled) {
      inputRef.current?.click();
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (disabled) {
      return;
    }
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openPicker();
    }
  }

  function handleDragOver(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    if (!disabled) {
      setIsDragging(true);
    }
  }

  function handleDragLeave(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setIsDragging(false);
    }
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setIsDragging(false);
    processIncoming(event.dataTransfer.files);
  }

  return (
    <div ref={ref} className={cn("space-y-4", className)}>
      <div
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-labelledby={labelId}
        aria-describedby={errorMessage ? `${helperId} ${errorId}` : helperId}
        aria-disabled={disabled || undefined}
        onClick={openPicker}
        onKeyDown={handleKeyDown}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={cn(
          "duration-fast ease-standard flex min-h-36 cursor-pointer flex-col items-center justify-center rounded-md border border-dashed px-4 py-8 text-center transition-colors sm:px-6",
          isDragging
            ? "border-primary bg-primary-soft border-2"
            : "border-control-border bg-surface hover:bg-bg",
          errorMessage && !isDragging && "border-danger",
          disabled && "bg-surface-sunk cursor-not-allowed opacity-60"
        )}
      >
        <input
          ref={inputRef}
          type="file"
          tabIndex={-1}
          aria-hidden="true"
          accept={accept.join(",")}
          multiple={multiple}
          disabled={disabled}
          className="sr-only"
          onChange={(event) => {
            processIncoming(event.target.files);
            event.target.value = "";
          }}
        />

        <div
          aria-hidden="true"
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-md",
            isDragging ? "bg-primary text-white" : "bg-surface-sunk text-ink-2"
          )}
        >
          <Upload size={20} strokeWidth={1.5} />
        </div>

        <p id={labelId} className="text-ink mt-3 text-sm font-medium">
          {isDragging ? "Lepaskan berkas di sini untuk menambahkan" : label}
        </p>
        <p id={helperId} className="text-ink-2 mt-1 text-xs">
          Seret dan lepas atau tekan Enter untuk memilih. Format JPG, PNG, atau
          PDF, maksimal {maxSizeMB} MB.
        </p>
      </div>

      {errorMessage ? (
        <p
          id={errorId}
          role="alert"
          className="text-danger flex items-start gap-1.5 text-xs font-medium"
        >
          <AlertCircle
            aria-hidden="true"
            size={16}
            strokeWidth={1.5}
            className="mt-0.5 shrink-0"
          />
          <span>{errorMessage}</span>
        </p>
      ) : null}

      {files.length > 0 ? (
        <ul className="space-y-3" aria-label="Daftar berkas unggahan">
          {files.map((file) => {
            const clamped = Math.min(
              Math.max(Math.round(file.progress), 0),
              100
            );
            return (
              <li
                key={file.id}
                className="border-border bg-surface shadow-e1 rounded-md border p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="bg-surface-sunk text-ink-2 mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-sm"
                    >
                      {file.status === "selesai" ? (
                        <CheckCircle2
                          size={16}
                          strokeWidth={1.5}
                          className="text-success"
                        />
                      ) : (
                        <FileText size={16} strokeWidth={1.5} />
                      )}
                    </span>
                    <div className="min-w-0">
                      <p className="text-ink truncate text-sm font-medium">
                        {file.name}
                      </p>
                      <p className="text-ink-3 mt-0.5 font-mono text-xs tabular-nums">
                        {formatFileSize(file.size)} ·{" "}
                        {STATUS_LABEL[file.status]} ({clamped}%)
                      </p>
                      {file.errorMessage ? (
                        <p className="text-danger mt-1 text-xs font-medium">
                          {file.errorMessage}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onRemove(file.id)}
                    aria-label={`Hapus ${file.name}`}
                    className="text-ink-2 duration-fast ease-standard hover:bg-surface-sunk hover:text-ink inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-md transition-colors"
                  >
                    <X aria-hidden="true" size={16} strokeWidth={1.5} />
                  </button>
                </div>

                <div
                  role="progressbar"
                  aria-label={`Progres ${file.name}`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={clamped}
                  className="border-control-border bg-surface-sunk mt-3 h-2 w-full overflow-hidden rounded-sm border"
                >
                  <div
                    className={cn(
                      "duration-panel ease-standard h-full transition-[width]",
                      file.status === "gagal" ? "bg-danger" : "bg-primary"
                    )}
                    style={{ width: `${clamped}%` }}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
