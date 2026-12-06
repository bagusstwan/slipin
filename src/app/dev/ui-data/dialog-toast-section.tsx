"use client";

import { useState } from "react";
import {
  Button,
  Card,
  Drawer,
  Field,
  Input,
  Modal,
  useToast,
} from "@/components/ui";
import { formatRupiah } from "@/lib/format";
import { computeSummaryStats } from "./gallery-data";

export function DialogAndToastSection() {
  const { showToast } = useToast();
  const [modalOpen, setModalOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { rataBersih } = computeSummaryStats();

  return (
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
                  "Tautan aktif untuk Lembaga Pembiayaan A hingga 12 Des 2026.",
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
                description: "Coba foto ulang dengan pencahayaan lebih terang.",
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
        description="Lembaga Pembiayaan A dapat melihat laporan Jun-Nov 2026 sampai masa berlaku berakhir."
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
            <Input defaultValue="Lembaga Pembiayaan A" />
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
            Data dihimpun dari unggahan pekerja pada periode Jun-Nov 2026 dengan
            rata-rata bersih {formatRupiah(rataBersih)}.
          </p>
        </div>
      </Drawer>
    </section>
  );
}
