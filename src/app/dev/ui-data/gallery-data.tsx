import { StatusBadge } from "@/components/ui";
import type {
  DataTableColumn,
  DropzoneFile,
  StepperStep,
} from "@/components/ui";
import { BIAYA_BULANAN, HASIL_BACA_OCR, PENDAPATAN_BULANAN } from "@/data";
import type { PemohonPembiayaan } from "@/data";
import { formatJuta, formatTanggal } from "@/lib/format";
import {
  hitungBersih,
  hitungKotor,
  kapasitasCicilanAman,
  rataRata,
  totalBiaya,
} from "@/lib/income";

export const STEPPER_STEPS: readonly StepperStep[] = [
  { id: "platform", label: "Pilih platform" },
  { id: "unggah", label: "Unggah tangkapan layar" },
  { id: "tinjau", label: "Tinjau hasil baca" },
];

export const INITIAL_FILES: DropzoneFile[] = HASIL_BACA_OCR.slice(0, 3).map(
  (item, index) => ({
    id: item.id,
    name: `rekap-${item.platform}-${item.tanggal}.png`,
    size: (index + 1) * 420_000,
    progress: index === 0 ? 100 : index === 1 ? 65 : 25,
    status: index === 0 ? "selesai" : "memproses",
  })
);

export function rataBersihPemohon(pemohon: PemohonPembiayaan): number {
  return Math.round(
    rataRata(pemohon.bersihPerBulan.map((bulan) => bulan.bersih))
  );
}

export const PEMOHON_COLUMNS: readonly DataTableColumn<PemohonPembiayaan>[] = [
  {
    id: "nama",
    header: "Nama pemohon",
    accessor: (row) => row.namaSamar,
  },
  {
    id: "jenis",
    header: "Pembiayaan",
    accessor: (row) => row.jenisPembiayaan,
  },
  {
    id: "bersih",
    header: "Rata-rata bersih",
    align: "right",
    sortable: true,
    sortType: "number",
    sortValue: rataBersihPemohon,
    render: (row) => formatJuta(rataBersihPemohon(row)),
  },
  {
    id: "status",
    header: "Status",
    render: (row) => <StatusBadge status={row.status} />,
  },
  {
    id: "akses",
    header: "Akses diberikan",
    sortable: true,
    sortType: "date",
    accessor: (row) => row.tanggalAkses,
    render: (row) => formatTanggal(row.tanggalAkses),
  },
];

export function computeSummaryStats() {
  const kotorList = PENDAPATAN_BULANAN.map(hitungKotor);
  const biayaList = BIAYA_BULANAN.map(totalBiaya);
  const bersihList = PENDAPATAN_BULANAN.map((p, index) =>
    hitungBersih(p, BIAYA_BULANAN[index])
  );
  const rataKotor = rataRata(kotorList);
  const rataBiaya = rataRata(biayaList);
  const rataBersih = rataRata(bersihList);
  const cicilanAman = kapasitasCicilanAman(rataBersih);

  return {
    rataKotor,
    rataBiaya,
    rataBersih,
    cicilanAman,
    selisihBersihNov: bersihList[5] - bersihList[4],
    selisihBiayaNov: biayaList[5] - biayaList[4],
  };
}
