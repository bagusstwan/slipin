import type { ZonaCicilan } from "../data/types";

export function hitungCicilan(
  pokok: number,
  bungaTahunan: number,
  tenorBulan: number
): number {
  if (!Number.isFinite(pokok) || pokok < 0) {
    throw new RangeError(`Pokok pinjaman tidak valid: ${pokok}`);
  }
  if (!Number.isFinite(bungaTahunan) || bungaTahunan < 0) {
    throw new RangeError(`Bunga tahunan tidak valid: ${bungaTahunan}`);
  }
  if (!Number.isInteger(tenorBulan) || tenorBulan < 1) {
    throw new RangeError(
      `Tenor bulan harus bilangan bulat minimal 1: ${tenorBulan}`
    );
  }
  if (pokok === 0) {
    return 0;
  }
  if (bungaTahunan === 0) {
    return Math.round(pokok / tenorBulan);
  }
  const bungaBulanan = bungaTahunan / 12;
  const faktor = 1 - Math.pow(1 + bungaBulanan, -tenorBulan);
  return Math.round((pokok * bungaBulanan) / faktor);
}

export function rasioCicilan(cicilan: number, bersihRataRata: number): number {
  if (!Number.isFinite(cicilan) || cicilan < 0) {
    throw new RangeError(`Nilai cicilan tidak valid: ${cicilan}`);
  }
  if (!Number.isFinite(bersihRataRata)) {
    throw new RangeError(`Pendapatan bersih tidak valid: ${bersihRataRata}`);
  }
  if (bersihRataRata <= 0) {
    return cicilan === 0 ? 0 : Number.POSITIVE_INFINITY;
  }
  return cicilan / bersihRataRata;
}

export function zonaCicilan(rasio: number): ZonaCicilan {
  if (rasio <= 0.3) {
    return "aman";
  }
  if (rasio <= 0.4) {
    return "waspada";
  }
  return "berisiko";
}

export function sisaSetelahCicilan(
  bersihRataRata: number,
  cicilan: number
): number {
  return bersihRataRata - cicilan;
}

export function rasioSetelahPenurunan(
  cicilan: number,
  bersihRataRata: number,
  penurunan = 0.2
): number {
  if (!Number.isFinite(penurunan) || penurunan < 0 || penurunan >= 1) {
    throw new RangeError(`Persentase penurunan tidak valid: ${penurunan}`);
  }
  return rasioCicilan(cicilan, bersihRataRata * (1 - penurunan));
}
