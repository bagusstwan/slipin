import { describe, expect, it } from "vitest";
import {
  formatBulanSingkat,
  formatTickJuta,
  hindariTabrakanLabel,
  niceTicks,
  skalaLinear,
  tataLetakTumpuk,
} from "./chart";

describe("skalaLinear", () => {
  it("memetakan batas bawah dan batas atas domain secara akurat", () => {
    const scale = skalaLinear([0, 8_000_000], [200, 0]);
    expect(scale(0)).toBe(200);
    expect(scale(8_000_000)).toBe(0);
    expect(scale(4_000_000)).toBe(100);
  });

  it("aman saat domain bernilai tunggal tanpa pembagian nol", () => {
    const scale = skalaLinear([5, 5], [120, 20]);
    expect(scale(5)).toBe(120);
  });
});

describe("niceTicks", () => {
  it("menghasilkan tick bulat yang mencakup 0 sampai 7.400.000 dengan maksimal 5 tick", () => {
    const ticks = niceTicks(0, 7_400_000, 5);
    expect(ticks.length).toBeLessThanOrEqual(5);
    expect(ticks[0]).toBe(0);
    expect(ticks[ticks.length - 1]).toBeGreaterThanOrEqual(7_400_000);
    expect(ticks).toEqual([0, 2_000_000, 4_000_000, 6_000_000, 8_000_000]);
  });

  it("menghasilkan kelipatan 500 ribu atau 1 juta untuk rentang lebih kecil", () => {
    const ticksSmall = niceTicks(0, 1_800_000, 5);
    expect(ticksSmall).toEqual([0, 500_000, 1_000_000, 1_500_000, 2_000_000]);

    const ticksMid = niceTicks(0, 3_750_000, 5);
    expect(ticksMid).toEqual([0, 1_000_000, 2_000_000, 3_000_000, 4_000_000]);
  });

  it("menangani rentang nol tanpa gagal", () => {
    const ticks = niceTicks(0, 0, 5);
    expect(ticks.length).toBeGreaterThanOrEqual(2);
    expect(ticks[0]).toBe(0);
  });
});

describe("tataLetakTumpuk", () => {
  it("jumlah tinggi segmen sama dengan tinggi batang total", () => {
    const baselineY = 200;
    const scaleY = skalaLinear([0, 6_000_000], [baselineY, 20]);
    const layout = tataLetakTumpuk(
      [
        { id: "gojek", value: 3_000_000 },
        { id: "grab", value: 1_500_000 },
        { id: "maxim", value: 750_000 },
      ],
      baselineY,
      scaleY
    );

    const sumHeight = layout.reduce((acc, item) => acc + item.height, 0);
    const totalExpected = baselineY - scaleY(5_250_000);

    expect(layout).toHaveLength(3);
    expect(sumHeight).toBeCloseTo(totalExpected, 5);
    expect(layout[0].bottom).toBe(baselineY);
    expect(layout[1].bottom).toBeCloseTo(layout[0].y, 5);
    expect(layout[2].bottom).toBeCloseTo(layout[1].y, 5);
  });

  it("menjepit nilai negatif menjadi tinggi nol", () => {
    const scaleY = skalaLinear([0, 100], [100, 0]);
    const layout = tataLetakTumpuk(
      [
        { id: "a", value: -20 },
        { id: "b", value: 50 },
      ],
      100,
      scaleY
    );

    expect(layout[0].height).toBe(0);
    expect(layout[1].height).toBe(50);
  });
});

describe("hindariTabrakanLabel", () => {
  it("memisahkan label yang bertumpuk agar berjarak minimal 14px dan menjaga urutan", () => {
    const adjusted = hindariTabrakanLabel(
      [
        { id: "a", y: 50 },
        { id: "b", y: 52 },
        { id: "c", y: 55 },
      ],
      [10, 200],
      14
    );

    expect(adjusted[0].y).toBeLessThanOrEqual(adjusted[1].y - 14);
    expect(adjusted[1].y).toBeLessThanOrEqual(adjusted[2].y - 14);
    expect(adjusted[0].y).toBeGreaterThanOrEqual(10);
    expect(adjusted[2].y).toBeLessThanOrEqual(200);
  });

  it("mendorong label ke atas bila menyentuh batas bawah area", () => {
    const adjusted = hindariTabrakanLabel(
      [
        { id: "a", y: 185 },
        { id: "b", y: 192 },
        { id: "c", y: 196 },
      ],
      [10, 200],
      14
    );

    expect(adjusted[2].y).toBeLessThanOrEqual(200);
    expect(adjusted[1].y).toBeLessThanOrEqual(adjusted[2].y - 14);
    expect(adjusted[0].y).toBeLessThanOrEqual(adjusted[1].y - 14);
    expect(adjusted[0].y).toBeGreaterThanOrEqual(10);
  });
});

describe("formatTickJuta & formatBulanSingkat", () => {
  it("memformat nilai tick sumbu Y dan label bulan singkat secara konsisten", () => {
    expect(formatTickJuta(0)).toBe("Rp 0");
    expect(formatTickJuta(500_000)).toBe("Rp 500.000");
    expect(formatTickJuta(2_000_000)).toBe("Rp 2 jt");
    expect(formatTickJuta(1_500_000)).toBe("Rp 1,5 jt");
    expect(formatBulanSingkat("2026-06")).toBe("Jun");
    expect(formatBulanSingkat("2026-11")).toBe("Nov");
  });
});
