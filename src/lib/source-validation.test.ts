import { describe, expect, it } from "vitest";
import {
  isBlurryFileName,
  validateEditableAmount,
  validateEditableDate,
  validateUploadFileMeta,
} from "./source-validation";

describe("validasi berkas unggahan", () => {
  it("menerima format JPG, PNG, dan PDF dengan ukuran dalam batas 10 MB", () => {
    const png = validateUploadFileMeta({
      name: "rekap-gojek.png",
      type: "image/png",
      size: 250_000,
    });
    const pdf = validateUploadFileMeta({
      name: "riwayat-grab.PDF",
      type: "application/pdf",
      size: 2_000_000,
    });

    expect(png).toEqual({ valid: true, blurry: false, error: null });
    expect(pdf).toEqual({ valid: true, blurry: false, error: null });
  });

  it("menolak format berkas yang tidak didukung", () => {
    const txt = validateUploadFileMeta({
      name: "catatan.txt",
      type: "text/plain",
      size: 1_024,
    });
    expect(txt.valid).toBe(false);
    expect(txt.error).toContain("Format berkas tidak didukung");
  });

  it("menolak berkas lebih dari 10 MB dan berkas kosong 0 byte", () => {
    const besar = validateUploadFileMeta({
      name: "rekap-besar.jpg",
      type: "image/jpeg",
      size: 11 * 1024 * 1024,
    });
    const kosong = validateUploadFileMeta({
      name: "kosong.png",
      type: "image/png",
      size: 0,
    });

    expect(besar.valid).toBe(false);
    expect(besar.error).toContain("10 MB");
    expect(kosong.valid).toBe(false);
  });

  it("mendeteksi nama berkas mengandung kata buram tanpa peka huruf besar-kecil", () => {
    expect(isBlurryFileName("Foto-Buram-Nov.png")).toBe(true);
    expect(isBlurryFileName("rekap-BURAM.pdf")).toBe(true);
    expect(isBlurryFileName("rekap-jelas.png")).toBe(false);

    const hasil = validateUploadFileMeta({
      name: "bukti-BuRaM.png",
      type: "image/png",
      size: 150_000,
    });
    expect(hasil.valid).toBe(true);
    expect(hasil.blurry).toBe(true);
  });
});

describe("validasi sel edit inline", () => {
  it("menerima angka nominal valid dan menolak nilai kosong, negatif, atau bukan angka", () => {
    expect(validateEditableAmount("185000")).toEqual({
      valid: true,
      value: 185000,
      error: null,
    });
    expect(validateEditableAmount("0")).toEqual({
      valid: true,
      value: 0,
      error: null,
    });

    const kosong = validateEditableAmount("   ");
    const negatif = validateEditableAmount("-50000");
    const huruf = validateEditableAmount("185rb");

    expect(kosong.valid).toBe(false);
    expect(negatif.valid).toBe(false);
    expect(huruf.valid).toBe(false);
  });

  it("memvalidasi tanggal ISO YYYY-MM-DD dan menolak tanggal tidak valid", () => {
    expect(validateEditableDate("2026-11-24")).toEqual({
      valid: true,
      value: "2026-11-24",
      error: null,
    });
    expect(validateEditableDate("")).toMatchObject({ valid: false });
    expect(validateEditableDate("2026-02-30")).toMatchObject({ valid: false });
    expect(validateEditableDate("24/11/2026")).toMatchObject({ valid: false });
  });
});
