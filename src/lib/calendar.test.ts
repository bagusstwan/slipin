import { describe, expect, it } from "vitest";
import { tambahHari } from "./calendar";

describe("tambahHari (aritmetika kalender tanpa Date)", () => {
  it("menambah 24 jam (+1 hari) dan 7 hari dari DEMO_TODAY 2026-12-03", () => {
    expect(tambahHari("2026-12-03", 1)).toBe("2026-12-04");
    expect(tambahHari("2026-12-03", 7)).toBe("2026-12-10");
  });

  it("melewati pergantian bulan dan pergantian tahun dengan benar (+30 hari)", () => {
    expect(tambahHari("2026-12-03", 30)).toBe("2027-01-02");
    expect(tambahHari("2026-12-31", 1)).toBe("2027-01-01");
    expect(tambahHari("2026-04-30", 1)).toBe("2026-05-01");
  });

  it("menangani tahun kabisat kelipatan 4 dengan benar termasuk 29 Februari", () => {
    expect(tambahHari("2024-02-28", 1)).toBe("2024-02-29");
    expect(tambahHari("2024-02-29", 1)).toBe("2024-03-01");
    expect(tambahHari("2024-02-28", 366)).toBe("2025-02-28");
  });

  it("membedakan tahun abad kabisat (2000) dan bukan kabisat (2100)", () => {
    expect(tambahHari("2000-02-28", 1)).toBe("2000-02-29");
    expect(tambahHari("2100-02-28", 1)).toBe("2100-03-01");
    expect(tambahHari("2026-02-28", 1)).toBe("2026-03-01");
  });

  it("mendukung selisih nol dan mundur hari melewati awal bulan dan tahun", () => {
    expect(tambahHari("2026-12-03", 0)).toBe("2026-12-03");
    expect(tambahHari("2027-01-02", -30)).toBe("2026-12-03");
    expect(tambahHari("2024-03-01", -1)).toBe("2024-02-29");
  });

  it("melempar RangeError jika tanggal tidak valid atau jumlahHari bukan integer", () => {
    expect(() => tambahHari("2026-02-29", 1)).toThrow(RangeError);
    expect(() => tambahHari("2026-12-03", 1.5)).toThrow(RangeError);
  });
});
