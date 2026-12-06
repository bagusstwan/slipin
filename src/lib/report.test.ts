import { describe, expect, it } from "vitest";
import { BIAYA_BULANAN } from "../data/biaya";
import { KONSISTENSI_PEKERJA } from "../data/konsistensi";
import { DEMO_TODAY, SKENARIO_SIMULASI_DEFAULT } from "../data/konstanta";
import {
  KODE_VERIFIKASI_CONTOH,
  NOMOR_LAPORAN_CONTOH,
  SUMBER_TERVERIFIKASI_LAPORAN,
} from "../data/laporan";
import { PEKERJA_CONTOH } from "../data/pekerja";
import { PENDAPATAN_BULANAN } from "../data/pendapatan";
import { DAFTAR_PLATFORM } from "../data/platform";
import { bangkitkanMatriksQrDummy, susunLaporanPendapatan } from "./report";

function bangunLaporan(
  periode: 3 | 6 | 12,
  tambahan: Partial<{
    sertakanPlatform: boolean;
    sertakanBiaya: boolean;
    sertakanSimulasi: boolean;
    lembagaPenerima: string;
    kurangiBulan: number;
  }> = {}
) {
  const sumberPendapatan = tambahan.kurangiBulan
    ? PENDAPATAN_BULANAN.slice(-tambahan.kurangiBulan)
    : PENDAPATAN_BULANAN;
  return susunLaporanPendapatan({
    pendapatan: sumberPendapatan,
    biaya: BIAYA_BULANAN,
    pekerja: PEKERJA_CONTOH,
    konsistensi: KONSISTENSI_PEKERJA,
    daftarPlatform: DAFTAR_PLATFORM,
    sumberTerpakai: SUMBER_TERVERIFIKASI_LAPORAN,
    skenarioSimulasi: SKENARIO_SIMULASI_DEFAULT,
    tanggalTerbit: DEMO_TODAY,
    opsi: {
      periode,
      sertakanPlatform: tambahan.sertakanPlatform ?? true,
      sertakanBiaya: tambahan.sertakanBiaya ?? true,
      sertakanSimulasi: tambahan.sertakanSimulasi ?? false,
      lembagaPenerima: tambahan.lembagaPenerima,
    },
  });
}

describe("susunLaporanPendapatan & bangkitkanMatriksQrDummy", () => {
  it("menyusun laporan 6 bulan sesuai angka docs/01 bagian 7 (rata bersih Rp 3.370.000)", () => {
    const laporan = bangunLaporan(6);
    expect(laporan.nomorLaporan).toBe(NOMOR_LAPORAN_CONTOH);
    expect(laporan.kodeVerifikasi).toBe(KODE_VERIFIKASI_CONTOH);
    expect(laporan.rentangLabel).toBe("Jun-Nov 2026");
    expect(laporan.cukupData).toBe(true);
    expect(laporan.barisBulanan).toHaveLength(6);
    expect(laporan.barisBulanan.map((b) => b.bulan)).toEqual([
      "2026-06",
      "2026-07",
      "2026-08",
      "2026-09",
      "2026-10",
      "2026-11",
    ]);
    expect(laporan.barisBulanan.map((b) => b.bersih)).toEqual([
      3_270_000, 3_280_000, 3_440_000, 2_950_000, 3_570_000, 3_710_000,
    ]);
    expect(laporan.rataBersih).toBe(3_370_000);
    expect(laporan.kapasitasAman).toBe(1_011_000);
    expect(laporan.bannerPeriode).toBeNull();
  });

  it("menyusun periode 3 bulan Sep-Nov 2026 dengan rata-rata bersih Rp 3.410.000", () => {
    const laporan = bangunLaporan(3);
    expect(laporan.barisBulanan.map((b) => b.bulan)).toEqual([
      "2026-09",
      "2026-10",
      "2026-11",
    ]);
    expect(laporan.rentangLabel).toBe("Sep-Nov 2026");
    expect(laporan.rataBersih).toBe(3_410_000);
  });

  it("periode 12 bulan menampilkan 6 bulan tersedia dengan banner penjelasan", () => {
    const laporan = bangunLaporan(12);
    expect(laporan.barisBulanan).toHaveLength(6);
    expect(laporan.bannerPeriode).toBe(
      "Data tersedia untuk 6 bulan (Jun-Nov 2026)"
    );
  });

  it("menandai cukupData false bila catatan tersedia kurang dari 3 bulan", () => {
    const laporan = bangunLaporan(6, { kurangiBulan: 2 });
    expect(laporan.cukupData).toBe(false);
    expect(laporan.barisBulanan).toHaveLength(2);
    expect(laporan.bannerPeriode).toContain("minimal 3 bulan");
  });

  it("menyertakan rincian simulasi sesuai SKENARIO_SIMULASI_DEFAULT saat opsi aktif", () => {
    const tanpaSimulasi = bangunLaporan(6, { sertakanSimulasi: false });
    expect(tanpaSimulasi.simulasi).toBeNull();

    const denganSimulasi = bangunLaporan(6, { sertakanSimulasi: true });
    expect(denganSimulasi.simulasi).not.toBeNull();
    expect(denganSimulasi.simulasi?.cicilanBulanan).toBe(1_187_920);
    expect(denganSimulasi.simulasi?.labelZona).toBe("Waspada");
  });

  it("memuat sumber data dari DAFTAR_PLATFORM sesuai urutan sumber terverifikasi", () => {
    const laporan = bangunLaporan(6);
    expect(laporan.sumberData.map((s) => s.nama)).toEqual([
      "Gojek",
      "Grab",
      "Maxim",
    ]);
  });

  it("mencantumkan nama lembaga penerima di pernyataan persetujuan bila diberikan", () => {
    const laporan = bangunLaporan(6, {
      lembagaPenerima: "Lembaga Pembiayaan A",
    });
    expect(laporan.pernyataanPersetujuan).toContain("Lembaga Pembiayaan A");
    expect(laporan.pernyataanPersetujuan).toContain("Jun-Nov 2026");
  });

  it("membangkitkan matriks QR dummy 21x21 secara deterministik untuk input yang sama", () => {
    const a = bangkitkanMatriksQrDummy(KODE_VERIFIKASI_CONTOH);
    const b = bangkitkanMatriksQrDummy(KODE_VERIFIKASI_CONTOH);
    const c = bangkitkanMatriksQrDummy("VER-LAIN-0001");

    expect(a).toHaveLength(21);
    expect(a[0]).toHaveLength(21);
    expect(a).toEqual(b);
    expect(a).not.toEqual(c);
  });
});
