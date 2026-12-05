import type { Ref } from "react";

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

export const DEFAULT_ACCEPT = [
  ".jpg",
  ".jpeg",
  ".png",
  ".pdf",
  "image/jpeg",
  "image/png",
  "application/pdf",
] as const;

export const STATUS_LABEL: Record<DropzoneFileStatus, string> = {
  menunggu: "Menunggu",
  memproses: "Memproses",
  selesai: "Selesai",
  gagal: "Gagal",
};

export function formatFileSize(bytes: number): string {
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

export function isFileAccepted(file: File, accept: readonly string[]): boolean {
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

export function validateIncomingFiles(params: {
  fileList: FileList;
  accept: readonly string[];
  maxBytes: number;
  maxSizeMB: number;
  multiple: boolean;
}): { accepted: File[]; errorMessage: string | null } {
  const { fileList, accept, maxBytes, maxSizeMB, multiple } = params;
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

  return {
    accepted: valid.length > 0 ? (multiple ? valid : [valid[0]]) : [],
    errorMessage: nextError,
  };
}
