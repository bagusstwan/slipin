export type PeranMasuk = "pekerja" | "pemberi-pembiayaan";

export const KODE_OTP_PROTOTYPE = "123456";

export function normalisasiPonsel(input: string): string {
  let cleaned = input.replace(/[\s\-().]/g, "");
  if (cleaned.startsWith("+")) {
    cleaned = cleaned.slice(1);
  }
  if (cleaned.startsWith("62")) {
    cleaned = cleaned.slice(2);
  }
  cleaned = cleaned.replace(/^0+/, "");
  return cleaned;
}

export function validasiPonsel(input: string): string | null {
  const normalized = normalisasiPonsel(input);
  if (!normalized) {
    return "Masukkan nomor ponsel Anda.";
  }
  if (!/^\d+$/.test(normalized)) {
    return "Nomor ponsel hanya boleh berisi angka.";
  }
  if (!normalized.startsWith("8")) {
    return "Nomor ponsel harus diawali angka 8 (contoh: 81234567890).";
  }
  const afterEightLength = normalized.length - 1;
  if (afterEightLength < 8) {
    return "Nomor ponsel terlalu pendek. Masukkan minimal 8 digit setelah angka 8.";
  }
  if (afterEightLength > 12) {
    return "Nomor ponsel terlalu panjang. Maksimal 12 digit setelah angka 8.";
  }
  return null;
}

export function maskPonsel(input: string): string {
  const normalized = normalisasiPonsel(input);
  if (normalized.length <= 7) {
    return `+62 ${normalized}`;
  }
  const head = normalized.slice(0, 3);
  const tail = normalized.slice(-4);
  return `+62 ${head} •••• ${tail}`;
}

export function tujuanSetelahMasuk(peran: PeranMasuk): string {
  return peran === "pemberi-pembiayaan" ? "/pembiayaan" : "/app";
}
