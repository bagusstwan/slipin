"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useToast } from "@/components/ui";
import type { KunciKategoriBiaya } from "@/data/asumsiBiaya";
import type { BiayaBulan, PendapatanBulan } from "@/data/types";
import { validasiNominalBiaya } from "@/lib/expense";
import { formatBulan, formatRupiah } from "@/lib/format";
import {
  buatDrafAwalBulan,
  buatPetaDrafAwal,
  DRAFT_STORAGE_KEY,
  hitungRingkasanBulan,
  parseStoredDraft,
  validasiSemuaBaris,
} from "./draft-helpers";
import type { AllMonthsDraftMap, FieldErrorsMap } from "./types";

const MONTH_SWITCH_MS = 650;
const LIVE_ANNOUNCE_DELAY_MS = 450;

export function useExpensesFlow(params: {
  pendapatan: readonly PendapatanBulan[];
  biayaAwal: readonly BiayaBulan[];
}) {
  const { pendapatan, biayaAwal } = params;
  const { showToast } = useToast();

  const defaultMonth = biayaAwal[biayaAwal.length - 1]?.bulan ?? "2026-11";
  const [selectedMonth, setSelectedMonth] = useState(defaultMonth);
  const [draftsByMonth, setDraftsByMonth] = useState<AllMonthsDraftMap>(() =>
    buatPetaDrafAwal(biayaAwal)
  );
  const [errors, setErrors] = useState<FieldErrorsMap>({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [draftRestored, setDraftRestored] = useState(false);
  const [isSwitchingMonth, setIsSwitchingMonth] = useState(false);
  const [liveAnnouncement, setLiveAnnouncement] = useState("");

  const switchTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const liveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fieldInputRefs = useRef<
    Partial<Record<KunciKategoriBiaya, HTMLInputElement | null>>
  >({});

  // Baca localStorage hanya sesudah mount agar tidak terjadi hydration mismatch.
  useEffect(() => {
    let rafId = 0;
    try {
      const raw = window.localStorage.getItem(DRAFT_STORAGE_KEY);
      const restored = parseStoredDraft(raw, biayaAwal);
      if (restored) {
        rafId = requestAnimationFrame(() => {
          setDraftsByMonth(restored);
          setDraftRestored(true);
        });
      }
    } catch {
      // Abaikan jika penyimpanan lokal diblokir browser.
    }
    return () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
    };
  }, [biayaAwal]);

  useEffect(() => {
    return () => {
      if (switchTimerRef.current) {
        clearTimeout(switchTimerRef.current);
      }
      if (liveTimerRef.current) {
        clearTimeout(liveTimerRef.current);
      }
    };
  }, []);

  function persistDraft(nextMap: AllMonthsDraftMap) {
    try {
      window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(nextMap));
    } catch {
      // Abaikan kegagalan kuota penyimpanan di pratinjau.
    }
  }

  function clearStoredDraft() {
    try {
      window.localStorage.removeItem(DRAFT_STORAGE_KEY);
    } catch {
      // Abaikan.
    }
  }

  const currentDraft = useMemo(
    () =>
      draftsByMonth[selectedMonth] ??
      buatDrafAwalBulan(
        biayaAwal.find((b) => b.bulan === selectedMonth) ?? biayaAwal[0]
      ),
    [biayaAwal, draftsByMonth, selectedMonth]
  );

  const summary = useMemo(
    () =>
      hitungRingkasanBulan({
        bulan: selectedMonth,
        pendapatan,
        draft: currentDraft,
      }),
    [currentDraft, pendapatan, selectedMonth]
  );

  function schedulePoliteAnnouncement(
    bulan: string,
    totalBiaya: number,
    bersih: number
  ) {
    if (liveTimerRef.current) {
      clearTimeout(liveTimerRef.current);
    }
    liveTimerRef.current = setTimeout(() => {
      liveTimerRef.current = null;
      setLiveAnnouncement(
        `Ringkasan ${formatBulan(bulan)}: total biaya ${formatRupiah(totalBiaya)}, pendapatan bersih ${formatRupiah(bersih)}.`
      );
    }, LIVE_ANNOUNCE_DELAY_MS);
  }

  function handleSelectMonth(nextMonth: string) {
    if (nextMonth === selectedMonth) {
      return;
    }
    if (switchTimerRef.current) {
      clearTimeout(switchTimerRef.current);
    }
    setSelectedMonth(nextMonth);
    setErrors({});
    setSubmitAttempted(false);
    setIsSwitchingMonth(true);

    switchTimerRef.current = setTimeout(() => {
      switchTimerRef.current = null;
      setIsSwitchingMonth(false);
    }, MONTH_SWITCH_MS);
  }

  function updateFieldValue(key: KunciKategoriBiaya, nextRaw: string) {
    const nextMonthDraft = {
      ...currentDraft,
      nilai: { ...currentDraft.nilai, [key]: nextRaw },
    };
    const nextMap = { ...draftsByMonth, [selectedMonth]: nextMonthDraft };
    setDraftsByMonth(nextMap);
    persistDraft(nextMap);

    const check = validasiNominalBiaya(nextRaw);
    setErrors((prev) => ({
      ...prev,
      [key]: check.valid ? undefined : (check.error ?? "Nominal tidak valid."),
    }));

    const nextSummary = hitungRingkasanBulan({
      bulan: selectedMonth,
      pendapatan,
      draft: nextMonthDraft,
    });
    schedulePoliteAnnouncement(
      selectedMonth,
      nextSummary.totalBiaya,
      nextSummary.bersih
    );
  }

  function updateFieldNote(key: KunciKategoriBiaya, nextNote: string) {
    const nextMonthDraft = {
      ...currentDraft,
      catatan: { ...currentDraft.catatan, [key]: nextNote },
    };
    const nextMap = { ...draftsByMonth, [selectedMonth]: nextMonthDraft };
    setDraftsByMonth(nextMap);
    persistDraft(nextMap);
  }

  function applyFuelEstimate(estimatedRupiah: number) {
    updateFieldValue("bensin", String(estimatedRupiah));
    setLiveAnnouncement(
      `Perkiraan biaya bensin ${formatRupiah(estimatedRupiah)} diterapkan ke formulir.`
    );
    showToast({
      variant: "neutral",
      title: "Perkiraan bensin diterapkan",
      description: `Baris bensin/pengisian daya diisi ${formatRupiah(estimatedRupiah)}.`,
    });
  }

  function discardDraftAndResetAll() {
    clearStoredDraft();
    setDraftsByMonth(buatPetaDrafAwal(biayaAwal));
    setErrors({});
    setSubmitAttempted(false);
    setDraftRestored(false);
    setLiveAnnouncement(
      "Draf dibuang. Seluruh nilai dikembalikan ke data awal."
    );
  }

  function resetCurrentMonthToInitial() {
    const initialMonth = biayaAwal.find((b) => b.bulan === selectedMonth);
    if (!initialMonth) {
      return;
    }
    const nextMap = {
      ...draftsByMonth,
      [selectedMonth]: buatDrafAwalBulan(initialMonth),
    };
    setDraftsByMonth(nextMap);
    setErrors({});
    setSubmitAttempted(false);
    clearStoredDraft();
    setDraftRestored(false);
    setLiveAnnouncement(
      `Nilai biaya ${formatBulan(selectedMonth)} dikembalikan ke angka awal.`
    );
  }

  function handleSaveSubmit() {
    setSubmitAttempted(true);
    const check = validasiSemuaBaris(currentDraft);
    setErrors(check.errors);

    if (!check.isValid) {
      const firstInvalidKey = Object.keys(check.errors)[0] as
        KunciKategoriBiaya | undefined;
      if (firstInvalidKey) {
        requestAnimationFrame(() => {
          fieldInputRefs.current[firstInvalidKey]?.focus();
        });
      }
      return;
    }

    clearStoredDraft();
    setDraftRestored(false);
    setSubmitAttempted(false);
    showToast({
      variant: "success",
      title: `Biaya operasional ${formatBulan(selectedMonth)} disimpan`,
      description: `Total biaya ${formatRupiah(summary.totalBiaya)} dan bersih ${formatRupiah(summary.bersih)} dicatat pada sesi pratinjau ini.`,
    });
  }

  function registerInputRef(
    key: KunciKategoriBiaya,
    el: HTMLInputElement | null
  ) {
    fieldInputRefs.current[key] = el;
  }

  return {
    selectedMonth,
    currentDraft,
    errors,
    submitAttempted,
    draftRestored,
    isSwitchingMonth,
    liveAnnouncement,
    summary,
    registerInputRef,
    handleSelectMonth,
    updateFieldValue,
    updateFieldNote,
    applyFuelEstimate,
    discardDraftAndResetAll,
    resetCurrentMonthToInitial,
    handleSaveSubmit,
  };
}
