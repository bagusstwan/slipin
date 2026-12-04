const NAMA_BULAN = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Agu",
  "Sep",
  "Okt",
  "Nov",
  "Des",
] as const;

const HARI_PER_BULAN = [
  31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31,
] as const;

function isTahunKabisat(tahun: number): boolean {
  return (tahun % 4 === 0 && tahun % 100 !== 0) || tahun % 400 === 0;
}

function jumlahHariBulan(tahun: number, bulan: number): number {
  if (bulan === 2 && isTahunKabisat(tahun)) {
    return 29;
  }
  return HARI_PER_BULAN[bulan - 1];
}

export function parseBulanISO(iso: string): { tahun: number; bulan: number } {
  const match = /^(\d{4})-(\d{2})$/.exec(iso);
  if (!match) {
    throw new RangeError(`Format bulan ISO tidak valid: "${iso}"`);
  }
  const tahun = Number(match[1]);
  const bulan = Number(match[2]);
  if (bulan < 1 || bulan > 12) {
    throw new RangeError(`Bulan di luar rentang 1-12: "${iso}"`);
  }
  return { tahun, bulan };
}

export function parseTanggalISO(iso: string): {
  tahun: number;
  bulan: number;
  hari: number;
} {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) {
    throw new RangeError(`Format tanggal ISO tidak valid: "${iso}"`);
  }
  const tahun = Number(match[1]);
  const bulan = Number(match[2]);
  const hari = Number(match[3]);
  if (bulan < 1 || bulan > 12) {
    throw new RangeError(`Bulan di luar rentang 1-12: "${iso}"`);
  }
  const maksHari = jumlahHariBulan(tahun, bulan);
  if (hari < 1 || hari > maksHari) {
    throw new RangeError(`Tanggal di luar rentang bulan: "${iso}"`);
  }
  return { tahun, bulan, hari };
}

export function formatRupiah(n: number): string {
  if (!Number.isFinite(n)) {
    throw new RangeError(`Nilai rupiah tidak valid: ${n}`);
  }
  const bulat = Math.round(n);
  if (bulat === 0) {
    return "Rp 0";
  }
  const bagian = Math.abs(bulat)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return bulat < 0 ? `-Rp ${bagian}` : `Rp ${bagian}`;
}

export function formatJuta(n: number): string {
  if (!Number.isFinite(n)) {
    throw new RangeError(`Nilai rupiah tidak valid: ${n}`);
  }
  if (Math.abs(n) < 1_000_000) {
    return formatRupiah(n);
  }
  const nilaiJuta = (n / 1_000_000).toFixed(2).replace(".", ",");
  return `${nilaiJuta} jt`;
}

export function formatPersen(nilai: number, digit = 0): string {
  if (!Number.isFinite(nilai)) {
    throw new RangeError(`Nilai persen tidak valid: ${nilai}`);
  }
  if (!Number.isInteger(digit) || digit < 0) {
    throw new RangeError(`Jumlah digit desimal tidak valid: ${digit}`);
  }
  return `${(nilai * 100).toFixed(digit).replace(".", ",")}%`;
}

export function formatTanggal(iso: string): string {
  const { tahun, bulan, hari } = parseTanggalISO(iso);
  return `${hari} ${NAMA_BULAN[bulan - 1]} ${tahun}`;
}

export function formatBulan(iso: string): string {
  const { tahun, bulan } = parseBulanISO(iso);
  return `${NAMA_BULAN[bulan - 1]} ${tahun}`;
}

export function formatRentangBulan(
  mulaiISO: string,
  selesaiISO: string
): string {
  const mulai = parseBulanISO(mulaiISO);
  const selesai = parseBulanISO(selesaiISO);
  if (
    mulai.tahun > selesai.tahun ||
    (mulai.tahun === selesai.tahun && mulai.bulan > selesai.bulan)
  ) {
    throw new RangeError(
      `Rentang bulan terbalik: "${mulaiISO}" sampai "${selesaiISO}"`
    );
  }
  const namaMulai = NAMA_BULAN[mulai.bulan - 1];
  const namaSelesai = NAMA_BULAN[selesai.bulan - 1];
  if (mulai.tahun === selesai.tahun) {
    if (mulai.bulan === selesai.bulan) {
      return `${namaMulai} ${mulai.tahun}`;
    }
    return `${namaMulai}-${namaSelesai} ${mulai.tahun}`;
  }
  return `${namaMulai} ${mulai.tahun}-${namaSelesai} ${selesai.tahun}`;
}
