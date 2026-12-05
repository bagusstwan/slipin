import { DEMO_TODAY } from "../data/konstanta";
import type { PemohonPembiayaan, StatusVerifikasiPemohon } from "../data/types";
import { tambahHari } from "./calendar";
import { formatRentangBulan } from "./format";
import { kapasitasCicilanAman, rataRata } from "./income";

export type StatusAksesPemohon = "aktif" | "kedaluwarsa" | "dicabut";

export type FilterStatusPemohon = "Semua" | StatusVerifikasiPemohon;
export type FilterRentangBersih =
  "semua" | "di_bawah_3jt" | "3jt_5jt" | "di_atas_5jt";
export type FilterTanggalAkses = "semua" | "7h" | "30h" | "lebih_30h";

export interface FilterPemohonParams {
  kueri: string;
  status: FilterStatusPemohon;
  rentangBersih: FilterRentangBersih;
  tanggalAkses: FilterTanggalAkses;
  tanggalHariIni?: string;
  dariTanggal?: string;
  sampaiTanggal?: string;
}

export interface PemohonBarisTampil extends PemohonPembiayaan {
  bersihRataRata: number;
  kapasitasAman: number;
  labelPeriode: string;
  aksesKedaluwarsa: boolean;
  aksesAktif: boolean;
}

export interface KpiPortalPembiayaan {
  totalAktif: number;
  totalBerakhir: number;
  siapDitinjau: number;
  perluTinjauan: number;
  terverifikasi: number;
  rataBersihSemua: number;
}

export const FILTER_STATUS_OPTIONS: readonly FilterStatusPemohon[] = [
  "Semua",
  "Terverifikasi",
  "Menunggu",
  "Perlu tinjauan",
  "Dicabut",
];

export const FILTER_RENTANG_BERSIH_OPTIONS: readonly {
  value: FilterRentangBersih;
  label: string;
}[] = [
  { value: "semua", label: "Semua pendapatan" },
  { value: "di_bawah_3jt", label: "Di bawah Rp 3 jt" },
  { value: "3jt_5jt", label: "Rp 3 jt - Rp 5 jt" },
  { value: "di_atas_5jt", label: "Di atas Rp 5 jt" },
];

export const FILTER_TANGGAL_AKSES_OPTIONS: readonly {
  value: FilterTanggalAkses;
  label: string;
}[] = [
  { value: "semua", label: "Semua tanggal akses" },
  { value: "7h", label: "7 hari terakhir" },
  { value: "30h", label: "30 hari terakhir" },
  { value: "lebih_30h", label: "Lebih dari 30 hari lalu" },
];

export function evaluasiStatusAksesPemohon(
  pemohon: Pick<PemohonPembiayaan, "status" | "batasAkses">,
  tanggalHariIni = DEMO_TODAY
): StatusAksesPemohon {
  if (pemohon.status === "Dicabut") {
    return "dicabut";
  }
  if (pemohon.batasAkses < tanggalHariIni) {
    return "kedaluwarsa";
  }
  return "aktif";
}

export function apakahAksesPemohonAktif(
  pemohon: Pick<PemohonPembiayaan, "status" | "batasAkses">,
  tanggalHariIni = DEMO_TODAY
): boolean {
  return evaluasiStatusAksesPemohon(pemohon, tanggalHariIni) === "aktif";
}

export function hitungBersihRataPemohon(pemohon: PemohonPembiayaan): number {
  return Math.round(rataRata(pemohon.bersihPerBulan.map((b) => b.bersih)));
}

export function buildPemohonRingkasan(
  daftar: readonly PemohonPembiayaan[],
  tanggalHariIni = DEMO_TODAY
): PemohonBarisTampil[] {
  return daftar.map((item) => {
    const bersihRataRata = hitungBersihRataPemohon(item);
    const statusAkses = evaluasiStatusAksesPemohon(item, tanggalHariIni);
    return {
      ...item,
      bersihRataRata,
      kapasitasAman: kapasitasCicilanAman(bersihRataRata),
      labelPeriode: formatRentangBulan(item.periodeMulai, item.periodeSelesai),
      aksesKedaluwarsa: statusAkses === "kedaluwarsa",
      aksesAktif: statusAkses === "aktif",
    };
  });
}

function cocokRentangBersih(
  nilai: number,
  rentang: FilterRentangBersih
): boolean {
  switch (rentang) {
    case "semua":
      return true;
    case "di_bawah_3jt":
      return nilai < 3_000_000;
    case "3jt_5jt":
      return nilai >= 3_000_000 && nilai <= 5_000_000;
    case "di_atas_5jt":
      return nilai > 5_000_000;
  }
}

function cocokTanggalAkses(
  tanggalAkses: string,
  filter: FilterTanggalAkses,
  tanggalHariIni: string,
  dariTanggal?: string,
  sampaiTanggal?: string
): boolean {
  if (dariTanggal && tanggalAkses < dariTanggal) {
    return false;
  }
  if (sampaiTanggal && tanggalAkses > sampaiTanggal) {
    return false;
  }
  if (filter === "semua") {
    return true;
  }
  if (filter === "7h") {
    return tanggalAkses >= tambahHari(tanggalHariIni, -7);
  }
  const batas30Hari = tambahHari(tanggalHariIni, -30);
  if (filter === "30h") {
    return tanggalAkses >= batas30Hari;
  }
  return tanggalAkses < batas30Hari;
}

export function filterPemohon(
  daftar: readonly PemohonBarisTampil[],
  params: FilterPemohonParams
): PemohonBarisTampil[] {
  const {
    kueri,
    status,
    rentangBersih,
    tanggalAkses,
    tanggalHariIni = DEMO_TODAY,
    dariTanggal,
    sampaiTanggal,
  } = params;
  const q = kueri.trim().toLowerCase();

  return daftar.filter((row) => {
    if (status !== "Semua" && row.status !== status) {
      return false;
    }
    if (
      rentangBersih !== "semua" &&
      (!row.aksesAktif ||
        !cocokRentangBersih(row.bersihRataRata, rentangBersih))
    ) {
      return false;
    }
    if (
      !cocokTanggalAkses(
        row.tanggalAkses,
        tanggalAkses,
        tanggalHariIni,
        dariTanggal,
        sampaiTanggal
      )
    ) {
      return false;
    }
    if (
      q &&
      ![row.namaSamar, row.kota, row.jenisPembiayaan].some((v) =>
        v.toLowerCase().includes(q)
      )
    ) {
      return false;
    }
    return true;
  });
}

export function hitungKpiPortal(
  daftar: readonly PemohonBarisTampil[]
): KpiPortalPembiayaan {
  const aktif = daftar.filter((row) => row.aksesAktif);
  let perluTinjauan = 0;
  let menunggu = 0;
  let terverifikasi = 0;

  for (const row of aktif) {
    if (row.status === "Terverifikasi") terverifikasi += 1;
    else if (row.status === "Perlu tinjauan") perluTinjauan += 1;
    else if (row.status === "Menunggu") menunggu += 1;
  }

  return {
    totalAktif: aktif.length,
    totalBerakhir: daftar.length - aktif.length,
    siapDitinjau: menunggu + perluTinjauan,
    perluTinjauan,
    terverifikasi,
    rataBersihSemua:
      aktif.length > 0
        ? Math.round(rataRata(aktif.map((item) => item.bersihRataRata)))
        : 0,
  };
}

export function escapeCsvCell(value: string | number): string {
  const raw = String(value);
  const netral = /^[=+\-@]/.test(raw) ? `'${raw}` : raw;
  if (/[",\r\n]/.test(netral)) {
    return `"${netral.replace(/"/g, '""')}"`;
  }
  return netral;
}

export function bangkitkanNamaFileCsvLender(
  tanggalHariIni = DEMO_TODAY
): string {
  return `slipin-daftar-pemohon-${tanggalHariIni}.csv`;
}

export function buatCsvPemohon(daftar: readonly PemohonBarisTampil[]): string {
  const header = [
    "ID",
    "Nama Samaran",
    "Kota",
    "Jenis Pembiayaan",
    "Periode",
    "Bersih Rata-rata (Rp)",
    "Kapasitas Cicilan Aman (Rp)",
    "Kepercayaan Sumber",
    "Status Verifikasi",
    "Tanggal Akses",
    "Batas Akses",
  ]
    .map(escapeCsvCell)
    .join(",");

  const rows = daftar.map((item) => {
    const statusTampil =
      item.aksesKedaluwarsa && item.status !== "Dicabut"
        ? "Kedaluwarsa"
        : item.status;
    return [
      item.id,
      item.namaSamar,
      item.kota,
      item.jenisPembiayaan,
      item.aksesAktif ? item.labelPeriode : "Tidak tersedia",
      item.aksesAktif ? item.bersihRataRata : "Akses berakhir",
      item.aksesAktif ? item.kapasitasAman : "Akses berakhir",
      item.aksesAktif ? item.kepercayaanSumber : "Tidak tersedia",
      statusTampil,
      item.tanggalAkses,
      item.batasAkses,
    ]
      .map(escapeCsvCell)
      .join(",");
  });

  return [header, ...rows].join("\n");
}
