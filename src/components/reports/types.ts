import type { IdMasaBerlakuTautan } from "@/data/laporan";
import type {
  BiayaBulan,
  KonsistensiPendapatan,
  Pekerja,
  PendapatanBulan,
  PihakAkses,
  PlatformId,
  PlatformInfo,
  SkenarioSimulasi,
  StatusAkses,
} from "@/data/types";

export type DemoReportMode = "normal" | "insufficient";

export interface TautanAktifState {
  id: string;
  lembaga: string;
  masaBerlakuId: IdMasaBerlakuTautan;
  masaBerlakuLabel: string;
  tanggalBerakhirIso: string;
  url: string;
  status: StatusAkses;
}

export interface ReportsClientProps {
  pendapatan: readonly PendapatanBulan[];
  biaya: readonly BiayaBulan[];
  pekerja: Pekerja;
  konsistensi: KonsistensiPendapatan;
  daftarPlatform: readonly PlatformInfo[];
  sumberTerpakai: readonly PlatformId[];
  skenarioSimulasi: SkenarioSimulasi;
  daftarPihakAkses: readonly PihakAkses[];
  tanggalHariIni: string;
}
