import { describe, expect, it } from "vitest";
import { SKENARIO_SIMULASI_DEFAULT } from "../data/konstanta";
import { formatPersen } from "./format";
import {
  hitungRingkasanSimulasi,
  validasiBungaTahunan,
  validasiPokokPinjaman,
  validasiTenorBulan,
  zonaDariRasioTampil,
} from "./simulation-view";

const BERSIH_RATA_RATA_DEMO = 3_370_000;

describe("ringkasan simulasi dan penentuan zona sesuai perilaku installment.ts", () => {
  it("menghitung skenario bawaan KPR 180 jt (Waspada 35,2% dan turun 20% Berisiko 44,1%)", () => {
    const res = hitungRingkasanSimulasi({
      pokok: SKENARIO_SIMULASI_DEFAULT.pokok,
      bungaTahunan: SKENARIO_SIMULASI_DEFAULT.bungaTahunan,
      tenorBulan: SKENARIO_SIMULASI_DEFAULT.tenorBulan,
      bersihRataRata: BERSIH_RATA_RATA_DEMO,
    });

    expect(res.cicilanBulanan).toBe(1_187_920);
    expect(res.zona).toBe("waspada");
    expect(res.labelZona).toBe("Waspada");
    expect(res.kalimatRasio).toBe(
      "Cicilan ini mengambil 35,2% pendapatan bersih rata-rata Anda."
    );
    expect(res.sisaBulanan).toBe(2_182_080);
    expect(res.zonaSetelahTurun).toBe("berisiko");
    expect(res.labelZonaSetelahTurun).toBe("Berisiko");
  });

  it("menempatkan rasio tepat 30% di zona Aman dan 30,1% di zona Waspada", () => {
    // 30% dari 3.370.000 = 1.011.000 (bunga 0, tenor 10 -> pokok 10.110.000)
    const tepat30 = hitungRingkasanSimulasi({
      pokok: 10_110_000,
      bungaTahunan: 0,
      tenorBulan: 10,
      bersihRataRata: BERSIH_RATA_RATA_DEMO,
    });
    expect(tepat30.cicilanBulanan).toBe(1_011_000);
    expect(tepat30.rasio).toBeCloseTo(0.3, 6);
    expect(tepat30.zona).toBe("aman");

    // ~30,1% dari 3.370.000 -> cicilan 1.014.370 (tenor 10 -> pokok 10.143.700)
    const lebih30 = hitungRingkasanSimulasi({
      pokok: 10_143_700,
      bungaTahunan: 0,
      tenorBulan: 10,
      bersihRataRata: BERSIH_RATA_RATA_DEMO,
    });
    expect(lebih30.rasio).toBeCloseTo(0.301, 4);
    expect(lebih30.zona).toBe("waspada");
  });

  it("menempatkan rasio tepat 40% di zona Waspada dan 40,1% di zona Berisiko", () => {
    // 40% dari 3.370.000 = 1.348.000 (tenor 10 -> pokok 13.480.000)
    const tepat40 = hitungRingkasanSimulasi({
      pokok: 13_480_000,
      bungaTahunan: 0,
      tenorBulan: 10,
      bersihRataRata: BERSIH_RATA_RATA_DEMO,
    });
    expect(tepat40.cicilanBulanan).toBe(1_348_000);
    expect(tepat40.rasio).toBeCloseTo(0.4, 6);
    expect(tepat40.zona).toBe("waspada");

    // 40,1% -> cicilan 1.351.370 (tenor 10 -> pokok 13.513.700)
    const lebih40 = hitungRingkasanSimulasi({
      pokok: 13_513_700,
      bungaTahunan: 0,
      tenorBulan: 10,
      bersihRataRata: BERSIH_RATA_RATA_DEMO,
    });
    expect(lebih40.rasio).toBeCloseTo(0.401, 4);
    expect(lebih40.zona).toBe("berisiko");
  });

  it("mendukung bunga 0% tanpa error dan membagi pokok dengan tenor secara bulat", () => {
    const nolBunga = hitungRingkasanSimulasi({
      pokok: 12_000_000,
      bungaTahunan: 0,
      tenorBulan: 24,
      bersihRataRata: BERSIH_RATA_RATA_DEMO,
    });
    expect(nolBunga.cicilanBulanan).toBe(500_000);
    expect(nolBunga.zona).toBe("aman");
  });

  it("menentukan zona berdasarkan persen terbulat 1 desimal agar konsisten dengan formatPersen", () => {
    // 0.3000 -> "30,0%" -> aman
    expect(formatPersen(0.3, 1)).toBe("30,0%");
    expect(zonaDariRasioTampil(0.3)).toBe("aman");

    // 0.3004 -> "30,0%" -> aman (tidak pernah "30,0% Waspada")
    expect(formatPersen(0.3004, 1)).toBe("30,0%");
    expect(zonaDariRasioTampil(0.3004)).toBe("aman");

    // Dalam IEEE 754: 0.3005 * 100 === 30.049999999999997 -> toFixed(1) = "30.0" -> aman
    expect(formatPersen(0.3005, 1)).toBe("30,0%");
    expect(zonaDariRasioTampil(0.3005)).toBe("aman");

    // 0.3006 -> "30,1%" -> waspada
    expect(formatPersen(0.3006, 1)).toBe("30,1%");
    expect(zonaDariRasioTampil(0.3006)).toBe("waspada");

    // 0.4000 -> "40,0%" -> waspada
    expect(formatPersen(0.4, 1)).toBe("40,0%");
    expect(zonaDariRasioTampil(0.4)).toBe("waspada");

    // 0.4004 -> "40,0%" -> waspada (tidak pernah "40,0% Berisiko")
    expect(formatPersen(0.4004, 1)).toBe("40,0%");
    expect(zonaDariRasioTampil(0.4004)).toBe("waspada");

    // Dalam IEEE 754: 0.4005 * 100 === 40.050000000000004 -> toFixed(1) = "40.1" -> berisiko
    expect(formatPersen(0.4005, 1)).toBe("40,1%");
    expect(zonaDariRasioTampil(0.4005)).toBe("berisiko");

    // End-to-end melalui hitungRingkasanSimulasi untuk 30,04% & 40,04%
    const dekat30 = hitungRingkasanSimulasi({
      pokok: 300_400,
      bungaTahunan: 0,
      tenorBulan: 1,
      bersihRataRata: 1_000_000,
    });
    expect(dekat30.kalimatRasio).toContain("30,0%");
    expect(dekat30.zona).toBe("aman");

    const dekat40 = hitungRingkasanSimulasi({
      pokok: 400_400,
      bungaTahunan: 0,
      tenorBulan: 1,
      bersihRataRata: 1_000_000,
    });
    expect(dekat40.kalimatRasio).toContain("40,0%");
    expect(dekat40.zona).toBe("waspada");
  });
});

describe("validasi parameter input simulasi", () => {
  it("menolak nominal 0, negatif, kosong, desimal, dan di atas batas 5 miliar", () => {
    expect(validasiPokokPinjaman("").valid).toBe(false);
    expect(validasiPokokPinjaman("0").valid).toBe(false);
    expect(validasiPokokPinjaman("-1000000").valid).toBe(false);
    expect(validasiPokokPinjaman("180000000.5").valid).toBe(false);
    expect(validasiPokokPinjaman("6000000000").valid).toBe(false);
    expect(validasiPokokPinjaman("25000000")).toEqual({
      valid: true,
      value: 25_000_000,
      error: null,
    });
  });

  it("menolak tenor kosong, 0, negatif, pecahan, atau lebih dari 360 bulan", () => {
    expect(validasiTenorBulan("").valid).toBe(false);
    expect(validasiTenorBulan("0").valid).toBe(false);
    expect(validasiTenorBulan("-12").valid).toBe(false);
    expect(validasiTenorBulan("12.5").valid).toBe(false);
    expect(validasiTenorBulan("400").valid).toBe(false);
    expect(validasiTenorBulan("36")).toEqual({
      valid: true,
      value: 36,
      error: null,
    });
  });

  it("menerima bunga 0% serta koma/titik desimal dan menolak bunga negatif atau di atas 48%", () => {
    expect(validasiBungaTahunan("0")).toEqual({
      valid: true,
      value: 0,
      error: null,
    });
    expect(validasiBungaTahunan("5,5")).toEqual({
      valid: true,
      value: 0.055,
      error: null,
    });
    expect(validasiBungaTahunan("-1").valid).toBe(false);
    expect(validasiBungaTahunan("60").valid).toBe(false);
    expect(validasiBungaTahunan("").valid).toBe(false);
  });

  it("membentuk kalimat hasil berisiko secara netral dengan persen 1 desimal", () => {
    const berisiko = hitungRingkasanSimulasi({
      pokok: 20_000_000,
      bungaTahunan: 0.12,
      tenorBulan: 14,
      bersihRataRata: BERSIH_RATA_RATA_DEMO,
    });
    expect(berisiko.zona).toBe("berisiko");
    expect(berisiko.kalimatRasio).toContain(
      "pendapatan bersih rata-rata Anda."
    );
    expect(berisiko.catatanZona).toContain("batas aman 40%");
  });
});
