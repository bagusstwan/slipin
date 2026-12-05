import type { BiayaKategori } from "../data/types";
import { formatRupiah } from "./format";

export const MAX_BIAYA_KATEGORI_NOMINAL = 50_000_000;
export const MAX_JARAK_PERKIRAAN_KM = 20_000;
export const MAX_KONSUMSI_PERKIRAAN = 200;
export const MAX_HARGA_BBM_PERKIRAAN = 100_000;

export function totalBiayaDraf(biaya: BiayaKategori): number {
  return (
    biaya.bensin +
    biaya.servis +
    biaya.pulsa +
    biaya.cicilanKendaraan +
    biaya.parkirTol +
    biaya.lainnya
  );
}

export function bersihDraf(kotor: number, totalBiayaNilai: number): number {
  return kotor - totalBiayaNilai;
}

export function perkirakanBensin(
  jarakKm: number,
  konsumsiKmPerLiter: number,
  hargaPerLiter: number
): number {
  if (!Number.isFinite(jarakKm) || jarakKm < 0) {
    throw new RangeError(`Jarak tempuh tidak valid: ${jarakKm}`);
  }
  if (!Number.isFinite(konsumsiKmPerLiter) || konsumsiKmPerLiter <= 0) {
    throw new RangeError(
      `Konsumsi kendaraan harus lebih dari 0: ${konsumsiKmPerLiter}`
    );
  }
  if (!Number.isFinite(hargaPerLiter) || hargaPerLiter < 0) {
    throw new RangeError(`Harga bahan bakar tidak valid: ${hargaPerLiter}`);
  }
  return Math.round((jarakKm / konsumsiKmPerLiter) * hargaPerLiter);
}

export interface HasilValidasiNominal {
  valid: boolean;
  value: number | null;
  error: string | null;
}

export function validasiNominalBiaya(
  raw: string,
  batasMaks = MAX_BIAYA_KATEGORI_NOMINAL
): HasilValidasiNominal {
  const trimmed = raw.trim();
  if (!trimmed) {
    return {
      valid: false,
      value: null,
      error: "Masukkan nominal biaya dalam rupiah (isi 0 jika tidak ada).",
    };
  }

  if (/[.,]/.test(trimmed)) {
    return {
      valid: false,
      value: null,
      error: "Gunakan angka bulat rupiah tanpa titik, koma, atau desimal.",
    };
  }

  if (!/^-?\d+$/.test(trimmed)) {
    return {
      valid: false,
      value: null,
      error: "Nominal biaya hanya boleh berisi angka bulat.",
    };
  }

  const parsed = Number(trimmed);
  if (!Number.isSafeInteger(parsed) || parsed < 0) {
    return {
      valid: false,
      value: null,
      error: "Nominal biaya tidak boleh negatif.",
    };
  }

  if (parsed > batasMaks) {
    return {
      valid: false,
      value: null,
      error: `Nominal melebihi batas wajar ${formatRupiah(batasMaks)} per kategori.`,
    };
  }

  return {
    valid: true,
    value: parsed,
    error: null,
  };
}

export function validasiAngkaPerkiraan(
  raw: string,
  params: { label: string; harusLebihDariNol?: boolean; batasMaks: number }
): HasilValidasiNominal {
  const { label, harusLebihDariNol = false, batasMaks } = params;
  const trimmed = raw.trim();
  if (!trimmed) {
    return {
      valid: false,
      value: null,
      error: `Masukkan ${label.toLowerCase()}.`,
    };
  }
  const normalized = trimmed.replace(",", ".");
  const parsed = Number(normalized);
  if (!Number.isFinite(parsed)) {
    return {
      valid: false,
      value: null,
      error: `${label} harus berupa angka.`,
    };
  }
  if (harusLebihDariNol ? parsed <= 0 : parsed < 0) {
    return {
      valid: false,
      value: null,
      error: harusLebihDariNol
        ? `${label} harus lebih dari 0.`
        : `${label} tidak boleh negatif.`,
    };
  }
  if (parsed > batasMaks) {
    return {
      valid: false,
      value: null,
      error: `${label} melebihi batas wajar maksimal ${batasMaks}.`,
    };
  }
  return { valid: true, value: parsed, error: null };
}
