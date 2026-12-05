import { describe, expect, it } from "vitest";
import { BIAYA_BULANAN } from "../data/biaya";
import { KONSISTENSI_PEKERJA } from "../data/konsistensi";
import { DEMO_TODAY, SKENARIO_SIMULASI_DEFAULT } from "../data/konstanta";
import { DAFTAR_PEMOHON } from "../data/pemohon";
import { PENDAPATAN_BULANAN } from "../data/pendapatan";
import { DAFTAR_PLATFORM } from "../data/platform";
import {
  susunDetailPemohon,
  validasiPesanPermintaanData,
} from "./lender-detail";

function ambilDetail(id: string) {
  return susunDetailPemohon({
    id,
    daftarPemohon: DAFTAR_PEMOHON,
    daftarPlatform: DAFTAR_PLATFORM,
    pendapatanPekerjaUtama: PENDAPATAN_BULANAN,
    biayaPekerjaUtama: BIAYA_BULANAN,
    konsistensiUtama: KONSISTENSI_PEKERJA,
    skenarioSimulasi: SKENARIO_SIMULASI_DEFAULT,
    tanggalHariIni: DEMO_TODAY,
  });
}

describe("susunDetailPemohon & tanda perhatian otomatis", () => {
  it("pmh-01 menghasilkan angka identik dengan Dashboard, Simulasi, dan Laporan", () => {
    const detail = ambilDetail("pmh-01");
    expect(detail.statusAkses).toBe("aktif");
    if (detail.statusAkses !== "aktif") return;

    expect(detail.labelPeriode).toBe("Jun-Nov 2026");
    expect(detail.bersihRataRata).toBe(3_370_000);
    expect(detail.rataKotor).toBe(5_168_333);
    expect(detail.rataBiaya).toBe(1_798_333);
    expect(detail.kapasitasAman).toBe(1_011_000);
    expect(detail.konsistensi.label).toBe("Stabil");
    expect(detail.simulasi.cicilanBulanan).toBe(1_187_920);
    expect(detail.simulasi.labelZona).toBe("Waspada");
    expect(detail.barisBulanan).toHaveLength(6);
    expect(detail.tandaPerhatian.map((t) => t.judul)).toContain(
      "Bulan Sep 2026 turun 14%"
    );
  });

  it("memunculkan tanda perhatian kepercayaan sumber Sedang pada pmh-03", () => {
    const detail = ambilDetail("pmh-03");
    expect(detail.statusAkses).toBe("aktif");
    if (detail.statusAkses !== "aktif") return;

    expect(detail.rataKotor).toBeNull();
    expect(detail.tandaPerhatian.some((t) => t.kategori === "sumber")).toBe(
      true
    );
  });

  it("mengembalikan status kedaluwarsa untuk pmh-07 yang melewati DEMO_TODAY", () => {
    const detail = ambilDetail("pmh-07");
    expect(detail.statusAkses).toBe("kedaluwarsa");
  });

  it("mengembalikan status dicabut untuk pmh-09", () => {
    const detail = ambilDetail("pmh-09");
    expect(detail.statusAkses).toBe("dicabut");
  });

  it("mengembalikan tidak_ditemukan untuk id asing tanpa melempar error", () => {
    expect(ambilDetail("tidak-ada")).toEqual({
      statusAkses: "tidak_ditemukan",
    });
  });

  it("pmh-02 yang stabil tanpa penurunan >10% dan sumber Tinggi tidak punya tanda perhatian", () => {
    const detail = ambilDetail("pmh-02");
    expect(detail.statusAkses).toBe("aktif");
    if (detail.statusAkses !== "aktif") return;
    expect(detail.tandaPerhatian).toEqual([]);
    expect(detail.konsistensi.label).toBe("Stabil");
  });
});

describe("validasiPesanPermintaanData", () => {
  it("menolak pesan kosong, spasi saja, atau terlalu pendek (<10 karakter)", () => {
    expect(validasiPesanPermintaanData("").valid).toBe(false);
    expect(validasiPesanPermintaanData("   ").valid).toBe(false);
    expect(validasiPesanPermintaanData("kurang").valid).toBe(false);
    expect(
      validasiPesanPermintaanData(
        "Mohon unggah ulang rekap Gojek minggu ke-3 November."
      )
    ).toEqual({ valid: true, error: null });
  });
});
