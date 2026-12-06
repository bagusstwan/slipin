import { describe, expect, it } from "vitest";
import { parseBulanISO, parseTanggalISO } from "../lib/format";
import { SITE_HOST } from "../lib/site";
import {
  hitungBersih,
  rataRata,
  temukanPenurunan,
  totalBiaya,
} from "../lib/income";
import { DAFTAR_PIHAK_AKSES, RIWAYAT_AKSES } from "./akses";
import { AKTIVITAS_TERBARU } from "./aktivitas";
import { BIAYA_BULANAN } from "./biaya";
import { HASIL_BACA_OCR } from "./hasilBaca";
import { DEMO_TODAY } from "./konstanta";
import { URL_TAUTAN_DEMO_BASE } from "./laporan";
import { DAFTAR_PEMOHON } from "./pemohon";
import { PENDAPATAN_BULANAN } from "./pendapatan";

describe("konsistensi data dummy", () => {
  it("jumlah kategori biaya per bulan sama dengan tabel bagian 7", () => {
    expect(BIAYA_BULANAN.map(totalBiaya)).toEqual([
      1_710_000, 1_760_000, 1_820_000, 1_690_000, 1_880_000, 1_930_000,
    ]);
  });

  it("memuat 12 pemohon dengan pemohon pertama merujuk data Andi", () => {
    expect(DAFTAR_PEMOHON).toHaveLength(12);

    const pemohonAndi = DAFTAR_PEMOHON[0];
    const bersihAndiDihitung = PENDAPATAN_BULANAN.map((p, index) => ({
      bulan: p.bulan,
      bersih: hitungBersih(p, BIAYA_BULANAN[index]),
    }));
    expect(pemohonAndi.bersihPerBulan).toEqual(bersihAndiDihitung);
  });

  it("rata-rata bersih seluruh pemohon berada di rentang 2,4 juta sampai 6,1 juta", () => {
    for (const pemohon of DAFTAR_PEMOHON) {
      const rata = rataRata(pemohon.bersihPerBulan.map((item) => item.bersih));
      expect(rata).toBeGreaterThanOrEqual(2_400_000);
      expect(rata).toBeLessThanOrEqual(6_100_000);
    }
  });

  it("memenuhi tiga skenario minimal portal pembiayaan", () => {
    const adaPenurunanDiAtas10 = DAFTAR_PEMOHON.some(
      (p) => temukanPenurunan(p.bersihPerBulan, 10).length > 0
    );
    const adaSumberSedang = DAFTAR_PEMOHON.some(
      (p) => p.kepercayaanSumber === "Sedang"
    );
    const adaAksesKedaluwarsa = DAFTAR_PEMOHON.some(
      (p) => p.batasAkses < DEMO_TODAY
    );

    expect(adaPenurunanDiAtas10).toBe(true);
    expect(adaSumberSedang).toBe(true);
    expect(adaAksesKedaluwarsa).toBe(true);
  });

  it("seluruh properti tanggal dan bulan adalah string ISO valid", () => {
    expect(() => parseTanggalISO(DEMO_TODAY)).not.toThrow();

    for (const item of PENDAPATAN_BULANAN) {
      expect(() => parseBulanISO(item.bulan)).not.toThrow();
    }
    for (const item of BIAYA_BULANAN) {
      expect(() => parseBulanISO(item.bulan)).not.toThrow();
    }
    for (const item of HASIL_BACA_OCR) {
      expect(() => parseTanggalISO(item.tanggal)).not.toThrow();
    }
    for (const item of AKTIVITAS_TERBARU) {
      expect(() => parseTanggalISO(item.tanggal)).not.toThrow();
    }
    for (const item of DAFTAR_PIHAK_AKSES) {
      expect(() => parseTanggalISO(item.tanggalMulai)).not.toThrow();
      expect(() => parseTanggalISO(item.masaBerlaku)).not.toThrow();
    }
    for (const item of RIWAYAT_AKSES) {
      expect(() => parseTanggalISO(item.tanggal)).not.toThrow();
    }
    for (const pemohon of DAFTAR_PEMOHON) {
      expect(() => parseBulanISO(pemohon.periodeMulai)).not.toThrow();
      expect(() => parseBulanISO(pemohon.periodeSelesai)).not.toThrow();
      expect(() => parseTanggalISO(pemohon.tanggalAkses)).not.toThrow();
      expect(() => parseTanggalISO(pemohon.batasAkses)).not.toThrow();
      for (const b of pemohon.bersihPerBulan) {
        expect(() => parseBulanISO(b.bulan)).not.toThrow();
      }
    }
  });

  it("tautan bagikan dan riwayat akses merujuk host situs resmi", () => {
    expect(URL_TAUTAN_DEMO_BASE).toBe(`https://${SITE_HOST}/lender/pmh-01`);
    for (const item of RIWAYAT_AKSES) {
      expect(item.tautan).toContain(`${SITE_HOST}/lender/`);
    }
  });
});
