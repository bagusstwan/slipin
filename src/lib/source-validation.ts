import { parseTanggalISO } from "./format";

export const ALLOWED_UPLOAD_EXTENSIONS = [
  ".jpg",
  ".jpeg",
  ".png",
  ".pdf",
] as const;
export const ALLOWED_UPLOAD_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "application/pdf",
] as const;

export const MAX_UPLOAD_SIZE_MB = 10;

export const BLURRY_FILE_ERROR_MESSAGE =
  "Angka pada gambar ini sulit dibaca. Coba foto ulang dengan layar lebih terang.";

export function isBlurryFileName(fileName: string): boolean {
  return fileName.toLowerCase().includes("buram");
}

export interface UploadFileValidationResult {
  valid: boolean;
  blurry: boolean;
  error: string | null;
}

export function validateUploadFileMeta(
  file: { name: string; type: string; size: number },
  maxSizeMB = MAX_UPLOAD_SIZE_MB
): UploadFileValidationResult {
  const lowerName = file.name.trim().toLowerCase();
  const mime = file.type.trim().toLowerCase();

  const extOk = ALLOWED_UPLOAD_EXTENSIONS.some((ext) =>
    lowerName.endsWith(ext)
  );
  const mimeOk = ALLOWED_UPLOAD_MIME_TYPES.some((allowed) => mime === allowed);

  if (!extOk && !mimeOk) {
    return {
      valid: false,
      blurry: false,
      error: "Format berkas tidak didukung. Gunakan JPG, PNG, atau PDF.",
    };
  }

  const maxBytes = maxSizeMB * 1024 * 1024;
  if (file.size <= 0) {
    return {
      valid: false,
      blurry: false,
      error: "Berkas kosong dan tidak berisi data gambar atau PDF.",
    };
  }
  if (file.size > maxBytes) {
    return {
      valid: false,
      blurry: false,
      error: `Ukuran berkas melebihi ${maxSizeMB} MB.`,
    };
  }

  return {
    valid: true,
    blurry: isBlurryFileName(file.name),
    error: null,
  };
}

export function validateEditableAmount(raw: string): {
  valid: boolean;
  value: number | null;
  error: string | null;
} {
  const trimmed = raw.trim();
  if (!trimmed) {
    return {
      valid: false,
      value: null,
      error: "Masukkan jumlah pendapatan dalam angka.",
    };
  }

  if (!/^-?\d+$/.test(trimmed)) {
    return {
      valid: false,
      value: null,
      error: "Jumlah hanya boleh berisi angka bulat tanpa titik atau huruf.",
    };
  }

  const parsed = Number(trimmed);
  if (!Number.isSafeInteger(parsed) || parsed < 0) {
    return {
      valid: false,
      value: null,
      error: "Jumlah pendapatan tidak boleh negatif.",
    };
  }

  return {
    valid: true,
    value: parsed,
    error: null,
  };
}

export function validateEditableDate(raw: string): {
  valid: boolean;
  value: string | null;
  error: string | null;
} {
  const trimmed = raw.trim();
  if (!trimmed) {
    return {
      valid: false,
      value: null,
      error: "Masukkan tanggal dengan format YYYY-MM-DD.",
    };
  }

  try {
    parseTanggalISO(trimmed);
    return { valid: true, value: trimmed, error: null };
  } catch {
    return {
      valid: false,
      value: null,
      error:
        "Tanggal tidak valid. Gunakan format YYYY-MM-DD (contoh 2026-11-24).",
    };
  }
}
