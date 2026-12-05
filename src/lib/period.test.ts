import { describe, expect, it } from "vitest";
import { PENDAPATAN_BULANAN } from "../data/pendapatan";
import { ambilPeriode, buatBannerPeriode, rentangPeriode } from "./period";

describe("ambilPeriode", () => {
  it("mengambil 3 bulan terakhir (Sep-Nov 2026) dalam urutan kronologis", () => {
    const hasil = ambilPeriode(PENDAPATAN_BULANAN, 3);
    expect(hasil.map((item) => item.bulan)).toEqual([
      "2026-09",
      "2026-10",
      "2026-11",
    ]);
  });

  it("mengambil 6 bulan terakhir (Jun-Nov 2026)", () => {
    const hasil = ambilPeriode(PENDAPATAN_BULANAN, 6);
    expect(hasil).toHaveLength(6);
    expect(hasil[0].bulan).toBe("2026-06");
    expect(hasil[5].bulan).toBe("2026-11");
  });

  it("mengembalikan seluruh 6 bulan tersedia saat memilih 12 bulan", () => {
    const hasil = ambilPeriode(PENDAPATAN_BULANAN, 12);
    expect(hasil.map((item) => item.bulan)).toEqual([
      "2026-06",
      "2026-07",
      "2026-08",
      "2026-09",
      "2026-10",
      "2026-11",
    ]);
  });

  it("mengembalikan seluruh data saat jumlah diminta lebih besar dari tersedia (24 bulan)", () => {
    const hasil = ambilPeriode(PENDAPATAN_BULANAN, 24);
    expect(hasil).toHaveLength(PENDAPATAN_BULANAN.length);
  });

  it("menjaga urutan kronologis walau array masukan teracak dan tidak memutasi asal", () => {
    const acak = [
      PENDAPATAN_BULANAN[5],
      PENDAPATAN_BULANAN[1],
      PENDAPATAN_BULANAN[3],
      PENDAPATAN_BULANAN[0],
      PENDAPATAN_BULANAN[4],
      PENDAPATAN_BULANAN[2],
    ];
    const snapshotBulan = acak.map((item) => item.bulan);

    const hasil = ambilPeriode(acak, 3);
    expect(hasil.map((item) => item.bulan)).toEqual([
      "2026-09",
      "2026-10",
      "2026-11",
    ]);
    expect(acak.map((item) => item.bulan)).toEqual(snapshotBulan);
  });

  it("mengembalikan array kosong jika data kosong atau jumlah <= 0", () => {
    expect(ambilPeriode([], 6)).toEqual([]);
    expect(ambilPeriode(PENDAPATAN_BULANAN, 0)).toEqual([]);
    expect(ambilPeriode(PENDAPATAN_BULANAN, -2)).toEqual([]);
  });
});

describe("buatBannerPeriode dan rentangPeriode", () => {
  it("menampilkan banner info 6 bulan saat memilih 12 bulan", () => {
    expect(rentangPeriode(PENDAPATAN_BULANAN)).toBe("Jun-Nov 2026");
    expect(buatBannerPeriode(PENDAPATAN_BULANAN, 12)).toBe(
      "Data tersedia untuk 6 bulan (Jun-Nov 2026)"
    );
    expect(buatBannerPeriode(PENDAPATAN_BULANAN, 6)).toBeNull();
  });

  it("menampilkan banner minimal 3 bulan saat data tersedia kurang dari 3 bulan", () => {
    const duaBulan = PENDAPATAN_BULANAN.slice(-2);
    expect(buatBannerPeriode(duaBulan, 6)).toContain("minimal 3 bulan");
  });
});
