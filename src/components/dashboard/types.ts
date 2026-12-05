import type {
  AktivitasTerbaru,
  BiayaBulan,
  KonsistensiPendapatan,
  PendapatanBulan,
} from "@/data/types";
import type { StatDelta } from "@/components/ui";
import type { PilihanPeriode } from "@/lib/period";

export type DemoStateMode = "normal" | "empty" | "loading" | "partial";

export interface RingkasanBulanDashboard {
  bulan: string;
  gojek: number;
  grab: number;
  maxim: number;
  kotor: number;
  biaya: number;
  bersih: number;
}

export interface DashboardSummaryMetrics {
  kotorFormatted: string;
  kotorExact: string;
  kotorDelta?: StatDelta;
  biayaFormatted: string;
  biayaExact: string;
  biayaDelta?: StatDelta;
  bersihFormatted: string;
  bersihDelta?: StatDelta;
  kapasitasFormatted: string;
  rentangLabel: string;
  bannerMessage: string | null;
  bulanTerisi: number;
  cukupUntukLaporan: boolean;
}

export interface DashboardClientProps {
  pendapatan: readonly PendapatanBulan[];
  biaya: readonly BiayaBulan[];
  konsistensi: KonsistensiPendapatan;
  aktivitas: readonly AktivitasTerbaru[];
}

export interface DemoModeOption {
  id: DemoStateMode;
  label: string;
}

export const DEMO_MODE_OPTIONS: readonly DemoModeOption[] = [
  { id: "normal", label: "Normal" },
  { id: "empty", label: "Kosong" },
  { id: "loading", label: "Memuat" },
  { id: "partial", label: "Data kurang dari 3 bulan" },
];

export const PERIODE_OPTIONS: readonly {
  value: PilihanPeriode;
  label: string;
}[] = [
  { value: 3, label: "3 bulan" },
  { value: 6, label: "6 bulan" },
  { value: 12, label: "12 bulan" },
];
