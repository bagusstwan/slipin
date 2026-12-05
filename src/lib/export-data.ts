import type {
  BiayaBulan,
  KonsistensiPendapatan,
  Pekerja,
  PendapatanBulan,
  PihakAkses,
  RiwayatAkses,
} from "../data/types";

export const KATA_KONFIRMASI_HAPUS = "HAPUS";
export const NAMA_FILE_EKSPOR_PRIBADI = "slipin-data-andi-saputra.json";

export interface PayloadEksporDataPekerja {
  pekerja: Pekerja;
  pendapatan: readonly PendapatanBulan[];
  biaya: readonly BiayaBulan[];
  konsistensi: KonsistensiPendapatan;
  daftarAkses: readonly PihakAkses[];
  riwayatAkses: readonly RiwayatAkses[];
}

export function isKonfirmasiHapusValid(masukan: string): boolean {
  return masukan === KATA_KONFIRMASI_HAPUS;
}

export function susunPayloadEksporData(
  params: PayloadEksporDataPekerja
): PayloadEksporDataPekerja {
  return {
    pekerja: params.pekerja,
    pendapatan: params.pendapatan,
    biaya: params.biaya,
    konsistensi: params.konsistensi,
    daftarAkses: params.daftarAkses,
    riwayatAkses: params.riwayatAkses,
  };
}

export function urutkanRiwayatTerbaru(
  riwayat: readonly RiwayatAkses[]
): RiwayatAkses[] {
  return [...riwayat].sort((a, b) =>
    a.tanggal > b.tanggal ? -1 : a.tanggal < b.tanggal ? 1 : 0
  );
}
