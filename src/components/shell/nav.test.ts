import { describe, expect, it } from "vitest";
import {
  PEKERJA_NAV_ITEMS,
  findNavByQuery,
  isNavActive,
  judulHalaman,
} from "./nav";

describe("isNavActive", () => {
  it("mengaktifkan /app hanya jika pathname persis /app", () => {
    expect(isNavActive("/app", "/app")).toBe(true);
    expect(isNavActive("/app/", "/app")).toBe(true);
  });

  it("tidak mengaktifkan /app ketika berada di /app/expenses atau sub-rute lain", () => {
    expect(isNavActive("/app/expenses", "/app")).toBe(false);
    expect(isNavActive("/app/sources", "/app")).toBe(false);
    expect(isNavActive("/app/privacy", "/app")).toBe(false);
  });

  it("mengaktifkan item menu saat pathname sama persis atau berawalan prefix anak", () => {
    expect(isNavActive("/app/simulation", "/app/simulation")).toBe(true);
    expect(isNavActive("/app/simulation/detail", "/app/simulation")).toBe(true);
    expect(isNavActive("/app/reports/print", "/app/reports")).toBe(true);
    expect(isNavActive("/app/reports-other", "/app/reports")).toBe(false);
  });

  it("tidak mengaktifkan menu pekerja pada rute asing", () => {
    for (const item of PEKERJA_NAV_ITEMS) {
      expect(isNavActive("/lender", item.href)).toBe(false);
      expect(isNavActive("/sign-in", item.href)).toBe(false);
    }
  });
});

describe("judulHalaman", () => {
  it("mengembalikan judul sesuai tiap menu pekerja", () => {
    expect(judulHalaman("/app")).toBe("Ringkasan");
    expect(judulHalaman("/app/sources")).toBe("Sumber Data");
    expect(judulHalaman("/app/expenses")).toBe("Biaya");
    expect(judulHalaman("/app/simulation")).toBe("Simulasi");
    expect(judulHalaman("/app/reports")).toBe("Laporan");
    expect(judulHalaman("/app/privacy")).toBe("Privasi");
    expect(judulHalaman("/app/simulation/baru")).toBe("Simulasi");
  });

  it("mengembalikan judul default untuk rute yang tidak dikenal", () => {
    expect(judulHalaman("/lender")).toBe("Slipin");
    expect(judulHalaman("/not-found")).toBe("Slipin");
  });
});

describe("findNavByQuery", () => {
  it("menemukan halaman yang cocok dan mengembalikan undefined bila kosong atau tidak cocok", () => {
    expect(findNavByQuery("simulasi")?.href).toBe("/app/simulation");
    expect(findNavByQuery("  SUMBER  ")?.href).toBe("/app/sources");
    expect(findNavByQuery("zzz")).toBeUndefined();
    expect(findNavByQuery("   ")).toBeUndefined();
  });
});
