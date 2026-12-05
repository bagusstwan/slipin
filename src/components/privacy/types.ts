import type {
  BiayaBulan,
  KonsistensiPendapatan,
  Pekerja,
  PendapatanBulan,
  PihakAkses,
  RiwayatAkses,
} from "@/data/types";

export interface PrivacyClientProps {
  pekerja: Pekerja;
  pendapatan: readonly PendapatanBulan[];
  biaya: readonly BiayaBulan[];
  konsistensi: KonsistensiPendapatan;
  daftarAksesAwal: readonly PihakAkses[];
  riwayatAksesAwal: readonly RiwayatAkses[];
}
