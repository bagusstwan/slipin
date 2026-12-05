import {
  CATATAN_PEMBATASAN_LAPORAN,
  KODE_VERIFIKASI_CONTOH,
  NOMOR_LAPORAN_CONTOH,
} from "../data/laporan";
import type {
  BiayaBulan,
  KonsistensiPendapatan,
  Pekerja,
  PendapatanBulan,
  PlatformId,
  PlatformInfo,
  SkenarioSimulasi,
} from "../data/types";
import { formatBulan } from "./format";
import {
  hitungBersih,
  hitungKotor,
  kapasitasCicilanAman,
  rataRata,
  totalBiaya,
} from "./income";
import {
  ambilPeriode,
  buatBannerPeriode,
  rentangPeriode,
  type PilihanPeriode,
} from "./period";
import {
  hitungRingkasanSimulasi,
  type SimulationSummaryView,
} from "./simulation-view";

export interface OpsiSusunLaporan {
  periode: PilihanPeriode;
  sertakanPlatform: boolean;
  sertakanBiaya: boolean;
  sertakanSimulasi: boolean;
  lembagaPenerima?: string;
}

export interface BarisBulananLaporan {
  bulan: string;
  labelBulan: string;
  gojek: number;
  grab: number;
  maxim: number;
  lainnya: number;
  kotor: number;
  biaya: number;
  bersih: number;
}

export interface SumberLaporanItem {
  id: PlatformId;
  nama: string;
  halamanDifoto: string;
}

export interface RingkasanSimulasiLaporan extends SimulationSummaryView {
  jenisPembiayaan: SkenarioSimulasi["jenisPembiayaan"];
  pokok: number;
  bungaTahunan: number;
  tenorBulan: number;
}

export interface DataLaporanPendapatan {
  nomorLaporan: string;
  tanggalTerbit: string;
  periodeDipilih: PilihanPeriode;
  rentangLabel: string;
  bannerPeriode: string | null;
  cukupData: boolean;
  pekerja: Pekerja;
  barisBulanan: BarisBulananLaporan[];
  rataKotor: number;
  rataBiaya: number;
  rataBersih: number;
  kapasitasAman: number;
  konsistensi: KonsistensiPendapatan;
  sumberData: SumberLaporanItem[];
  kodeVerifikasi: string;
  qrMatriks: boolean[][];
  pernyataanPersetujuan: string;
  catatanPembatasan: string;
  opsi: {
    sertakanPlatform: boolean;
    sertakanBiaya: boolean;
    sertakanSimulasi: boolean;
  };
  simulasi: RingkasanSimulasiLaporan | null;
}

function isFinderModule(row: number, col: number, size: number): boolean {
  const corners = [
    { top: 0, left: 0 },
    { top: 0, left: size - 7 },
    { top: size - 7, left: 0 },
  ];
  for (const corner of corners) {
    const dr = row - corner.top;
    const dc = col - corner.left;
    if (dr >= 0 && dr < 7 && dc >= 0 && dc < 7) {
      const outerBorder = dr === 0 || dr === 6 || dc === 0 || dc === 6;
      const innerSquare = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
      return outerBorder || innerSquare;
    }
  }
  return false;
}

function isFinderQuietZone(row: number, col: number, size: number): boolean {
  const topLeft = row <= 7 && col <= 7 && (row === 7 || col === 7);
  const topRight =
    row <= 7 && col >= size - 8 && (row === 7 || col === size - 8);
  const bottomLeft =
    row >= size - 8 && col <= 7 && (row === size - 8 || col === 7);
  return topLeft || topRight || bottomLeft;
}

/**
 * Menghasilkan matriks kotak-kotak deterministik untuk QR dummy berbasis teks input
 * tanpa pustaka eksternal dan tanpa Math.random.
 */
export function bangkitkanMatriksQrDummy(
  kode: string,
  ukuran = 21
): boolean[][] {
  if (!Number.isInteger(ukuran) || ukuran < 17) {
    throw new RangeError(`Ukuran matriks QR tidak valid: ${ukuran}`);
  }

  let hash = 2166136261;
  for (let i = 0; i < kode.length; i += 1) {
    hash ^= kode.charCodeAt(i);
    hash = Math.imul(hash, 16777619) >>> 0;
  }
  if (hash === 0) {
    hash = 0x9e3779b9;
  }

  let state = hash >>> 0;
  const nextBit = () => {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    state >>>= 0;
    return (state & 1) === 1;
  };

  const matriks: boolean[][] = [];
  for (let r = 0; r < ukuran; r += 1) {
    const baris: boolean[] = [];
    for (let c = 0; c < ukuran; c += 1) {
      if (isFinderModule(r, c, ukuran)) {
        baris.push(true);
      } else if (
        (r < 7 && c < 7) ||
        (r < 7 && c >= ukuran - 7) ||
        (r >= ukuran - 7 && c < 7) ||
        isFinderQuietZone(r, c, ukuran)
      ) {
        baris.push(false);
      } else if (r === 6 || c === 6) {
        baris.push((r + c) % 2 === 0);
      } else {
        baris.push(nextBit());
      }
    }
    matriks.push(baris);
  }
  return matriks;
}

export function susunLaporanPendapatan(params: {
  pendapatan: readonly PendapatanBulan[];
  biaya: readonly BiayaBulan[];
  pekerja: Pekerja;
  konsistensi: KonsistensiPendapatan;
  daftarPlatform: readonly PlatformInfo[];
  sumberTerpakai: readonly PlatformId[];
  skenarioSimulasi: SkenarioSimulasi;
  tanggalTerbit: string;
  opsi: OpsiSusunLaporan;
  nomorLaporan?: string;
  kodeVerifikasi?: string;
}): DataLaporanPendapatan {
  const {
    pendapatan,
    biaya,
    pekerja,
    konsistensi,
    daftarPlatform,
    sumberTerpakai,
    skenarioSimulasi,
    tanggalTerbit,
    opsi,
    nomorLaporan = NOMOR_LAPORAN_CONTOH,
    kodeVerifikasi = KODE_VERIFIKASI_CONTOH,
  } = params;

  const pendapatanPeriode = ambilPeriode(pendapatan, opsi.periode);
  const biayaMap = new Map(biaya.map((item) => [item.bulan, item]));

  const barisBulanan: BarisBulananLaporan[] = pendapatanPeriode.map((p) => {
    const biayaBulan = biayaMap.get(p.bulan);
    const totalBiayaBulan = biayaBulan ? totalBiaya(biayaBulan) : 0;
    const kotor = hitungKotor(p);
    const bersih = hitungBersih(p, totalBiayaBulan);
    return {
      bulan: p.bulan,
      labelBulan: formatBulan(p.bulan),
      gojek: p.gojek,
      grab: p.grab,
      maxim: p.maxim,
      lainnya: p.lainnya ?? 0,
      kotor,
      biaya: totalBiayaBulan,
      bersih,
    };
  });

  const rataKotor = Math.round(rataRata(barisBulanan.map((b) => b.kotor)));
  const rataBiaya = Math.round(rataRata(barisBulanan.map((b) => b.biaya)));
  const rataBersih = Math.round(rataRata(barisBulanan.map((b) => b.bersih)));
  const kapasitasAman = kapasitasCicilanAman(rataBersih);
  const rentangLabel = rentangPeriode(pendapatanPeriode);
  const bannerPeriode = buatBannerPeriode(pendapatan, opsi.periode);
  const cukupData = barisBulanan.length >= 3;

  const sumberData = daftarPlatform
    .filter((platform) => sumberTerpakai.includes(platform.id))
    .map(({ id, nama, halamanDifoto }) => ({ id, nama, halamanDifoto }));

  const simulasi =
    opsi.sertakanSimulasi && rataBersih > 0
      ? {
          ...skenarioSimulasi,
          ...hitungRingkasanSimulasi({
            pokok: skenarioSimulasi.pokok,
            bungaTahunan: skenarioSimulasi.bungaTahunan,
            tenorBulan: skenarioSimulasi.tenorBulan,
            bersihRataRata: rataBersih,
          }),
        }
      : null;

  const penerimaText = opsi.lembagaPenerima
    ? `${opsi.lembagaPenerima}`
    : "lembaga pembiayaan penerima sesuai tautan berbagi aktif";

  const pernyataanPersetujuan = rentangLabel
    ? `${pekerja.nama} menyetujui pembagian laporan pendapatan periode ${rentangLabel} kepada ${penerimaText} selama masa berlaku tautan dan berhak mencabut akses kapan saja.`
    : `${pekerja.nama} dapat membagikan laporan pendapatan setelah minimal 3 bulan catatan tersedia.`;

  return {
    nomorLaporan,
    tanggalTerbit,
    periodeDipilih: opsi.periode,
    rentangLabel,
    bannerPeriode,
    cukupData,
    pekerja,
    barisBulanan,
    rataKotor,
    rataBiaya,
    rataBersih,
    kapasitasAman,
    konsistensi,
    sumberData,
    kodeVerifikasi,
    qrMatriks: bangkitkanMatriksQrDummy(kodeVerifikasi),
    pernyataanPersetujuan,
    catatanPembatasan: CATATAN_PEMBATASAN_LAPORAN,
    opsi: {
      sertakanPlatform: opsi.sertakanPlatform,
      sertakanBiaya: opsi.sertakanBiaya,
      sertakanSimulasi: opsi.sertakanSimulasi,
    },
    simulasi,
  };
}
