import { formatRentangBulan } from "./format";

export type PilihanPeriode = 3 | 6 | 12;

export const PILIHAN_PERIODE: readonly PilihanPeriode[] = [3, 6, 12];

export interface ItemBerbulan {
  bulan: string;
}

/**
 * Mengambil N bulan terakhir dalam urutan kronologis naik tanpa mengubah array asal.
 */
export function ambilPeriode<T extends ItemBerbulan>(
  data: readonly T[],
  jumlahBulan: number
): T[] {
  if (data.length === 0 || !Number.isFinite(jumlahBulan) || jumlahBulan <= 0) {
    return [];
  }

  const terurut = [...data].sort((a, b) =>
    a.bulan < b.bulan ? -1 : a.bulan > b.bulan ? 1 : 0
  );
  const batas = Math.floor(jumlahBulan);
  if (batas >= terurut.length) {
    return terurut;
  }
  return terurut.slice(terurut.length - batas);
}

/**
 * Menghasilkan rentang label bulan ("Jun-Nov 2026") dari irisan data berbulan.
 */
export function rentangPeriode<T extends ItemBerbulan>(
  data: readonly T[]
): string {
  if (data.length === 0) {
    return "";
  }
  const terurut = ambilPeriode(data, data.length);
  return formatRentangBulan(
    terurut[0].bulan,
    terurut[terurut.length - 1].bulan
  );
}

/**
 * Menghasilkan pesan banner info saat data tersedia kurang dari 3 bulan
 * atau ketika periode yang diminta lebih panjang daripada data yang tersedia.
 */
export function buatBannerPeriode<T extends ItemBerbulan>(
  dataTersedia: readonly T[],
  jumlahDiminta: number
): string | null {
  if (dataTersedia.length === 0) {
    return null;
  }
  if (dataTersedia.length < 3) {
    return "Data tersedia kurang dari 3 bulan. Laporan pendapatan membutuhkan minimal 3 bulan catatan.";
  }
  if (jumlahDiminta > dataTersedia.length) {
    const rentang = rentangPeriode(dataTersedia);
    return `Data tersedia untuk ${dataTersedia.length} bulan (${rentang})`;
  }
  return null;
}
