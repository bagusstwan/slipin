import { describe, expect, it } from "vitest";
import { sortTableRows } from "../components/ui/data-table/helpers";
import type { DataTableColumn } from "../components/ui/data-table/types";
import { DEMO_TODAY } from "../data/konstanta";
import { DAFTAR_PEMOHON } from "../data/pemohon";
import {
  apakahAksesPemohonAktif,
  buildPemohonRingkasan,
  evaluasiStatusAksesPemohon,
  filterPemohon,
  hitungKpiPortal,
  type PemohonBarisTampil,
} from "./lender";

const RINGKASAN_SEMUA = buildPemohonRingkasan(DAFTAR_PEMOHON, DEMO_TODAY);

const KOLOM_UJI: DataTableColumn<PemohonBarisTampil>[] = [
  {
    id: "bersihRataRata",
    header: "Bersih rata-rata",
    sortable: true,
    sortType: "number",
    sortValue: (row) => (row.aksesAktif ? row.bersihRataRata : null),
  },
  {
    id: "kepercayaanSumber",
    header: "Kepercayaan sumber",
    sortable: true,
    sortType: "string",
    sortValue: (row) => (row.aksesAktif ? row.kepercayaanSumber : null),
  },
];

describe("KPI hanya akses aktif (lender-access)", () => {
  it("pemohon kedaluwarsa tidak masuk rata-rata maupun hitungan terverifikasi", () => {
    const kpiSemua = hitungKpiPortal(RINGKASAN_SEMUA);
    const tanpaKedaluwarsa = RINGKASAN_SEMUA.filter(
      (item) => !item.aksesKedaluwarsa
    );
    const kpiTanpaKedaluwarsa = hitungKpiPortal(tanpaKedaluwarsa);

    expect(kpiTanpaKedaluwarsa.totalAktif).toBe(kpiSemua.totalAktif);
    expect(kpiTanpaKedaluwarsa.terverifikasi).toBe(kpiSemua.terverifikasi);
    expect(kpiTanpaKedaluwarsa.rataBersihSemua).toBe(kpiSemua.rataBersihSemua);
    expect(kpiTanpaKedaluwarsa.totalBerakhir).toBe(1);
  });

  it("pemohon berstatus Dicabut tidak masuk KPI meski batasAkses belum lewat", () => {
    const revokedExtreme = buildPemohonRingkasan(
      [
        {
          ...DAFTAR_PEMOHON[0],
          id: "rev-x",
          status: "Dicabut",
          batasAkses: "2026-12-30",
          bersihPerBulan: DAFTAR_PEMOHON[0].bersihPerBulan.map((b) => ({
            ...b,
            bersih: 50_000_000,
          })),
        },
        DAFTAR_PEMOHON[0],
      ],
      DEMO_TODAY
    );
    expect(hitungKpiPortal(revokedExtreme)).toEqual({
      totalAktif: 1,
      totalBerakhir: 1,
      siapDitinjau: 0,
      perluTinjauan: 0,
      terverifikasi: 1,
      rataBersihSemua: 3_370_000,
    });
  });

  it("batasAkses tepat sama dengan DEMO_TODAY dianggap aktif, sehari sebelumnya kedaluwarsa", () => {
    const tepatBatas = {
      ...DAFTAR_PEMOHON[6],
      batasAkses: DEMO_TODAY,
      status: "Terverifikasi" as const,
    };
    const lewatSehari = {
      ...DAFTAR_PEMOHON[6],
      batasAkses: "2026-12-02",
      status: "Terverifikasi" as const,
    };
    expect(evaluasiStatusAksesPemohon(tepatBatas, DEMO_TODAY)).toBe("aktif");
    expect(apakahAksesPemohonAktif(tepatBatas, DEMO_TODAY)).toBe(true);
    expect(evaluasiStatusAksesPemohon(lewatSehari, DEMO_TODAY)).toBe(
      "kedaluwarsa"
    );
    expect(
      hitungKpiPortal(
        buildPemohonRingkasan([tepatBatas, lewatSehari], DEMO_TODAY)
      )
    ).toEqual({
      totalAktif: 1,
      totalBerakhir: 1,
      siapDitinjau: 0,
      perluTinjauan: 0,
      terverifikasi: 1,
      rataBersihSemua: 5_980_000,
    });
  });
});

describe("filter & pengurutan tanpa bocoran akses berakhir", () => {
  it("filter rentang 3jt_5jt dan di_bawah_3jt mengabaikan baris kedaluwarsa atau dicabut", () => {
    expect(
      filterPemohon(RINGKASAN_SEMUA, {
        kueri: "",
        status: "Semua",
        rentangBersih: "3jt_5jt",
        tanggalAkses: "semua",
      }).map((r) => r.id)
    ).toEqual(["pmh-01", "pmh-02", "pmh-05", "pmh-10"]);

    const rendahDenganBerakhir = buildPemohonRingkasan(
      [
        { ...DAFTAR_PEMOHON[7], id: "rev-low", status: "Dicabut" },
        DAFTAR_PEMOHON[7],
      ],
      DEMO_TODAY
    );
    expect(
      filterPemohon(rendahDenganBerakhir, {
        kueri: "",
        status: "Semua",
        rentangBersih: "di_bawah_3jt",
        tanggalAkses: "semua",
      }).map((r) => r.id)
    ).toEqual(["pmh-08"]);
  });

  it("pencarian nama/kota dan filter status tetap menemukan akses berakhir ketika rentang semua", () => {
    expect(
      filterPemohon(RINGKASAN_SEMUA, {
        kueri: "Jakarta",
        status: "Semua",
        rentangBersih: "semua",
        tanggalAkses: "semua",
      }).map((r) => r.id)
    ).toEqual(["pmh-07"]);

    expect(
      filterPemohon(RINGKASAN_SEMUA, {
        kueri: "",
        status: "Dicabut",
        rentangBersih: "semua",
        tanggalAkses: "semua",
      }).map((r) => r.id)
    ).toEqual(["pmh-09"]);
  });

  it("pengurutan bersih rata-rata naik dan turun menempatkan pmh-07, pmh-09, pmh-11 selalu di akhir tanpa membocorkan urutan nilainya", () => {
    const asc = sortTableRows(RINGKASAN_SEMUA, KOLOM_UJI, {
      columnId: "bersihRataRata",
      direction: "ascending",
    });
    expect(asc.slice(0, 9).map((r) => r.id)).toEqual([
      "pmh-08",
      "pmh-03",
      "pmh-06",
      "pmh-10",
      "pmh-01",
      "pmh-05",
      "pmh-02",
      "pmh-04",
      "pmh-12",
    ]);
    expect(asc.slice(9).map((r) => r.id)).toEqual([
      "pmh-07",
      "pmh-09",
      "pmh-11",
    ]);

    const desc = sortTableRows(RINGKASAN_SEMUA, KOLOM_UJI, {
      columnId: "bersihRataRata",
      direction: "descending",
    });
    expect(desc.slice(0, 9).map((r) => r.id)).toEqual([
      "pmh-12",
      "pmh-04",
      "pmh-02",
      "pmh-05",
      "pmh-01",
      "pmh-10",
      "pmh-06",
      "pmh-03",
      "pmh-08",
    ]);
    expect(desc.slice(9).map((r) => r.id)).toEqual([
      "pmh-07",
      "pmh-09",
      "pmh-11",
    ]);
  });

  it("pengurutan kepercayaan sumber naik dan turun menempatkan baris akses berakhir selalu di akhir", () => {
    const asc = sortTableRows(RINGKASAN_SEMUA, KOLOM_UJI, {
      columnId: "kepercayaanSumber",
      direction: "ascending",
    });
    const desc = sortTableRows(RINGKASAN_SEMUA, KOLOM_UJI, {
      columnId: "kepercayaanSumber",
      direction: "descending",
    });

    expect(asc.slice(9).map((r) => r.id)).toEqual([
      "pmh-07",
      "pmh-09",
      "pmh-11",
    ]);
    expect(desc.slice(9).map((r) => r.id)).toEqual([
      "pmh-07",
      "pmh-09",
      "pmh-11",
    ]);
  });
});
