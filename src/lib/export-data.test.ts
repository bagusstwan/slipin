import { describe, expect, it } from "vitest";
import { DAFTAR_PIHAK_AKSES, RIWAYAT_AKSES } from "../data/akses";
import { BIAYA_BULANAN } from "../data/biaya";
import { KONSISTENSI_PEKERJA } from "../data/konsistensi";
import { PEKERJA_CONTOH } from "../data/pekerja";
import { PENDAPATAN_BULANAN } from "../data/pendapatan";
import {
  KATA_KONFIRMASI_HAPUS,
  NAMA_FILE_EKSPOR_PRIBADI,
  isKonfirmasiHapusValid,
  susunPayloadEksporData,
  urutkanRiwayatTerbaru,
} from "./export-data";

describe("isKonfirmasiHapusValid", () => {
  it("hanya menerima teks persis HAPUS", () => {
    expect(isKonfirmasiHapusValid(KATA_KONFIRMASI_HAPUS)).toBe(true);
    expect(isKonfirmasiHapusValid("HAPUS")).toBe(true);
  });

  it("menolak huruf kecil, huruf campuran, spasi di tepi, dan string kosong", () => {
    expect(isKonfirmasiHapusValid("hapus")).toBe(false);
    expect(isKonfirmasiHapusValid("Hapus")).toBe(false);
    expect(isKonfirmasiHapusValid("HAPUS ")).toBe(false);
    expect(isKonfirmasiHapusValid(" HAPUS")).toBe(false);
    expect(isKonfirmasiHapusValid("")).toBe(false);
  });
});

describe("susunPayloadEksporData & urutkanRiwayatTerbaru", () => {
  it("memakai nama berkas tetap slipin-data-andi-saputra.json", () => {
    expect(NAMA_FILE_EKSPOR_PRIBADI).toBe("slipin-data-andi-saputra.json");
  });

  it("menyusun JSON ekspor dengan enam kunci tingkat atas dan panjang data lengkap", () => {
    const payload = susunPayloadEksporData({
      pekerja: PEKERJA_CONTOH,
      pendapatan: PENDAPATAN_BULANAN,
      biaya: BIAYA_BULANAN,
      konsistensi: KONSISTENSI_PEKERJA,
      daftarAkses: DAFTAR_PIHAK_AKSES,
      riwayatAkses: urutkanRiwayatTerbaru(RIWAYAT_AKSES),
    });

    expect(Object.keys(payload)).toEqual([
      "pekerja",
      "pendapatan",
      "biaya",
      "konsistensi",
      "daftarAkses",
      "riwayatAkses",
    ]);
    expect(payload.pekerja.nama).toBe("Andi Saputra");
    expect(payload.pendapatan).toHaveLength(6);
    expect(payload.biaya).toHaveLength(6);
    expect(payload.daftarAkses).toHaveLength(DAFTAR_PIHAK_AKSES.length);
    expect(payload.riwayatAkses).toHaveLength(RIWAYAT_AKSES.length);
  });

  it("mengurutkan riwayat akses dari tanggal terbaru ke terlama tanpa memutasi sumber", () => {
    const terbalik = [...RIWAYAT_AKSES].reverse();
    const hasil = urutkanRiwayatTerbaru(terbalik);

    expect(hasil.map((item) => item.tanggal)).toEqual([
      "2026-12-02",
      "2026-11-26",
      "2026-11-14",
      "2026-11-04",
      "2026-10-18",
    ]);
    expect(terbalik[0].id).toBe("rw-05");
  });

  it("menghasilkan objek yang dapat diserialisasi JSON dengan hasil identik", () => {
    const payload = susunPayloadEksporData({
      pekerja: PEKERJA_CONTOH,
      pendapatan: PENDAPATAN_BULANAN,
      biaya: BIAYA_BULANAN,
      konsistensi: KONSISTENSI_PEKERJA,
      daftarAkses: DAFTAR_PIHAK_AKSES,
      riwayatAkses: RIWAYAT_AKSES,
    });
    const parsed = JSON.parse(JSON.stringify(payload));
    expect(parsed).toEqual(payload);
  });
});
