import type { KunciKategoriBiaya } from "@/data/asumsiBiaya";
import type { BiayaBulan, BiayaKategori, PendapatanBulan } from "@/data/types";
import {
  bersihDraf,
  totalBiayaDraf,
  validasiNominalBiaya,
} from "@/lib/expense";
import { hitungKotor } from "@/lib/income";
import type {
  AllMonthsDraftMap,
  FieldErrorsMap,
  MonthExpenseDraft,
} from "./types";

export const DRAFT_STORAGE_KEY = "slipin:draf-biaya:v1";

const KATEGORI_KEYS: readonly KunciKategoriBiaya[] = [
  "bensin",
  "servis",
  "pulsa",
  "cicilanKendaraan",
  "parkirTol",
  "lainnya",
];

export function buatDrafAwalBulan(biaya: BiayaKategori): MonthExpenseDraft {
  return {
    nilai: {
      bensin: String(biaya.bensin),
      servis: String(biaya.servis),
      pulsa: String(biaya.pulsa),
      cicilanKendaraan: String(biaya.cicilanKendaraan),
      parkirTol: String(biaya.parkirTol),
      lainnya: String(biaya.lainnya),
    },
    catatan: {
      bensin: "",
      servis: "",
      pulsa: "",
      cicilanKendaraan: "",
      parkirTol: "",
      lainnya: "",
    },
  };
}

export function buatPetaDrafAwal(
  biayaAwal: readonly BiayaBulan[]
): AllMonthsDraftMap {
  const hasil: AllMonthsDraftMap = {};
  for (const item of biayaAwal) {
    hasil[item.bulan] = buatDrafAwalBulan(item);
  }
  return hasil;
}

export function parseStoredDraft(
  rawJson: string | null,
  biayaAwal: readonly BiayaBulan[]
): AllMonthsDraftMap | null {
  if (!rawJson) {
    return null;
  }
  try {
    const parsed = JSON.parse(rawJson) as unknown;
    if (!parsed || typeof parsed !== "object") {
      return null;
    }
    const base = buatPetaDrafAwal(biayaAwal);
    const source = parsed as Record<string, unknown>;
    let anyValid = false;

    for (const item of biayaAwal) {
      const monthRaw = source[item.bulan];
      if (!monthRaw || typeof monthRaw !== "object") {
        continue;
      }
      const m = monthRaw as Record<string, unknown>;
      const nilaiRaw =
        m.nilai && typeof m.nilai === "object"
          ? (m.nilai as Record<string, unknown>)
          : null;
      const catatanRaw =
        m.catatan && typeof m.catatan === "object"
          ? (m.catatan as Record<string, unknown>)
          : null;

      if (nilaiRaw || catatanRaw) {
        anyValid = true;
        const nextNilai = { ...base[item.bulan].nilai };
        const nextCatatan = { ...base[item.bulan].catatan };
        for (const k of KATEGORI_KEYS) {
          if (nilaiRaw && typeof nilaiRaw[k] === "string") {
            nextNilai[k] = nilaiRaw[k] as string;
          }
          if (catatanRaw && typeof catatanRaw[k] === "string") {
            nextCatatan[k] = catatanRaw[k] as string;
          }
        }
        base[item.bulan] = { nilai: nextNilai, catatan: nextCatatan };
      }
    }
    return anyValid ? base : null;
  } catch {
    return null;
  }
}

export function validasiSemuaBaris(draft: MonthExpenseDraft): {
  errors: FieldErrorsMap;
  parsedValues: BiayaKategori;
  isValid: boolean;
} {
  const errors: FieldErrorsMap = {};
  const parsedValues: BiayaKategori = {
    bensin: 0,
    servis: 0,
    pulsa: 0,
    cicilanKendaraan: 0,
    parkirTol: 0,
    lainnya: 0,
  };

  let isValid = true;
  for (const key of KATEGORI_KEYS) {
    const res = validasiNominalBiaya(draft.nilai[key]);
    if (!res.valid || res.value === null) {
      errors[key] = res.error ?? "Nominal tidak valid.";
      isValid = false;
    } else {
      parsedValues[key] = res.value;
    }
  }

  return { errors, parsedValues, isValid };
}

export function hitungRingkasanBulan(params: {
  bulan: string;
  pendapatan: readonly PendapatanBulan[];
  draft: MonthExpenseDraft;
}): {
  kotor: number;
  totalBiaya: number;
  bersih: number;
  hasInvalidInput: boolean;
} {
  const { bulan, pendapatan, draft } = params;
  const pBulan = pendapatan.find((p) => p.bulan === bulan);
  const kotor = pBulan ? hitungKotor(pBulan) : 0;

  let total = 0;
  let hasInvalidInput = false;
  for (const key of KATEGORI_KEYS) {
    const check = validasiNominalBiaya(draft.nilai[key]);
    if (check.valid && check.value !== null) {
      total += check.value;
    } else {
      hasInvalidInput = true;
    }
  }

  const totalNormalized = totalBiayaDraf({
    bensin: 0,
    servis: 0,
    pulsa: 0,
    cicilanKendaraan: 0,
    parkirTol: 0,
    lainnya: total,
  });

  return {
    kotor,
    totalBiaya: totalNormalized,
    bersih: bersihDraf(kotor, totalNormalized),
    hasInvalidInput,
  };
}
