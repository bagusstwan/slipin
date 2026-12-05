import type { BiayaKategori } from "./types";

export type KunciKategoriBiaya = keyof BiayaKategori;

export interface InfoKategoriBiaya {
  kunci: KunciKategoriBiaya;
  label: string;
  petunjuk: string;
}

/**
 * Daftar kategori biaya operasional bulanan pekerja gig (S5).
 */
export const KATEGORI_BIAYA_META: readonly InfoKategoriBiaya[] = [
  {
    kunci: "bensin",
    label: "Bensin / pengisian daya",
    petunjuk:
      "Pengeluaran bahan bakar atau pengisian baterai kendaraan per bulan.",
  },
  {
    kunci: "servis",
    label: "Servis dan suku cadang",
    petunjuk: "Ganti oli, ban, rem, atau perawatan rutin kendaraan.",
  },
  {
    kunci: "pulsa",
    label: "Pulsa / kuota internet",
    petunjuk: "Paket data dan pulsa yang dipakai saat bekerja.",
  },
  {
    kunci: "cicilanKendaraan",
    label: "Cicilan kendaraan",
    petunjuk: "Angsuran atau sewa kendaraan operasional bulanan.",
  },
  {
    kunci: "parkirTol",
    label: "Parkir / tol",
    petunjuk: "Biaya parkir lokasi penjemputan, pengantaran, dan jalan tol.",
  },
  {
    kunci: "lainnya",
    label: "Lainnya",
    petunjuk: "Jas hujan, perlengkapan pengantaran, atau biaya kerja lainnya.",
  },
];

export interface AsumsiPerkiraanBensin {
  jarakKmPerBulan: number;
  konsumsiKmPerLiter: number;
  hargaPerLiter: number;
}

/**
 * Asumsi awal prototype untuk kalkulator perkiraan bensin/daya bulanan.
 * Nilai bersifat perkiraan ilustratif untuk demo, bukan harga resmi.
 */
export const ASUMSI_PERKIRAAN_BENSIN: AsumsiPerkiraanBensin = {
  jarakKmPerBulan: 2_500,
  konsumsiKmPerLiter: 40,
  hargaPerLiter: 10_000,
};
