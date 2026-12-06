"use client";

import { useMemo, useState } from "react";
import { useToast } from "@/components/ui";
import type { PihakAkses } from "@/data/types";
import {
  NAMA_FILE_EKSPOR_PRIBADI,
  susunPayloadEksporData,
  urutkanRiwayatTerbaru,
} from "@/lib/export-data";
import type { PrivacyClientProps } from "./types";

export function usePrivacyState(props: PrivacyClientProps) {
  const {
    pekerja,
    pendapatan,
    biaya,
    konsistensi,
    daftarAksesAwal,
    riwayatAksesAwal,
  } = props;

  const { showToast } = useToast();

  const initialHistory = useMemo(
    () => urutkanRiwayatTerbaru(riwayatAksesAwal),
    [riwayatAksesAwal]
  );

  const [daftarAkses, setDaftarAkses] = useState<PihakAkses[]>(() => [
    ...daftarAksesAwal,
  ]);
  const [riwayatAkses, setRiwayatAkses] = useState(() => initialHistory);
  const [isDataDeleted, setIsDataDeleted] = useState(false);
  const [revokeTarget, setRevokeTarget] = useState<PihakAkses | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [liveAnnouncement, setLiveAnnouncement] = useState("");

  function openRevokeDialog(target: PihakAkses) {
    if (target.status === "Dicabut") {
      return;
    }
    setRevokeTarget(target);
  }

  function closeRevokeDialog() {
    setRevokeTarget(null);
  }

  function confirmRevokeAccess() {
    if (!revokeTarget) {
      return;
    }
    const target = revokeTarget;
    setDaftarAkses((prev) =>
      prev.map((item) =>
        item.id === target.id ? { ...item, status: "Dicabut" } : item
      )
    );
    setRevokeTarget(null);
    setLiveAnnouncement(`Akses untuk ${target.lembaga} telah dicabut.`);
    showToast({
      variant: "neutral",
      title: `Akses ${target.lembaga} dicabut`,
      description:
        "Lembaga ini tidak lagi memiliki izin melihat laporan Anda pada sesi ini.",
    });
  }

  function handleExportData() {
    if (isDataDeleted) {
      return;
    }
    const payload = susunPayloadEksporData({
      pekerja,
      pendapatan,
      biaya,
      konsistensi,
      daftarAkses,
      riwayatAkses,
    });
    const jsonText = JSON.stringify(payload, null, 2);
    const blob = new Blob([jsonText], {
      type: "application/json;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = NAMA_FILE_EKSPOR_PRIBADI;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);

    setLiveAnnouncement(
      `Semua data berhasil diekspor ke berkas ${NAMA_FILE_EKSPOR_PRIBADI}.`
    );
    showToast({
      variant: "success",
      title: "Data berhasil diekspor",
      description: `Berkas ${NAMA_FILE_EKSPOR_PRIBADI} telah disiapkan untuk diunduh.`,
    });
  }

  function confirmDeleteAllData() {
    setDaftarAkses([]);
    setRiwayatAkses([]);
    setIsDataDeleted(true);
    setIsDeleteModalOpen(false);
    setLiveAnnouncement("Semua data ilustrasi telah dihapus dari sesi ini.");
    showToast({
      variant: "neutral",
      title: "Semua data ilustrasi dihapus",
      description:
        "Tabel akses dan riwayat telah dikosongkan untuk simulasi ini.",
    });
  }

  function handleRestoreDemoData() {
    setDaftarAkses([...daftarAksesAwal]);
    setRiwayatAkses(initialHistory);
    setIsDataDeleted(false);
    setLiveAnnouncement("Data ilustrasi privasi telah dipulihkan.");
    showToast({
      variant: "success",
      title: "Data ilustrasi dipulihkan",
      description:
        "Daftar pihak akses dan riwayat kembali ke keadaan awal pratinjau.",
    });
  }

  return {
    daftarAkses,
    riwayatAkses,
    isDataDeleted,
    revokeTarget,
    isDeleteModalOpen,
    liveAnnouncement,
    openRevokeDialog,
    closeRevokeDialog,
    confirmRevokeAccess,
    handleExportData,
    openDeleteModal: () => setIsDeleteModalOpen(true),
    closeDeleteModal: () => setIsDeleteModalOpen(false),
    confirmDeleteAllData,
    handleRestoreDemoData,
  };
}
