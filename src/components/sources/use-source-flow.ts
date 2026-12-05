"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useToast, type DropzoneFile } from "@/components/ui";
import type { HasilBacaOCR, PlatformId } from "@/data/types";
import {
  BLURRY_FILE_ERROR_MESSAGE,
  isBlurryFileName,
} from "@/lib/source-validation";
import type { SourceStep } from "./types";

const OCR_SIMULATION_MS = 1500;

export function useSourceFlow(initialOcrRows: readonly HasilBacaOCR[]) {
  const { showToast } = useToast();
  const [step, setStep] = useState<SourceStep>(1);
  const [selectedPlatforms, setSelectedPlatforms] = useState<PlatformId[]>([]);
  const [filesByPlatform, setFilesByPlatform] = useState<
    Record<string, DropzoneFile[]>
  >({});
  const [ocrRows, setOcrRows] = useState<HasilBacaOCR[]>(() => [
    ...initialOcrRows,
  ]);
  const [stepAnnouncement, setStepAnnouncement] = useState("");
  const [shouldFocusHeading, setShouldFocusHeading] = useState(false);

  const filesRef = useRef<Record<string, DropzoneFile[]>>({});
  const fileCounterRef = useRef(0);
  const timersRef = useRef<Set<ReturnType<typeof setTimeout>>>(new Set());

  useEffect(() => {
    const activeTimers = timersRef.current;
    return () => {
      for (const timer of activeTimers) {
        clearTimeout(timer);
      }
      activeTimers.clear();
    };
  }, []);

  function navigateToStep(nextStep: SourceStep, label: string) {
    setStep(nextStep);
    setShouldFocusHeading(true);
    setStepAnnouncement(`Langkah ${nextStep} dari 3: ${label}.`);
  }

  function handleHeadingFocused() {
    setShouldFocusHeading(false);
  }

  function togglePlatform(id: PlatformId) {
    setSelectedPlatforms((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function commitFilesMap(next: Record<string, DropzoneFile[]>) {
    filesRef.current = next;
    setFilesByPlatform(next);
  }

  function addFilesForPlatform(platformId: PlatformId, incoming: File[]) {
    if (incoming.length === 0) {
      return;
    }

    const added: DropzoneFile[] = incoming.map((file) => {
      fileCounterRef.current += 1;
      return {
        id: `src-file-${fileCounterRef.current}`,
        name: file.name,
        size: file.size,
        progress: 45,
        status: "memproses",
      };
    });

    const addedIds = new Set(added.map((item) => item.id));
    const currentList = filesRef.current[platformId] ?? [];
    commitFilesMap({
      ...filesRef.current,
      [platformId]: [...currentList, ...added],
    });

    const timer = setTimeout(() => {
      timersRef.current.delete(timer);
      const list = filesRef.current[platformId] ?? [];
      const resolvedList = list.map((item): DropzoneFile => {
        if (!addedIds.has(item.id)) {
          return item;
        }
        if (isBlurryFileName(item.name)) {
          return {
            ...item,
            progress: 100,
            status: "gagal",
            errorMessage: BLURRY_FILE_ERROR_MESSAGE,
          };
        }
        return {
          ...item,
          progress: 100,
          status: "selesai",
          errorMessage: undefined,
        };
      });

      const nextMap = {
        ...filesRef.current,
        [platformId]: resolvedList,
      };
      commitFilesMap(nextMap);

      const relevantFiles = selectedPlatforms.flatMap(
        (pid) => nextMap[pid] ?? []
      );
      const hasProcessing = relevantFiles.some(
        (item) => item.status === "memproses" || item.status === "menunggu"
      );
      const hasFailed = relevantFiles.some((item) => item.status === "gagal");
      const hasSuccess = relevantFiles.some(
        (item) => item.status === "selesai"
      );

      if (!hasProcessing && !hasFailed && hasSuccess) {
        navigateToStep(3, "Tinjau hasil baca");
      }
    }, OCR_SIMULATION_MS);

    timersRef.current.add(timer);
  }

  function removeFileForPlatform(platformId: PlatformId, fileId: string) {
    const current = filesRef.current[platformId] ?? [];
    commitFilesMap({
      ...filesRef.current,
      [platformId]: current.filter((item) => item.id !== fileId),
    });
  }

  function retryFailedReads() {
    const nextMap: Record<string, DropzoneFile[]> = {};
    for (const [key, list] of Object.entries(filesRef.current)) {
      nextMap[key] = list.filter((item) => item.status !== "gagal");
    }
    commitFilesMap(nextMap);
    setStepAnnouncement(
      "Berkas gagal dibaca dihapus. Unggah tangkapan layar yang lebih jelas atau lanjutkan dengan berkas yang sudah berhasil."
    );
  }

  function updateRowAmount(id: string, nextAmount: number) {
    setOcrRows((prev) =>
      prev.map((row) =>
        row.id === id
          ? {
              ...row,
              jumlah: nextAmount,
              kepercayaan:
                row.kepercayaan === "Perlu cek" ? "Tinggi" : row.kepercayaan,
            }
          : row
      )
    );
  }

  function updateRowDate(id: string, nextDate: string) {
    setOcrRows((prev) =>
      prev.map((row) => (row.id === id ? { ...row, tanggal: nextDate } : row))
    );
  }

  function handleSaveToSummary() {
    showToast({
      variant: "success",
      title: "Sumber data disimpan ke ringkasan",
      description:
        "Catatan pendapatan siap dilihat pada ringkasan prototype Anda.",
      action: { label: "Buka Ringkasan", href: "/app" },
      durationMs: 6000,
    });
  }

  const allSelectedFiles = useMemo(
    () => selectedPlatforms.flatMap((pid) => filesByPlatform[pid] ?? []),
    [filesByPlatform, selectedPlatforms]
  );

  const hasFailedReads = allSelectedFiles.some(
    (item) => item.status === "gagal"
  );
  const hasSuccessReads = allSelectedFiles.some(
    (item) => item.status === "selesai"
  );
  const isProcessingReads = allSelectedFiles.some(
    (item) => item.status === "memproses" || item.status === "menunggu"
  );

  const filteredOcrRows = useMemo(() => {
    const matched = ocrRows.filter((row) =>
      selectedPlatforms.includes(row.platform)
    );
    return matched.length > 0 ? matched : ocrRows;
  }, [ocrRows, selectedPlatforms]);

  const usesFallbackOcrRows = useMemo(
    () =>
      ocrRows.every((row) => !selectedPlatforms.includes(row.platform)) &&
      selectedPlatforms.length > 0,
    [ocrRows, selectedPlatforms]
  );

  return {
    step,
    selectedPlatforms,
    filesByPlatform,
    filteredOcrRows,
    usesFallbackOcrRows,
    hasFailedReads,
    hasSuccessReads,
    isProcessingReads,
    stepAnnouncement,
    shouldFocusHeading,
    handleHeadingFocused,
    navigateToStep,
    togglePlatform,
    addFilesForPlatform,
    removeFileForPlatform,
    retryFailedReads,
    updateRowAmount,
    updateRowDate,
    handleSaveToSummary,
  };
}
