import { describe, expect, it } from "vitest";
import {
  formatBulan,
  formatJuta,
  formatPersen,
  formatRentangBulan,
  formatRupiah,
  formatTanggal,
} from "./format";

describe("formatRupiah", () => {
  it("memformat bilangan bulat positif dan negatif dengan spasi biasa", () => {
    const hasil = formatRupiah(3_710_000);
    expect(hasil).toBe("Rp 3.710.000");
    expect(hasil).not.toContain("\u00A0");
    expect(formatRupiah(-1_000)).toBe("-Rp 1.000");
    expect(formatRupiah(0)).toBe("Rp 0");
  });
});

describe("formatJuta", () => {
  it("memformat nilai jutaan dengan dua desimal koma dan fallback di bawah 1 juta", () => {
    expect(formatJuta(5_168_333)).toBe("5,17 jt");
    expect(formatJuta(3_370_000)).toBe("3,37 jt");
    expect(formatJuta(1_011_000)).toBe("1,01 jt");
    expect(formatJuta(850_000)).toBe("Rp 850.000");
  });
});

describe("formatPersen", () => {
  it("memformat pecahan ke persen dengan koma desimal", () => {
    expect(formatPersen(0.4606)).toBe("46%");
    expect(formatPersen(0.3525, 1)).toBe("35,3%");
  });
});

describe("format tanggal dan bulan", () => {
  it("memformat tanggal, bulan, dan rentang bulan dalam bahasa Indonesia", () => {
    expect(formatTanggal("2026-12-12")).toBe("12 Des 2026");
    expect(formatBulan("2026-08")).toBe("Agu 2026");
    expect(formatRentangBulan("2026-06", "2026-11")).toBe("Jun-Nov 2026");
    expect(formatRentangBulan("2026-11", "2027-02")).toBe("Nov 2026-Feb 2027");
  });

  it("melempar RangeError untuk input tanggal atau bulan tidak valid", () => {
    expect(() => formatTanggal("2026-13-01")).toThrow(RangeError);
    expect(() => formatTanggal("2026-02-30")).toThrow(RangeError);
    expect(() => formatTanggal("12-12-2026")).toThrow(RangeError);
    expect(() => formatBulan("2026-00")).toThrow(RangeError);
    expect(() => formatRentangBulan("2026-11", "2026-06")).toThrow(RangeError);
  });
});
