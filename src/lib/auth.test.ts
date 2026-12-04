import { describe, expect, it } from "vitest";
import {
  KODE_OTP_PROTOTYPE,
  maskPonsel,
  normalisasiPonsel,
  tujuanSetelahMasuk,
  validasiPonsel,
} from "./auth";

describe("normalisasiPonsel", () => {
  it("menyeragamkan awalan 08xx, 8xx, +628xx, dan 628xx menjadi digit nasional tanpa 0 awal", () => {
    expect(normalisasiPonsel("081234564821")).toBe("81234564821");
    expect(normalisasiPonsel("81234564821")).toBe("81234564821");
    expect(normalisasiPonsel("+6281234564821")).toBe("81234564821");
    expect(normalisasiPonsel("6281234564821")).toBe("81234564821");
  });

  it("membersihkan spasi, tanda hubung, dan +6208xx", () => {
    expect(normalisasiPonsel("+62 812-3456-4821")).toBe("81234564821");
    expect(normalisasiPonsel("+62 0812 3456 4821")).toBe("81234564821");
  });
});

describe("validasiPonsel", () => {
  it("menerima nomor dengan 8 sampai 12 digit setelah angka 8", () => {
    expect(validasiPonsel("0812345678")).toBeNull();
    expect(validasiPonsel("81234564821")).toBeNull();
    expect(validasiPonsel("+628123456789012")).toBeNull();
  });

  it("menolak input kosong dan non-angka dengan pesan spesifik", () => {
    expect(validasiPonsel("")).toBe("Masukkan nomor ponsel Anda.");
    expect(validasiPonsel("   ")).toBe("Masukkan nomor ponsel Anda.");
    expect(validasiPonsel("0812abcd")).toBe(
      "Nomor ponsel hanya boleh berisi angka."
    );
  });

  it("menolak nomor yang tidak diawali angka 8", () => {
    expect(validasiPonsel("0215551234")).toContain("diawali angka 8");
  });

  it("menolak nomor yang terlalu pendek atau terlalu panjang", () => {
    expect(validasiPonsel("081234567")).toContain("terlalu pendek");
    expect(validasiPonsel("081234567890123")).toContain("terlalu panjang");
  });
});

describe("maskPonsel & konstanta OTP", () => {
  it("memasker bagian tengah nomor ponsel dengan format +62", () => {
    expect(maskPonsel("081234564821")).toBe("+62 812 •••• 4821");
    expect(maskPonsel("+6281234564821")).toBe("+62 812 •••• 4821");
  });

  it("menyediakan kode OTP prototype tetap dan rute tujuan tiap peran", () => {
    expect(KODE_OTP_PROTOTYPE).toBe("123456");
    expect(tujuanSetelahMasuk("pekerja")).toBe("/app");
    expect(tujuanSetelahMasuk("pemberi-pembiayaan")).toBe("/pembiayaan");
  });
});
