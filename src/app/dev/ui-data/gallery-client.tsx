"use client";

import { useRef, useState } from "react";
import {
  Button,
  Card,
  DataTable,
  Drawer,
  Dropzone,
  EmptyState,
  Field,
  Input,
  Modal,
  Skeleton,
  SkeletonStat,
  Stat,
  StatusBadge,
  Stepper,
  useToast,
} from "@/components/ui";
import type {
  DataTableColumn,
  DropzoneFile,
  StepperStep,
} from "@/components/ui";
import {
  BIAYA_BULANAN,
  DAFTAR_PEMOHON,
  HASIL_BACA_OCR,
  PENDAPATAN_BULANAN,
} from "@/data";
import type { PemohonPembiayaan } from "@/data";
import { formatJuta, formatRupiah, formatTanggal } from "@/lib/format";
import {
  hitungBersih,
  hitungKotor,
  kapasitasCicilanAman,
  rataRata,
  totalBiaya,
} from "@/lib/income";

const STEPPER_STEPS: readonly StepperStep[] = [
  { id: "platform", label: "Pilih platform" },
  { id: "unggah", label: "Unggah tangkapan layar" },
  { id: "tinjau", label: "Tinjau hasil baca" },
];

const INITIAL_FILES: DropzoneFile[] = HASIL_BACA_OCR.slice(0, 3).map(
  (item, index) => ({
    id: item.id,
    name: `rekap-${item.platform}-${item.tanggal}.png`,
    size: (index + 1) * 420_000,
    progress: index === 0 ? 100 : index === 1 ? 65 : 25,
    status: index === 0 ? "selesai" : "memproses",
  })
);

function rataBersihPemohon(pemohon: PemohonPembiayaan): number {
  return Math.round(
    rataRata(pemohon.bersihPerBulan.map((bulan) => bulan.bersih))
  );
}

const PEMOHON_COLUMNS: readonly DataTableColumn<PemohonPembiayaan>[] = [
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

export function UiDataGalleryClient() {
  const { showToast } = useToast();
  const [step, setStep] = useState(2);
  const [files, setFiles] = useState<DropzoneFile[]>(INITIAL_FILES);
  const fileCounterRef = useRef(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [pemohonRows, setPemohonRows] =
    useState<readonly PemohonPembiayaan[]>(DAFTAR_PEMOHON);

  const kotorList = PENDAPATAN_BULANAN.map(hitungKotor);
  const biayaList = BIAYA_BULANAN.map(totalBiaya);
  const bersihList = PENDAPATAN_BULANAN.map((p, index) =>
    hitungBersih(p, BIAYA_BULANAN[index])
  );

  const rataKotor = rataRata(kotorList);
  const rataBiaya = rataRata(biayaList);
  const rataBersih = rataRata(bersihList);
  const cicilanAman = kapasitasCicilanAman(rataBersih);

  const selisihBersihNov = bersihList[5] - bersihList[4];
  const selisihBiayaNov = biayaList[5] - biayaList[4];

  function handleFilesAdded(incoming: File[]) {
    setFiles((prev) => [
      ...prev,
      ...incoming.map((file) => {
        fileCounterRef.current += 1;
        return {
          id: `upload-${fileCounterRef.current}`,
          name: file.name,
          size: file.size,
          progress: 40,
          status: "memproses" as const,
        };
      }),
    ]);
  }

  function handleRemoveFile(id: string) {
    setFiles((prev) => prev.filter((item) => item.id !== id));
  }

  function simulateProgress() {
    setFiles((prev) =>
      prev.map((item) => {
        const nextProgress = Math.min(100, item.progress + 35);
        return {
          ...item,
          progress: nextProgress,
          status: nextProgress === 100 ? "selesai" : "memproses",
        };
      })
    );
  }

  return (
    <div className="mt-12 space-y-12">
      <section aria-labelledby="heading-stat" className="space-y-6">
        <div>
          <h2
            id="heading-stat"
            className="tracking-heading text-ink text-2xl font-medium"
          >
            Stat
          </h2>
          <p className="measure text-ink-2 mt-1 text-sm">
            Ringkasan angka utama dari data dummy pekerja contoh periode Jun-Nov
            2026.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Stat
            data-test="stat-primary"
            emphasis="primary"
            label="Pendapatan bersih rata-rata"
            value={formatJuta(rataBersih)}
            delta={{
              direction: "up",
              text: `naik ${formatRupiah(selisihBersihNov)} dari Okt`,
            }}
            helper="Setelah dikurangi biaya operasional bulanan"
            className="sm:col-span-2 lg:col-span-3"
          />
          <Stat
            data-test="stat-default"
            label="Pendapatan kotor rata-rata"
            value={formatJuta(rataKotor)}
            delta={{ direction: "flat", text: "rata-rata 6 bulan terakhir" }}
          />
          <Stat
            label="Biaya operasional rata-rata"
            value={formatJuta(rataBiaya)}
            delta={{
              direction: "down",
              text: `naik ${formatRupiah(selisihBiayaNov)} dari Okt`,
            }}
          />
          <Stat
            label="Kapasitas cicilan aman"
            value={formatJuta(cicilanAman)}
            helper="Batas 30% dari pendapatan bersih rata-rata"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Stat label="Pendapatan bersih" loading />
          <SkeletonStat emphasis="primary" />
        </div>
      </section>

      <section aria-labelledby="heading-skeleton-empty" className="space-y-6">
        <div>
          <h2
            id="heading-skeleton-empty"
            className="tracking-heading text-ink text-2xl font-medium"
          >
            Skeleton dan EmptyState
          </h2>
          <p className="measure text-ink-2 mt-1 text-sm">
            Penanda pemuatan dan keadaan kosong tanpa ilustrasi dekoratif.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <Card title="Skeleton dasar" as="h3">
            <div className="space-y-3">
              <Skeleton variant="line" className="w-2/3" />
              <Skeleton variant="line" />
              <Skeleton variant="block" />
            </div>
          </Card>

          <EmptyState
            title="Belum ada data pendapatan"
            description="Unggah rekap mingguan pertama Anda untuk melihat pendapatan bersih."
            action={
              <Button variant="primary" size="md">
                Unggah rekap pendapatan
              </Button>
            }
          />
        </div>
      </section>

      <section aria-labelledby="heading-stepper" className="space-y-6">
        <div>
          <h2
            id="heading-stepper"
            className="tracking-heading text-ink text-2xl font-medium"
          >
            Stepper
          </h2>
          <p className="measure text-ink-2 mt-1 text-sm">
            Alur tiga langkah unggahan sumber data dengan ringkasan ringkas pada
            ponsel.
          </p>
        </div>

        <Card>
          <div className="space-y-6">
            <Stepper steps={STEPPER_STEPS} currentStep={step} />
            <div className="flex flex-wrap items-center gap-3">
              <Button
                variant="secondary"
                size="md"
                disabled={step <= 1}
                onClick={() => setStep((s) => Math.max(1, s - 1))}
              >
                Langkah sebelumnya
              </Button>
              <Button
                variant="primary"
                size="md"
                disabled={step >= STEPPER_STEPS.length}
                onClick={() =>
                  setStep((s) => Math.min(STEPPER_STEPS.length, s + 1))
                }
              >
                Langkah berikutnya
              </Button>
            </div>
          </div>
        </Card>
      </section>

      <section aria-labelledby="heading-dropzone" className="space-y-6">
        <div>
          <h2
            id="heading-dropzone"
            className="tracking-heading text-ink text-2xl font-medium"
          >
            Dropzone
          </h2>
          <p className="measure text-ink-2 mt-1 text-sm">
            Validasi tipe JPG, PNG, atau PDF maksimal 10 MB serta daftar progres
            berkas.
          </p>
        </div>

        <Card
          title="Unggahan rekap mingguan"
          as="h3"
          action={
            <Button
              variant="secondary"
              size="md"
              onClick={simulateProgress}
              data-test="simulate-progress"
            >
              Simulasikan progres
            </Button>
          }
        >
          <Dropzone
            files={files}
            onFilesAdded={handleFilesAdded}
            onRemove={handleRemoveFile}
          />
        </Card>
      </section>

      <section aria-labelledby="heading-dialog-toast" className="space-y-6">
        <div>
          <h2
            id="heading-dialog-toast"
            className="tracking-heading text-ink text-2xl font-medium"
          >
            Modal, Drawer, dan Toast
          </h2>
          <p className="measure text-ink-2 mt-1 text-sm">
            Dialog native dengan kunci fokus dan pengembalian fokus ke tombol
            pemicu.
          </p>
        </div>

        <Card>
          <div className="flex flex-wrap items-center gap-3">
            <Button
              variant="primary"
              onClick={() => setModalOpen(true)}
              data-test="open-modal"
            >
              Buka Modal
            </Button>
            <Button
              variant="secondary"
              onClick={() => setDrawerOpen(true)}
              data-test="open-drawer"
            >
              Buka Drawer
            </Button>
            <Button
              variant="secondary"
              data-test="toast-neutral"
              onClick={() =>
                showToast({
                  variant: "neutral",
                  title: "Draf biaya tersimpan otomatis",
                  description: "Catatan bulan November 2026 disimpan lokal.",
                })
              }
            >
              Toast netral
            </Button>
            <Button
              variant="secondary"
              data-test="toast-success"
              onClick={() =>
                showToast({
                  variant: "success",
                  title: "Laporan siap dibagikan",
                  description:
                    "Tautan aktif untuk Bank Contoh hingga 12 Des 2026.",
                })
              }
            >
              Toast sukses
            </Button>
            <Button
              variant="danger"
              data-test="toast-error"
              onClick={() =>
                showToast({
                  variant: "error",
                  title: "Angka pada gambar sulit dibaca",
                  description:
                    "Coba foto ulang dengan pencahayaan lebih terang.",
                })
              }
            >
              Toast error
            </Button>
          </div>
        </Card>

        <Modal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          title="Bagikan tautan laporan"
          description="Bank Contoh dapat melihat laporan Jun-Nov 2026 sampai masa berlaku berakhir."
          footer={
            <>
              <Button variant="secondary" onClick={() => setModalOpen(false)}>
                Batal
              </Button>
              <Button
                variant="primary"
                onClick={() => {
                  setModalOpen(false);
                  showToast({
                    variant: "success",
                    title: "Tautan persetujuan dibuat",
                  });
                }}
              >
                Bagikan tautan
              </Button>
            </>
          }
        >
          <div className="space-y-4">
            <Field label="Nama lembaga penerima">
              <Input defaultValue="Bank Contoh" />
            </Field>
          </div>
        </Modal>

        <Drawer
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          title="Rincian sumber pendapatan"
          description="Periksa tiga platform yang masuk dalam laporan."
          footer={
            <>
              <Button variant="secondary" onClick={() => setDrawerOpen(false)}>
                Tutup
              </Button>
              <Button variant="primary" onClick={() => setDrawerOpen(false)}>
                Tandai terverifikasi
              </Button>
            </>
          }
        >
          <div className="text-ink-2 space-y-4 text-sm">
            <Field label="Catatan petugas" required={false}>
              <Input placeholder="Tambahkan catatan verifikasi" />
            </Field>
            <p>
              Data dihimpun dari unggahan pekerja pada periode Jun-Nov 2026
              dengan rata-rata bersih {formatRupiah(rataBersih)}.
            </p>
          </div>
        </Drawer>
      </section>

      <section aria-labelledby="heading-datatable" className="space-y-6">
        <div>
          <h2
            id="heading-datatable"
            className="tracking-heading text-ink text-2xl font-medium"
          >
            DataTable
          </h2>
          <p className="measure text-ink-2 mt-1 text-sm">
            Tabel pemohon dengan pengurutan kolom angka dan tanggal serta
            paginasi lima baris per halaman.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button
            variant="secondary"
            size="md"
            data-test="empty-table-data"
            onClick={() => setPemohonRows([])}
          >
            Kosongkan data
          </Button>
          <Button
            variant="secondary"
            size="md"
            data-test="restore-table-data"
            onClick={() => setPemohonRows(DAFTAR_PEMOHON)}
          >
            Pulihkan data
          </Button>
        </div>

        <div className="space-y-8" data-test="datatable-pemohon">
          <DataTable
            data={pemohonRows}
            columns={PEMOHON_COLUMNS}
            getRowKey={(row) => row.id}
            caption="Daftar pemohon portal pembiayaan"
            pageSize={5}
            emptyState={{
              title: "Daftar pemohon dikosongkan",
              description:
                "Klik Pulihkan data untuk menampilkan kembali seluruh pemohon.",
              action: (
                <Button
                  variant="secondary"
                  size="md"
                  onClick={() => setPemohonRows(DAFTAR_PEMOHON)}
                >
                  Pulihkan data
                </Button>
              ),
            }}
          />

          <div data-test="datatable-kosong">
            <DataTable
              data={[]}
              columns={PEMOHON_COLUMNS}
              getRowKey={(row) => row.id}
              caption="Daftar pemohon kosong"
              emptyState={{
                title: "Belum ada pemohon sesuai filter",
                description:
                  "Ubah rentang pendapatan atau reset pencarian untuk melihat daftar pemohon.",
                action: (
                  <Button variant="secondary" size="md">
                    Reset filter
                  </Button>
                ),
              }}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
