"use client";

import { useMemo, useState } from "react";
import { useToast } from "@/components/ui";
import {
  bangkitkanNamaFileCsvLender,
  buatCsvPemohon,
  buildPemohonRingkasan,
  filterPemohon,
  hitungKpiPortal,
  type FilterRentangBersih,
  type FilterStatusPemohon,
  type FilterTanggalAkses,
} from "@/lib/lender";
import type { LenderDemoMode, LenderListClientProps } from "./types";

export function useLenderList({
  daftarPemohon,
  tanggalHariIni,
}: Omit<LenderListClientProps, "lembagaNama">) {
  const { showToast } = useToast();
  const [kueri, setKueri] = useState("");
  const [status, setStatus] = useState<FilterStatusPemohon>("Semua");
  const [rentangBersih, setRentangBersih] =
    useState<FilterRentangBersih>("semua");
  const [tanggalAkses, setTanggalAkses] = useState<FilterTanggalAkses>("semua");
  const [demoMode, setDemoMode] = useState<LenderDemoMode>("normal");
  const [liveAnnouncement, setLiveAnnouncement] = useState("");

  const semuaBaris = useMemo(
    () => buildPemohonRingkasan(daftarPemohon, tanggalHariIni),
    [daftarPemohon, tanggalHariIni]
  );

  const barisDasar = useMemo(
    () => (demoMode === "empty" ? [] : semuaBaris),
    [demoMode, semuaBaris]
  );

  const barisTampil = useMemo(
    () =>
      filterPemohon(barisDasar, {
        kueri,
        status,
        rentangBersih,
        tanggalAkses,
        tanggalHariIni,
      }),
    [barisDasar, kueri, rentangBersih, status, tanggalAkses, tanggalHariIni]
  );

  const kpi = useMemo(() => hitungKpiPortal(barisDasar), [barisDasar]);

  const hasActiveFilters =
    kueri.trim().length > 0 ||
    status !== "Semua" ||
    rentangBersih !== "semua" ||
    tanggalAkses !== "semua";

  function resetFilters() {
    setKueri("");
    setStatus("Semua");
    setRentangBersih("semua");
    setTanggalAkses("semua");
    if (demoMode === "empty") {
      setDemoMode("normal");
    }
    setLiveAnnouncement("Filter pencarian dan status dikembalikan ke awal.");
  }

  function handleExportCsv() {
    if (demoMode === "loading" || barisTampil.length === 0) {
      return;
    }
    const csvContent = buatCsvPemohon(barisTampil);
    const namaBerkas = bangkitkanNamaFileCsvLender(tanggalHariIni);
    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = namaBerkas;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);

    setLiveAnnouncement(
      `Ekspor CSV disiapkan untuk ${barisTampil.length} pemohon (${namaBerkas}).`
    );
    showToast({
      variant: "success",
      title: `Ekspor CSV disiapkan (${barisTampil.length} pemohon)`,
      description: `Berkas ${namaBerkas} diunduh untuk pratinjau prototype.`,
    });
  }

  return {
    kueri,
    status,
    rentangBersih,
    tanggalAkses,
    demoMode,
    liveAnnouncement,
    totalSemua: barisDasar.length,
    barisTampil,
    kpi,
    hasActiveFilters,
    setKueri,
    setStatus,
    setRentangBersih,
    setTanggalAkses,
    setDemoMode,
    resetFilters,
    handleExportCsv,
  };
}
