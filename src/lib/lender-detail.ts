import { DEMO_TODAY } from "../data/konstanta";
import type {
  BiayaBulan,
  KonsistensiPendapatan,
  PemohonPembiayaan,
  PendapatanBulan,
  PlatformInfo,
  SkenarioSimulasi,
} from "../data/types";
import { formatBulan, formatPersen, formatRentangBulan } from "./format";
import {
  hitungBersih,
  hitungKotor,
  kapasitasCicilanAman,
  rataRata,
  temukanPenurunan,
  totalBiaya,
} from "./income";
import { hitungBersihRataPemohon } from "./lender";
import {
  hitungRingkasanSimulasi,
  type SimulationSummaryView,
} from "./simulation-view";

export interface TandaPerhatianPemohon {
  id: string;
  kategori: "penurunan" | "sumber";
  judul: string;
  deskripsi: string;
}

export interface BarisBulananDetailPemohon {
  bulan: string;
  labelBulan: string;
  kotor: number | null;
  biaya: number | null;
  bersih: number;
  selisihSebelumnya: number | null;
}

export interface SumberDetailPemohon {
  id: string;
  nama: string;
  halamanDifoto: string;
}

export interface IdentitasPemohonTerbatas {
  id: string;
  namaSamar: string;
  kota: string;
  jenisPembiayaan: PemohonPembiayaan["jenisPembiayaan"];
  tanggalAkses: string;
  batasAkses: string;
}

export type DetailPemohonView =
  | { statusAkses: "tidak_ditemukan" }
  | {
      statusAkses: "kedaluwarsa" | "dicabut";
      identitas: IdentitasPemohonTerbatas;
    }
  | {
      statusAkses: "aktif";
      pemohon: PemohonPembiayaan;
      labelPeriode: string;
      bersihRataRata: number;
      rataKotor: number | null;
      rataBiaya: number | null;
      kapasitasAman: number;
      konsistensi: KonsistensiPendapatan;
      simulasi: SimulationSummaryView & SkenarioSimulasi;
      barisBulanan: BarisBulananDetailPemohon[];
      lineChartData: Array<{ bulan: string; value: number }>;
      sumberData: SumberDetailPemohon[];
      tandaPerhatian: TandaPerhatianPemohon[];
    };

export function susunTandaPerhatianPemohon(
  pemohon: PemohonPembiayaan
): TandaPerhatianPemohon[] {
  const daftar: TandaPerhatianPemohon[] = [];
  const penurunanList = temukanPenurunan(pemohon.bersihPerBulan, 10);

  for (const item of penurunanList) {
    const persenBulat = Math.round(item.penurunan * 100);
    daftar.push({
      id: `drop-${item.bulan}`,
      kategori: "penurunan",
      judul: `Bulan ${formatBulan(item.bulan)} turun ${persenBulat}%`,
      deskripsi: `Pendapatan bersih turun ${formatPersen(item.penurunan, 1)} dibanding bulan sebelumnya (melebihi ambang 10%).`,
    });
  }

  if (pemohon.kepercayaanSumber === "Sedang") {
    daftar.push({
      id: "source-medium",
      kategori: "sumber",
      judul: "Kepercayaan sumber data Sedang",
      deskripsi:
        "Sebagian tangkapan layar unggahan memiliki tingkat keterbacaan sedang dan disarankan ditinjau ulang.",
    });
  }

  return daftar;
}

export function susunDetailPemohon(params: {
  id: string;
  daftarPemohon: readonly PemohonPembiayaan[];
  daftarPlatform: readonly PlatformInfo[];
  pendapatanPekerjaUtama?: readonly PendapatanBulan[];
  biayaPekerjaUtama?: readonly BiayaBulan[];
  konsistensiUtama?: KonsistensiPendapatan;
  skenarioSimulasi: SkenarioSimulasi;
  tanggalHariIni?: string;
}): DetailPemohonView {
  const {
    id,
    daftarPemohon,
    daftarPlatform,
    pendapatanPekerjaUtama,
    biayaPekerjaUtama,
    konsistensiUtama,
    skenarioSimulasi,
    tanggalHariIni = DEMO_TODAY,
  } = params;

  const pemohon = daftarPemohon.find((item) => item.id === id);
  if (!pemohon) {
    return { statusAkses: "tidak_ditemukan" };
  }

  if (pemohon.status === "Dicabut") {
    return {
      statusAkses: "dicabut",
      identitas: {
        id: pemohon.id,
        namaSamar: pemohon.namaSamar,
        kota: pemohon.kota,
        jenisPembiayaan: pemohon.jenisPembiayaan,
        tanggalAkses: pemohon.tanggalAkses,
        batasAkses: pemohon.batasAkses,
      },
    };
  }

  if (pemohon.batasAkses < tanggalHariIni) {
    return {
      statusAkses: "kedaluwarsa",
      identitas: {
        id: pemohon.id,
        namaSamar: pemohon.namaSamar,
        kota: pemohon.kota,
        jenisPembiayaan: pemohon.jenisPembiayaan,
        tanggalAkses: pemohon.tanggalAkses,
        batasAkses: pemohon.batasAkses,
      },
    };
  }

  const labelPeriode = formatRentangBulan(
    pemohon.periodeMulai,
    pemohon.periodeSelesai
  );
  const bersihRataRata = hitungBersihRataPemohon(pemohon);
  const kapasitasAman = kapasitasCicilanAman(bersihRataRata);
  const tandaPerhatian = susunTandaPerhatianPemohon(pemohon);

  let rataKotor: number | null = null;
  let rataBiaya: number | null = null;
  let barisBulanan: BarisBulananDetailPemohon[];

  const punyaRincianLengkap =
    pemohon.id === "pmh-01" &&
    Boolean(pendapatanPekerjaUtama) &&
    Boolean(biayaPekerjaUtama) &&
    pendapatanPekerjaUtama!.length === biayaPekerjaUtama!.length;

  if (punyaRincianLengkap && pendapatanPekerjaUtama && biayaPekerjaUtama) {
    const biayaMap = new Map(biayaPekerjaUtama.map((b) => [b.bulan, b]));
    barisBulanan = pendapatanPekerjaUtama.map((p, index) => {
      const b = biayaMap.get(p.bulan);
      const kotorVal = hitungKotor(p);
      const biayaVal = b ? totalBiaya(b) : 0;
      const bersihVal = hitungBersih(p, biayaVal);
      const prevBersih =
        index > 0 ? pemohon.bersihPerBulan[index - 1]?.bersih : undefined;
      return {
        bulan: p.bulan,
        labelBulan: formatBulan(p.bulan),
        kotor: kotorVal,
        biaya: biayaVal,
        bersih: bersihVal,
        selisihSebelumnya:
          prevBersih !== undefined ? bersihVal - prevBersih : null,
      };
    });
    rataKotor = Math.round(rataRata(barisBulanan.map((row) => row.kotor ?? 0)));
    rataBiaya = Math.round(rataRata(barisBulanan.map((row) => row.biaya ?? 0)));
  } else {
    barisBulanan = pemohon.bersihPerBulan.map((row, index) => {
      const prev = index > 0 ? pemohon.bersihPerBulan[index - 1].bersih : null;
      return {
        bulan: row.bulan,
        labelBulan: formatBulan(row.bulan),
        kotor: null,
        biaya: null,
        bersih: row.bersih,
        selisihSebelumnya: prev !== null ? row.bersih - prev : null,
      };
    });
  }

  const konsistensi: KonsistensiPendapatan =
    pemohon.id === "pmh-01" && konsistensiUtama
      ? konsistensiUtama
      : {
          nilai:
            temukanPenurunan(pemohon.bersihPerBulan, 10).length > 0 ? 78 : 88,
          label:
            temukanPenurunan(pemohon.bersihPerBulan, 10).length > 0
              ? "Cukup stabil"
              : "Stabil",
          penjelasan:
            temukanPenurunan(pemohon.bersihPerBulan, 10).length > 0
              ? "Terdapat fluktuasi di atas 10% pada salah satu bulan dalam periode ini."
              : "Pemasukan bersih enam bulan terakhir konsisten tanpa penurunan tajam.",
        };

  const sumberData: SumberDetailPemohon[] = daftarPlatform
    .filter((p) => pemohon.sumberData.includes(p.id))
    .map(({ id: pid, nama, halamanDifoto }) => ({
      id: pid,
      nama,
      halamanDifoto,
    }));

  const simulasi = {
    ...skenarioSimulasi,
    ...hitungRingkasanSimulasi({
      pokok: skenarioSimulasi.pokok,
      bungaTahunan: skenarioSimulasi.bungaTahunan,
      tenorBulan: skenarioSimulasi.tenorBulan,
      bersihRataRata,
    }),
  };

  return {
    statusAkses: "aktif",
    pemohon,
    labelPeriode,
    bersihRataRata,
    rataKotor,
    rataBiaya,
    kapasitasAman,
    konsistensi,
    simulasi,
    barisBulanan,
    lineChartData: pemohon.bersihPerBulan.map((b) => ({
      bulan: b.bulan,
      value: b.bersih,
    })),
    sumberData,
    tandaPerhatian,
  };
}

export function validasiPesanPermintaanData(raw: string): {
  valid: boolean;
  error: string | null;
} {
  const trimmed = raw.trim();
  if (!trimmed) {
    return {
      valid: false,
      error: "Tuliskan catatan data tambahan yang diminta kepada pemohon.",
    };
  }
  if (trimmed.length < 10) {
    return {
      valid: false,
      error: "Keterangan permintaan minimal 10 karakter agar jelas.",
    };
  }
  return { valid: true, error: null };
}
