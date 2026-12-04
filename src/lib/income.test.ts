import { describe, expect, it } from "vitest";
import { BIAYA_BULANAN } from "../data/biaya";
import { PENDAPATAN_BULANAN } from "../data/pendapatan";
import {
  hitungBersih,
  hitungKotor,
  kapasitasCicilanAman,
  rataRata,
  temukanPenurunan,
  totalBiaya,
} from "./income";

describe("kalkulasi pendapatan", () => {
  const kotorPerBulan = PENDAPATAN_BULANAN.map(hitungKotor);
  const biayaPerBulan = BIAYA_BULANAN.map(totalBiaya);
  const bersihPerBulan = PENDAPATAN_BULANAN.map((p, index) => ({
    bulan: p.bulan,
    bersih: hitungBersih(p, BIAYA_BULANAN[index]),
  }));

  it("menghasilkan kotor dan bersih tiap bulan persis seperti tabel bagian 7", () => {
    expect(kotorPerBulan).toEqual([
      4_980_000, 5_040_000, 5_260_000, 4_640_000, 5_450_000, 5_640_000,
    ]);
    expect(bersihPerBulan.map((item) => item.bersih)).toEqual([
      3_270_000, 3_280_000, 3_440_000, 2_950_000, 3_570_000, 3_710_000,
    ]);
  });

  it("menghitung rata-rata kotor, biaya, bersih, dan kapasitas cicilan aman", () => {
    const rataBersih = rataRata(bersihPerBulan.map((item) => item.bersih));
    expect(rataBersih).toBe(3_370_000);
    expect(kapasitasCicilanAman(rataBersih)).toBe(1_011_000);
    expect(Math.round(rataRata(kotorPerBulan))).toBe(5_168_333);
    expect(Math.round(rataRata(biayaPerBulan))).toBe(1_798_333);
  });

  it("mendeteksi penurunan bulan September 2026 sekitar 14,2%", () => {
    const penurunan = temukanPenurunan(bersihPerBulan);
    expect(penurunan).toHaveLength(1);
    expect(penurunan[0].bulan).toBe("2026-09");
    expect(penurunan[0].penurunan).toBeCloseTo(0.1424, 3);
  });
});
