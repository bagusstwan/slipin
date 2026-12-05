import type { JenisPembiayaan, SkenarioSimulasi } from "@/data/types";

export interface SimulationClientProps {
  bersihRataRata: number;
  defaultSkenario: SkenarioSimulasi;
}

export interface SimulationErrors {
  pokok?: string;
  tenor?: string;
  bunga?: string;
}

export interface SimulationDraft {
  jenisPembiayaan: JenisPembiayaan;
  pokokRaw: string;
  tenorRaw: string;
  bungaRaw: string;
}
