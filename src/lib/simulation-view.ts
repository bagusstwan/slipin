import type { JenisPembiayaan, ZonaCicilan } from "../data/types";
import { formatPersen, formatRupiah } from "./format";
import {
  hitungCicilan,
  rasioCicilan,
  rasioSetelahPenurunan,
  sisaSetelahCicilan,
  zonaCicilan,
} from "./installment";

export const JENIS_PEMBIAYAAN_OPTIONS: readonly JenisPembiayaan[] = [
  "KPR",
  "KUR",
  "Motor",
  "Lainnya",
];

export const MIN_POKOK_PINJAMAN = 1;
export const MAX_POKOK_PINJAMAN = 5_000_000_000;
export const MIN_TENOR_BULAN = 1;
export const MAX_TENOR_BULAN = 360;
export const MIN_BUNGA_PERSEN = 0;
export const MAX_BUNGA_PERSEN = 48;

export interface ValidasiAngkaHasil {
  valid: boolean;
  value: number | null;
  error: string | null;
}

export function validasiPokokPinjaman(raw: string): ValidasiAngkaHasil {
  const trimmed = raw.trim();
  if (!trimmed) {
    return {
      valid: false,
      value: null,
      error: "Masukkan nominal pembiayaan dalam rupiah.",
    };
  }
  if (/[.,]/.test(trimmed) || !/^-?\d+$/.test(trimmed)) {
    return {
      valid: false,
      value: null,
      error: "Nominal harus berupa angka bulat rupiah tanpa titik atau huruf.",
    };
  }
  const parsed = Number(trimmed);
  if (!Number.isSafeInteger(parsed) || parsed < MIN_POKOK_PINJAMAN) {
    return {
      valid: false,
      value: null,
      error: "Nominal pembiayaan harus lebih dari Rp 0.",
    };
  }
  if (parsed > MAX_POKOK_PINJAMAN) {
    return {
      valid: false,
      value: null,
      error: `Nominal maksimal simulasi ${formatRupiah(MAX_POKOK_PINJAMAN)}.`,
    };
  }
  return { valid: true, value: parsed, error: null };
}

export function validasiTenorBulan(raw: string): ValidasiAngkaHasil {
  const trimmed = raw.trim();
  if (!trimmed) {
    return {
      valid: false,
      value: null,
      error: "Masukkan tenor dalam satuan bulan.",
    };
  }
  if (!/^-?\d+$/.test(trimmed)) {
    return {
      valid: false,
      value: null,
      error: "Tenor harus berupa bilangan bulat bulan (mis. 12 atau 240).",
    };
  }
  const parsed = Number(trimmed);
  if (!Number.isInteger(parsed) || parsed < MIN_TENOR_BULAN) {
    return {
      valid: false,
      value: null,
      error: `Tenor minimal ${MIN_TENOR_BULAN} bulan.`,
    };
  }
  if (parsed > MAX_TENOR_BULAN) {
    return {
      valid: false,
      value: null,
      error: `Tenor maksimal ${MAX_TENOR_BULAN} bulan.`,
    };
  }
  return { valid: true, value: parsed, error: null };
}

export function validasiBungaTahunan(raw: string): ValidasiAngkaHasil {
  const trimmed = raw.trim();
  if (!trimmed) {
    return {
      valid: false,
      value: null,
      error: "Masukkan perkiraan suku bunga tahunan (isi 0 jika 0%).",
    };
  }
  const normalized = trimmed.replace(",", ".");
  if (!/^-?\d+(\.\d+)?$/.test(normalized)) {
    return {
      valid: false,
      value: null,
      error: "Suku bunga harus berupa angka (contoh 5 atau 5,5).",
    };
  }
  const persen = Number(normalized);
  if (!Number.isFinite(persen) || persen < MIN_BUNGA_PERSEN) {
    return {
      valid: false,
      value: null,
      error: "Suku bunga tahunan tidak boleh negatif.",
    };
  }
  if (persen > MAX_BUNGA_PERSEN) {
    return {
      valid: false,
      value: null,
      error: `Perkiraan suku bunga maksimal ${MAX_BUNGA_PERSEN}% per tahun.`,
    };
  }
  return { valid: true, value: persen / 100, error: null };
}

export interface SimulationSummaryView {
  cicilanBulanan: number;
  rasio: number;
  zona: ZonaCicilan;
  labelZona: "Aman" | "Waspada" | "Berisiko";
  kalimatRasio: string;
  catatanZona: string;
  sisaBulanan: number;
  bersihSetelahTurun: number;
  rasioSetelahTurun: number;
  zonaSetelahTurun: ZonaCicilan;
  labelZonaSetelahTurun: "Aman" | "Waspada" | "Berisiko";
}

export function zonaDariRasioTampil(rasio: number): ZonaCicilan {
  if (!Number.isFinite(rasio)) {
    return rasio < 0 ? "aman" : "berisiko";
  }
  const rasioAman = Math.max(0, rasio);
  // Samakan pembulatan 1 desimal dengan formatPersen(rasio, 1) agar label dan zona konsisten.
  const persenTerbulat = Number((rasioAman * 100).toFixed(1));
  return zonaCicilan(persenTerbulat / 100);
}

export function labelZonaCicilan(
  zona: ZonaCicilan
): "Aman" | "Waspada" | "Berisiko" {
  switch (zona) {
    case "aman":
      return "Aman";
    case "waspada":
      return "Waspada";
    case "berisiko":
      return "Berisiko";
  }
}

export function catatanUntukZona(zona: ZonaCicilan): string {
  switch (zona) {
    case "aman":
      return "Cicilan masih memberi ruang cukup untuk biaya operasional dan dana darurat bulanan.";
    case "waspada":
      return "Porsi cicilan berada di antara 30% hingga 40%. Pertimbangkan cadangan kas sebelum menambah kewajiban.";
    case "berisiko":
      return "Porsi cicilan melebihi batas aman 40%. Pertimbangkan nominal lebih kecil, tenor lebih panjang, atau menunda pengajuan baru.";
  }
}

export function hitungRingkasanSimulasi(params: {
  pokok: number;
  bungaTahunan: number;
  tenorBulan: number;
  bersihRataRata: number;
}): SimulationSummaryView {
  const { pokok, bungaTahunan, tenorBulan, bersihRataRata } = params;
  const cicilanBulanan = hitungCicilan(pokok, bungaTahunan, tenorBulan);
  const rasio = rasioCicilan(cicilanBulanan, bersihRataRata);
  const zona = zonaDariRasioTampil(rasio);
  const labelZona = labelZonaCicilan(zona);
  const sisaBulanan = sisaSetelahCicilan(bersihRataRata, cicilanBulanan);

  const bersihSetelahTurun = Math.round(bersihRataRata * 0.8);
  const rasioSetelahTurun = rasioSetelahPenurunan(
    cicilanBulanan,
    bersihRataRata,
    0.2
  );
  const zonaSetelahTurun = zonaDariRasioTampil(rasioSetelahTurun);

  return {
    cicilanBulanan,
    rasio,
    zona,
    labelZona,
    kalimatRasio: `Cicilan ini mengambil ${formatPersen(rasio, 1)} pendapatan bersih rata-rata Anda.`,
    catatanZona: catatanUntukZona(zona),
    sisaBulanan,
    bersihSetelahTurun,
    rasioSetelahTurun,
    zonaSetelahTurun,
    labelZonaSetelahTurun: labelZonaCicilan(zonaSetelahTurun),
  };
}
