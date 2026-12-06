"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { ReportZoomLevel } from "@/components/report";
import { useToast } from "@/components/ui";
import {
  OPSI_MASA_BERLAKU_TAUTAN,
  URL_TAUTAN_DEMO_BASE,
  type IdMasaBerlakuTautan,
} from "@/data/laporan";
import type { PihakAkses } from "@/data/types";
import { tambahHari } from "@/lib/calendar";
import { formatTanggal } from "@/lib/format";
import type { PilihanPeriode } from "@/lib/period";
import { susunLaporanPendapatan } from "@/lib/report";
import type {
  ReportsClientProps,
  DemoReportMode,
  TautanAktifState,
} from "./types";

const PDF_PREPARE_MS = 1200;

export function useReportsFlow(props: ReportsClientProps) {
  const {
    pendapatan,
    biaya,
    pekerja,
    konsistensi,
    daftarPlatform,
    sumberTerpakai,
    skenarioSimulasi,
    daftarPihakAkses,
    tanggalHariIni,
  } = props;

  const { showToast } = useToast();
  const [periode, setPeriode] = useState<PilihanPeriode>(6);
  const [sertakanPlatform, setSertakanPlatform] = useState(true);
  const [sertakanBiaya, setSertakanBiaya] = useState(true);
  const [sertakanSimulasi, setSertakanSimulasi] = useState(false);
  const [demoMode, setDemoMode] = useState<DemoReportMode>("normal");
  const [zoom, setZoom] = useState<ReportZoomLevel>("100");
  const [isPreparingPdf, setIsPreparingPdf] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [tautanAktif, setTautanAktif] = useState<TautanAktifState | null>(null);
  const [liveAnnouncement, setLiveAnnouncement] = useState("");

  const pdfTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const linkCounterRef = useRef(0);

  useEffect(() => {
    return () => {
      if (pdfTimerRef.current) {
        clearTimeout(pdfTimerRef.current);
      }
    };
  }, []);

  const pendapatanAktif = useMemo(
    () => (demoMode === "insufficient" ? pendapatan.slice(-2) : pendapatan),
    [demoMode, pendapatan]
  );

  const penerimaOptions: readonly PihakAkses[] = daftarPihakAkses;

  const laporan = useMemo(
    () =>
      susunLaporanPendapatan({
        pendapatan: pendapatanAktif,
        biaya,
        pekerja,
        konsistensi,
        daftarPlatform,
        sumberTerpakai,
        skenarioSimulasi,
        tanggalTerbit: tanggalHariIni,
        opsi: {
          periode,
          sertakanPlatform,
          sertakanBiaya,
          sertakanSimulasi,
          lembagaPenerima:
            tautanAktif?.status === "Aktif" ? tautanAktif.lembaga : undefined,
        },
      }),
    [
      biaya,
      daftarPlatform,
      konsistensi,
      pekerja,
      pendapatanAktif,
      periode,
      sertakanBiaya,
      sertakanPlatform,
      sertakanSimulasi,
      skenarioSimulasi,
      sumberTerpakai,
      tanggalHariIni,
      tautanAktif,
    ]
  );

  function handleDownloadPdf() {
    if (!laporan.cukupData || isPreparingPdf) {
      return;
    }
    setIsPreparingPdf(true);
    setLiveAnnouncement("Menyiapkan PDF pratinjau laporan pendapatan.");
    if (pdfTimerRef.current) {
      clearTimeout(pdfTimerRef.current);
    }
    pdfTimerRef.current = setTimeout(() => {
      pdfTimerRef.current = null;
      setIsPreparingPdf(false);
      setLiveAnnouncement("PDF pratinjau disiapkan (simulasi lokal).");
      showToast({
        variant: "success",
        title: "PDF pratinjau disiapkan (simulasi lokal)",
        description:
          "Gunakan tombol Cetak bila ingin menyimpan dokumen A4 melalui dialog peramban.",
      });
    }, PDF_PREPARE_MS);
  }

  function handlePrintReport() {
    if (!laporan.cukupData) {
      return;
    }
    window.print();
  }

  function handleCreateShareLink(params: {
    lembaga: string;
    masaBerlakuId: IdMasaBerlakuTautan;
  }): TautanAktifState {
    const opsiMasa =
      OPSI_MASA_BERLAKU_TAUTAN.find(
        (item) => item.id === params.masaBerlakuId
      ) ?? OPSI_MASA_BERLAKU_TAUTAN[1];
    const tanggalBerakhirIso = tambahHari(tanggalHariIni, opsiMasa.tambahHari);
    linkCounterRef.current += 1;
    const baru: TautanAktifState = {
      id: `link-${linkCounterRef.current}`,
      lembaga: params.lembaga,
      masaBerlakuId: opsiMasa.id,
      masaBerlakuLabel: opsiMasa.label,
      tanggalBerakhirIso,
      url: URL_TAUTAN_DEMO_BASE,
      status: "Aktif",
    };
    setTautanAktif(baru);
    setLiveAnnouncement(
      `Tautan laporan dibuat untuk ${baru.lembaga}, berlaku sampai ${formatTanggal(baru.tanggalBerakhirIso)}.`
    );
    return baru;
  }

  function handleRevokeActiveLink() {
    if (!tautanAktif || tautanAktif.status === "Dicabut") {
      return;
    }
    const updated: TautanAktifState = { ...tautanAktif, status: "Dicabut" };
    setTautanAktif(updated);
    setLiveAnnouncement(`Akses laporan untuk ${updated.lembaga} dicabut.`);
    showToast({
      variant: "neutral",
      title: `Akses ${updated.lembaga} dicabut`,
      description:
        "Tautan tidak lagi dapat digunakan untuk membuka laporan ini pada sesi ini.",
    });
  }

  function handleSimulateExpiry() {
    if (!tautanAktif || tautanAktif.status !== "Aktif") {
      return;
    }
    const updated: TautanAktifState = { ...tautanAktif, status: "Kedaluwarsa" };
    setTautanAktif(updated);
    setLiveAnnouncement(
      `Status tautan ${updated.lembaga} disimulasikan menjadi Kedaluwarsa.`
    );
    showToast({
      variant: "neutral",
      title: "Status tautan berubah menjadi Kedaluwarsa",
      description: "Simulasi tampilan saat masa berlaku tautan sudah lewat.",
    });
  }

  return {
    periode,
    sertakanPlatform,
    sertakanBiaya,
    sertakanSimulasi,
    demoMode,
    zoom,
    isPreparingPdf,
    isShareModalOpen,
    tautanAktif,
    liveAnnouncement,
    penerimaOptions,
    laporan,
    tanggalHariIni,
    setPeriode,
    setSertakanPlatform,
    setSertakanBiaya,
    setSertakanSimulasi,
    setDemoMode,
    setZoom,
    setIsShareModalOpen,
    handleDownloadPdf,
    handlePrintReport,
    handleCreateShareLink,
    handleRevokeActiveLink,
    handleSimulateExpiry,
  };
}
