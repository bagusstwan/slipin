"use client";

import { AlertCircle, Upload } from "lucide-react";
import { useId, useRef, useState } from "react";
import type { DragEvent, KeyboardEvent } from "react";
import { cn } from "@/lib/cn";
import { DropzoneFileList } from "./dropzone/file-list";
import {
  DEFAULT_ACCEPT,
  type DropzoneFile,
  type DropzoneFileStatus,
  type DropzoneProps,
  validateIncomingFiles,
} from "./dropzone/helpers";

export type { DropzoneFile, DropzoneFileStatus, DropzoneProps };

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

    const result = validateIncomingFiles({
      fileList,
      accept,
      maxBytes,
      maxSizeMB,
      multiple,
    });
    setErrorMessage(result.errorMessage);
    if (result.accepted.length > 0) {
      onFilesAdded(result.accepted);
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

      <DropzoneFileList files={files} onRemove={onRemove} disabled={disabled} />
    </div>
  );
}
