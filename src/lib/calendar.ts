import { parseTanggalISO } from "./format";

const HARI_PER_BULAN = [
  31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31,
] as const;

export function isTahunKabisat(tahun: number): boolean {
  return (tahun % 4 === 0 && tahun % 100 !== 0) || tahun % 400 === 0;
}

export function jumlahHariPadaBulan(tahun: number, bulan: number): number {
  if (bulan === 2 && isTahunKabisat(tahun)) {
    return 29;
  }
  return HARI_PER_BULAN[bulan - 1];
}

function formatIsoTanggal(tahun: number, bulan: number, hari: number): string {
  const tahunStr = String(tahun).padStart(4, "0");
  const bulanStr = String(bulan).padStart(2, "0");
  const hariStr = String(hari).padStart(2, "0");
  return `${tahunStr}-${bulanStr}-${hariStr}`;
}

/**
 * Menambahkan sejumlah hari (bilangan bulat positif, nol, atau negatif) ke tanggal ISO
 * menggunakan aritmetika kalender Gregorian murni tanpa objek Date.
 */
export function tambahHari(isoTanggal: string, jumlahHari: number): string {
  if (!Number.isInteger(jumlahHari)) {
    throw new RangeError(`Jumlah hari harus bilangan bulat: ${jumlahHari}`);
  }

  const parsed = parseTanggalISO(isoTanggal);
  let { tahun, bulan } = parsed;
  let sisa = parsed.hari + jumlahHari;

  while (sisa > jumlahHariPadaBulan(tahun, bulan)) {
    sisa -= jumlahHariPadaBulan(tahun, bulan);
    bulan += 1;
    if (bulan > 12) {
      bulan = 1;
      tahun += 1;
    }
  }

  while (sisa < 1) {
    bulan -= 1;
    if (bulan < 1) {
      bulan = 12;
      tahun -= 1;
    }
    sisa += jumlahHariPadaBulan(tahun, bulan);
  }

  return formatIsoTanggal(tahun, bulan, sisa);
}
