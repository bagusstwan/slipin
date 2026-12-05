import type { PemohonPembiayaan } from "@/data/types";

export type LenderDemoMode = "normal" | "loading" | "empty";

export interface LenderListClientProps {
  lembagaNama: string;
  daftarPemohon: readonly PemohonPembiayaan[];
  tanggalHariIni: string;
}
