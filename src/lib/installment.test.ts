import { describe, expect, it } from "vitest";
import { SKENARIO_SIMULASI_DEFAULT } from "../data/konstanta";
import {
  hitungCicilan,
  rasioCicilan,
  rasioSetelahPenurunan,
  sisaSetelahCicilan,
  zonaCicilan,
} from "./installment";

describe("hitungCicilan", () => {
  it("menghitung anuitas bulanan sesuai nilai acuan", () => {
    expect(
      Math.abs(hitungCicilan(180_000_000, 0.05, 240) - 1_187_920)
    ).toBeLessThanOrEqual(1);
    expect(
      Math.abs(hitungCicilan(150_000_000, 0.05, 240) - 989_934)
    ).toBeLessThanOrEqual(1);
    expect(
      Math.abs(hitungCicilan(25_000_000, 0.12, 36) - 830_358)
    ).toBeLessThanOrEqual(1);
    expect(hitungCicilan(12_000_000, 0, 24)).toBe(500_000);
    expect(hitungCicilan(0, 0.05, 12)).toBe(0);
  });

  it("melempar RangeError untuk input tidak valid", () => {
    expect(() => hitungCicilan(-1_000_000, 0.05, 12)).toThrow(RangeError);
    expect(() => hitungCicilan(10_000_000, -0.01, 12)).toThrow(RangeError);
    expect(() => hitungCicilan(10_000_000, 0.05, 0)).toThrow(RangeError);
    expect(() => hitungCicilan(10_000_000, 0.05, 12.5)).toThrow(RangeError);
  });
});

describe("skenario KPR 180 juta dan batas zona", () => {
  it("menempatkan skenario KPR 180 juta di zona waspada dan berisiko saat turun 20%", () => {
    const bersihRataRata = 3_370_000;
    const cicilan = hitungCicilan(
      SKENARIO_SIMULASI_DEFAULT.pokok,
      SKENARIO_SIMULASI_DEFAULT.bungaTahunan,
      SKENARIO_SIMULASI_DEFAULT.tenorBulan
    );
    const rasio = rasioCicilan(cicilan, bersihRataRata);
    expect(rasio).toBeCloseTo(0.3525, 3);
    expect(zonaCicilan(rasio)).toBe("waspada");
    expect(
      Math.abs(sisaSetelahCicilan(bersihRataRata, cicilan) - 2_182_080)
    ).toBeLessThanOrEqual(1);

    const rasioTurun = rasioSetelahPenurunan(cicilan, bersihRataRata, 0.2);
    expect(rasioTurun).toBeCloseTo(0.4406, 3);
    expect(zonaCicilan(rasioTurun)).toBe("berisiko");
  });

  it("menguji batas ambang zona cicilan tanpa celah", () => {
    expect(zonaCicilan(0.3)).toBe("aman");
    expect(zonaCicilan(0.3001)).toBe("waspada");
    expect(zonaCicilan(0.4)).toBe("waspada");
    expect(zonaCicilan(0.4001)).toBe("berisiko");
  });
});
