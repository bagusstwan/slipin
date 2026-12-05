import type {
  AsumsiPerkiraanBensin,
  InfoKategoriBiaya,
  KunciKategoriBiaya,
} from "@/data/asumsiBiaya";
import type { BiayaBulan, PendapatanBulan } from "@/data/types";

export type NominalInputsMap = Record<KunciKategoriBiaya, string>;
export type CatatanInputsMap = Record<KunciKategoriBiaya, string>;

export interface MonthExpenseDraft {
  nilai: NominalInputsMap;
  catatan: CatatanInputsMap;
}

export type AllMonthsDraftMap = Record<string, MonthExpenseDraft>;

export type FieldErrorsMap = Partial<Record<KunciKategoriBiaya, string>>;

export interface ExpensesClientProps {
  pendapatan: readonly PendapatanBulan[];
  biayaAwal: readonly BiayaBulan[];
  kategoriMeta: readonly InfoKategoriBiaya[];
  asumsiBensin: AsumsiPerkiraanBensin;
}
