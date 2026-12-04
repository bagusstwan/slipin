import type {
  BersihBulanPemohon,
  BiayaKategori,
  PendapatanPlatform,
  PenurunanBulan,
} from "../data/types";

export function totalBiaya(biaya: BiayaKategori): number {
  return (
    biaya.bensin +
    biaya.servis +
    biaya.pulsa +
    biaya.cicilanKendaraan +
    biaya.parkirTol +
    biaya.lainnya
  );
}

export function hitungKotor(bulan: PendapatanPlatform): number {
  return bulan.gojek + bulan.grab + bulan.maxim + (bulan.lainnya ?? 0);
}

export function hitungBersih(
  bulan: PendapatanPlatform,
  biaya: BiayaKategori | number
): number {
  const jumlahBiaya = typeof biaya === "number" ? biaya : totalBiaya(biaya);
  return hitungKotor(bulan) - jumlahBiaya;
}

export function rataRata(daftarAngka: readonly number[]): number {
  if (daftarAngka.length === 0) {
    return 0;
  }
  const total = daftarAngka.reduce((acc, nilai) => acc + nilai, 0);
  return total / daftarAngka.length;
}

export function kapasitasCicilanAman(
  bersihRataRata: number,
  batas = 0.3
): number {
  if (bersihRataRata <= 0 || batas <= 0) {
    return 0;
  }
  return Math.round(bersihRataRata * batas);
}

export function temukanPenurunan(
  bersihPerBulan: readonly BersihBulanPemohon[],
  ambangPersen = 10
): PenurunanBulan[] {
  const hasil: PenurunanBulan[] = [];
  for (let i = 1; i < bersihPerBulan.length; i++) {
    const sebelumnya = bersihPerBulan[i - 1].bersih;
    const saatIni = bersihPerBulan[i].bersih;
    if (sebelumnya > 0 && saatIni < sebelumnya) {
      const penurunan = (sebelumnya - saatIni) / sebelumnya;
      if (penurunan * 100 > ambangPersen) {
        hasil.push({
          bulan: bersihPerBulan[i].bulan,
          penurunan,
        });
      }
    }
  }
  return hasil;
}
