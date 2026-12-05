import { describe, expect, it } from "vitest";
import { DEMO_TODAY } from "../data/konstanta";
import { DAFTAR_PEMOHON } from "../data/pemohon";
import { formatJuta } from "./format";
import {
  bangkitkanNamaFileCsvLender,
  buatCsvPemohon,
  buildPemohonRingkasan,
  escapeCsvCell,
  filterPemohon,
  hitungKpiPortal,
} from "./lender";

const RINGKASAN_SEMUA = buildPemohonRingkasan(DAFTAR_PEMOHON, DEMO_TODAY);

describe("buildPemohonRingkasan & hitungKpiPortal", () => {
  it("menghitung agregat KPI hanya dari 9 pemohon berakses aktif dan mengabaikan 3 akses berakhir", () => {
    expect(RINGKASAN_SEMUA).toHaveLength(12);
    expect(RINGKASAN_SEMUA[0].id).toBe("pmh-01");
    expect(RINGKASAN_SEMUA[0].bersihRataRata).toBe(3_370_000);
    expect(RINGKASAN_SEMUA[0].kapasitasAman).toBe(1_011_000);
    expect(RINGKASAN_SEMUA[0].labelPeriode).toBe("Jun-Nov 2026");

    const kpi = hitungKpiPortal(RINGKASAN_SEMUA);
    expect(kpi.totalAktif).toBe(9);
    expect(kpi.totalBerakhir).toBe(3);
    expect(kpi.terverifikasi).toBe(3);
    expect(kpi.perluTinjauan).toBe(3);
    expect(kpi.siapDitinjau).toBe(6);
    expect(kpi.rataBersihSemua).toBe(3_729_815);
    expect(formatJuta(kpi.rataBersihSemua)).toBe("3,73 jt");
  });

  it("mengembalikan KPI nol saat daftar kosong", () => {
    expect(hitungKpiPortal([])).toEqual({
      totalAktif: 0,
      totalBerakhir: 0,
      siapDitinjau: 0,
      perluTinjauan: 0,
      terverifikasi: 0,
      rataBersihSemua: 0,
    });
  });
});

describe("filterPemohon", () => {
  it("memfilter status verifikasi dan rentang pendapatan hanya untuk akses aktif", () => {
    const perlu = filterPemohon(RINGKASAN_SEMUA, {
      kueri: "",
      status: "Perlu tinjauan",
      rentangBersih: "semua",
      tanggalAkses: "semua",
    });
    expect(perlu.map((p) => p.id)).toEqual(["pmh-03", "pmh-06", "pmh-10"]);

    const tinggi = filterPemohon(RINGKASAN_SEMUA, {
      kueri: "",
      status: "Semua",
      rentangBersih: "di_atas_5jt",
      tanggalAkses: "semua",
    });
    expect(tinggi.map((p) => p.id)).toEqual(["pmh-04", "pmh-12"]);
  });

  it("menghormati batas tepat Rp 3.000.000 dan Rp 5.000.000 pada rentang bersih", () => {
    const contohBatas = [
      { ...RINGKASAN_SEMUA[0], id: "b1", bersihRataRata: 2_999_999 },
      { ...RINGKASAN_SEMUA[0], id: "b2", bersihRataRata: 3_000_000 },
      { ...RINGKASAN_SEMUA[0], id: "b3", bersihRataRata: 5_000_000 },
      { ...RINGKASAN_SEMUA[0], id: "b4", bersihRataRata: 5_000_001 },
    ];

    expect(
      filterPemohon(contohBatas, {
        kueri: "",
        status: "Semua",
        rentangBersih: "di_bawah_3jt",
        tanggalAkses: "semua",
      }).map((r) => r.id)
    ).toEqual(["b1"]);

    expect(
      filterPemohon(contohBatas, {
        kueri: "",
        status: "Semua",
        rentangBersih: "3jt_5jt",
        tanggalAkses: "semua",
      }).map((r) => r.id)
    ).toEqual(["b2", "b3"]);

    expect(
      filterPemohon(contohBatas, {
        kueri: "",
        status: "Semua",
        rentangBersih: "di_atas_5jt",
        tanggalAkses: "semua",
      }).map((r) => r.id)
    ).toEqual(["b4"]);
  });

  it("memfilter tanggal akses berdasarkan aritmetika kalender DEMO_TODAY", () => {
    const tujuhHari = filterPemohon(RINGKASAN_SEMUA, {
      kueri: "",
      status: "Semua",
      rentangBersih: "semua",
      tanggalAkses: "7h",
      tanggalHariIni: "2026-12-03",
    });
    expect(tujuhHari.map((r) => r.id)).toEqual(["pmh-06", "pmh-08", "pmh-12"]);

    const lebih30 = filterPemohon(RINGKASAN_SEMUA, {
      kueri: "",
      status: "Semua",
      rentangBersih: "semua",
      tanggalAkses: "lebih_30h",
      tanggalHariIni: "2026-12-03",
    });
    expect(lebih30.map((r) => r.id)).toEqual(["pmh-07", "pmh-11"]);
  });

  it("mencari menurut nama samar atau kota secara case-insensitive dan mengembalikan [] bila nihil", () => {
    const medan = filterPemohon(RINGKASAN_SEMUA, {
      kueri: "  medan ",
      status: "Semua",
      rentangBersih: "semua",
      tanggalAkses: "semua",
    });
    expect(medan.map((r) => r.id)).toEqual(["pmh-01"]);

    const samar = filterPemohon(RINGKASAN_SEMUA, {
      kueri: "L**** A******",
      status: "Semua",
      rentangBersih: "semua",
      tanggalAkses: "semua",
    });
    expect(samar.map((r) => r.id)).toEqual(["pmh-12"]);

    const kosong = filterPemohon(RINGKASAN_SEMUA, {
      kueri: "Kota Tidak Ada",
      status: "Semua",
      rentangBersih: "semua",
      tanggalAkses: "semua",
    });
    expect(kosong).toEqual([]);
  });
});

describe("buatCsvPemohon & escapeCsvCell", () => {
  it("mengamankan koma, tanda kutip, dan awalan rumus serta menghasilkan 13 baris untuk 12 pemohon", () => {
    expect(escapeCsvCell("Medan, Sumut")).toBe('"Medan, Sumut"');
    expect(escapeCsvCell('=SUM("A1")')).toBe('"\'=SUM(""A1"")"');
    expect(bangkitkanNamaFileCsvLender("2026-12-03")).toBe(
      "slipin-daftar-pemohon-2026-12-03.csv"
    );

    const csv = buatCsvPemohon(RINGKASAN_SEMUA);
    const lines = csv.split("\n");
    expect(lines).toHaveLength(13);
    expect(lines[0]).toContain("Nama Samaran,Kota,Jenis Pembiayaan");
    expect(lines[1]).toContain("pmh-01,A*** S******,Medan,KPR");
    expect(lines[7]).toContain(
      "pmh-07,G***** K********,Jakarta,KPR,Tidak tersedia,Akses berakhir,Akses berakhir,Tidak tersedia,Kedaluwarsa"
    );
    expect(lines[9]).toContain(
      "pmh-09,I*** M*******,Bekasi,KUR,Tidak tersedia,Akses berakhir,Akses berakhir,Tidak tersedia,Dicabut"
    );
  });

  it("hanya menghasilkan baris header saat daftar pemohon kosong", () => {
    const csv = buatCsvPemohon([]);
    expect(csv.split("\n")).toHaveLength(1);
  });
});
