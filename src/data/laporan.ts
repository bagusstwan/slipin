import { absoluteUrl } from "../lib/site";
import type { PlatformId } from "./types";

/**
 * Data tetap pratinjau untuk dokumen Laporan Pendapatan (S7) dan modal bagikan.
 * Nomor laporan, kode verifikasi, dan URL tautan bersifat ilustratif.
 */
export const NOMOR_LAPORAN_CONTOH = "SLP-2026-1203-4821";
export const KODE_VERIFIKASI_CONTOH = "VER-SLP-4821-86A9";
export const URL_TAUTAN_DEMO_BASE = absoluteUrl("/lender/pmh-01");

export const SUMBER_TERVERIFIKASI_LAPORAN: readonly PlatformId[] = [
  "gojek",
  "grab",
  "maxim",
];

export const CATATAN_PEMBATASAN_LAPORAN =
  "Dokumen ini disusun dari data yang diunggah pekerja dan bukan jaminan kredit.";

export type IdMasaBerlakuTautan = "24j" | "7h" | "30h";

export interface OpsiMasaBerlakuTautan {
  id: IdMasaBerlakuTautan;
  label: string;
  tambahHari: number;
}

export const OPSI_MASA_BERLAKU_TAUTAN: readonly OpsiMasaBerlakuTautan[] = [
  { id: "24j", label: "24 jam", tambahHari: 1 },
  { id: "7h", label: "7 hari", tambahHari: 7 },
  { id: "30h", label: "30 hari", tambahHari: 30 },
];
