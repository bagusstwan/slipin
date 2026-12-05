import { describe, expect, it } from "vitest";
import { BIAYA_BULANAN } from "../data/biaya";
import { PENDAPATAN_BULANAN } from "../data/pendapatan";
import {
  bersihDraf,
  MAX_BIAYA_KATEGORI_NOMINAL,
  perkirakanBensin,
  totalBiayaDraf,
  validasiNominalBiaya,
} from "./expense";
import { hitungKotor } from "./income";

describe("perhitungan draf biaya dan pendapatan bersih", () => {
  it("menjumlahkan total enam kategori biaya Nov 2026 dengan tepat", () => {
    const novBiaya = BIAYA_BULANAN[BIAYA_BULANAN.length - 1];
    expect(totalBiayaDraf(novBiaya)).toBe(1_930_000);
  });

  it("menghitung pendapatan bersih draf dari kotor dikurangi total biaya", () => {
    const novPendapatan = PENDAPATAN_BULANAN[PENDAPATAN_BULANAN.length - 1];
    const novBiaya = BIAYA_BULANAN[BIAYA_BULANAN.length - 1];
    const kotor = hitungKotor(novPendapatan);
    const total = totalBiayaDraf(novBiaya);

    expect(kotor).toBe(5_640_000);
    expect(bersihDraf(kotor, total)).toBe(3_710_000);
  });
});

describe("perkirakanBensin", () => {
  it("menghitung perkiraan bensin dari jarak, konsumsi, dan harga", () => {
    expect(perkirakanBensin(2_500, 40, 10_000)).toBe(625_000);
  });

  it("membulatkan hasil perkiraan ke rupiah penuh terdekat", () => {
    // 1000 / 30 * 10000 = 333333.333... -> 333333
    expect(perkirakanBensin(1_000, 30, 10_000)).toBe(333_333);
    // 1000 / 3 * 2 = 666.666... -> 667
    expect(perkirakanBensin(1_000, 3, 2)).toBe(667);
  });

  it("melempar RangeError bila konsumsi <= 0 atau nilai negatif", () => {
    expect(() => perkirakanBensin(1_000, 0, 10_000)).toThrow(RangeError);
    expect(() => perkirakanBensin(-100, 40, 10_000)).toThrow(RangeError);
    expect(() => perkirakanBensin(1_000, 40, -1)).toThrow(RangeError);
  });
});

describe("validasiNominalBiaya", () => {
  it("menerima nol dan angka bulat dalam batas wajar", () => {
    expect(validasiNominalBiaya("0")).toEqual({
      valid: true,
      value: 0,
      error: null,
    });
    expect(validasiNominalBiaya("730000")).toEqual({
      valid: true,
      value: 730_000,
      error: null,
    });
  });

  it("menolak string kosong atau spasi saja", () => {
    const res = validasiNominalBiaya("   ");
    expect(res.valid).toBe(false);
    expect(res.error).toContain("Masukkan nominal");
  });

  it("menolak angka negatif dan karakter huruf", () => {
    expect(validasiNominalBiaya("-15000").valid).toBe(false);
    expect(validasiNominalBiaya("abc").valid).toBe(false);
  });

  it("menolak angka desimal (titik maupun koma)", () => {
    expect(validasiNominalBiaya("150000.5").valid).toBe(false);
    expect(validasiNominalBiaya("150000,5").valid).toBe(false);
  });

  it("menolak nominal di atas batas wajar maksimal dan menerima tepat di batas atas", () => {
    expect(validasiNominalBiaya(String(MAX_BIAYA_KATEGORI_NOMINAL)).valid).toBe(
      true
    );
    const lebih = validasiNominalBiaya(String(MAX_BIAYA_KATEGORI_NOMINAL + 1));
    expect(lebih.valid).toBe(false);
    expect(lebih.error).toContain("batas wajar");
  });
});
