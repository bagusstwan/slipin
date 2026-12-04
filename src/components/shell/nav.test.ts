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

  it("tidak mengaktifkan /app ketika berada di /app/biaya atau sub-rute lain", () => {
    expect(isNavActive("/app/biaya", "/app")).toBe(false);
    expect(isNavActive("/app/sumber", "/app")).toBe(false);
    expect(isNavActive("/app/privasi", "/app")).toBe(false);
  });

  it("mengaktifkan item menu saat pathname sama persis atau berawalan prefix anak", () => {
    expect(isNavActive("/app/simulasi", "/app/simulasi")).toBe(true);
    expect(isNavActive("/app/simulasi/detail", "/app/simulasi")).toBe(true);
    expect(isNavActive("/app/laporan/cetak", "/app/laporan")).toBe(true);
    expect(isNavActive("/app/laporan-lain", "/app/laporan")).toBe(false);
  });

  it("tidak mengaktifkan menu pekerja pada rute asing", () => {
    for (const item of PEKERJA_NAV_ITEMS) {
      expect(isNavActive("/pembiayaan", item.href)).toBe(false);
      expect(isNavActive("/masuk", item.href)).toBe(false);
    }
  });
});

describe("judulHalaman", () => {
  it("mengembalikan judul sesuai tiap menu pekerja", () => {
    expect(judulHalaman("/app")).toBe("Ringkasan");
    expect(judulHalaman("/app/sumber")).toBe("Sumber Data");
    expect(judulHalaman("/app/biaya")).toBe("Biaya");
    expect(judulHalaman("/app/simulasi")).toBe("Simulasi");
    expect(judulHalaman("/app/laporan")).toBe("Laporan");
    expect(judulHalaman("/app/privasi")).toBe("Privasi");
    expect(judulHalaman("/app/simulasi/baru")).toBe("Simulasi");
  });

  it("mengembalikan judul default untuk rute yang tidak dikenal", () => {
    expect(judulHalaman("/pembiayaan")).toBe("Slipin");
    expect(judulHalaman("/tidak-ada")).toBe("Slipin");
  });
});

describe("findNavByQuery", () => {
  it("menemukan halaman yang cocok dan mengembalikan undefined bila kosong atau tidak cocok", () => {
    expect(findNavByQuery("simulasi")?.href).toBe("/app/simulasi");
    expect(findNavByQuery("  SUMBER  ")?.href).toBe("/app/sumber");
    expect(findNavByQuery("zzz")).toBeUndefined();
    expect(findNavByQuery("   ")).toBeUndefined();
  });
});
