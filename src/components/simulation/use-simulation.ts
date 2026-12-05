"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useToast } from "@/components/ui";
import type { JenisPembiayaan, SkenarioSimulasi } from "@/data/types";
import { formatPersen, formatRupiah } from "@/lib/format";
import {
  hitungRingkasanSimulasi,
  validasiBungaTahunan,
  validasiPokokPinjaman,
  validasiTenorBulan,
} from "@/lib/simulation-view";
import type { SimulationErrors } from "./types";

const LIVE_DEBOUNCE_MS = 450;

export function useSimulation(params: {
  bersihRataRata: number;
  defaultSkenario: SkenarioSimulasi;
}) {
  const { bersihRataRata, defaultSkenario } = params;
  const { showToast } = useToast();

  const [jenisPembiayaan, setJenisPembiayaan] = useState<JenisPembiayaan>(
    defaultSkenario.jenisPembiayaan
  );
  const [pokokRaw, setPokokRaw] = useState(String(defaultSkenario.pokok));
  const [tenorRaw, setTenorRaw] = useState(String(defaultSkenario.tenorBulan));
  const [bungaRaw, setBungaRaw] = useState(
    String(Number((defaultSkenario.bungaTahunan * 100).toFixed(2)))
  );
  const [includeInReport, setIncludeInReport] = useState(false);
  const [liveAnnouncement, setLiveAnnouncement] = useState("");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const pokokCheck = useMemo(() => validasiPokokPinjaman(pokokRaw), [pokokRaw]);
  const tenorCheck = useMemo(() => validasiTenorBulan(tenorRaw), [tenorRaw]);
  const bungaCheck = useMemo(() => validasiBungaTahunan(bungaRaw), [bungaRaw]);

  const errors: SimulationErrors = useMemo(
    () => ({
      pokok: pokokCheck.valid ? undefined : (pokokCheck.error ?? undefined),
      tenor: tenorCheck.valid ? undefined : (tenorCheck.error ?? undefined),
      bunga: bungaCheck.valid ? undefined : (bungaCheck.error ?? undefined),
    }),
    [bungaCheck, pokokCheck, tenorCheck]
  );

  const isValid =
    pokokCheck.valid &&
    tenorCheck.valid &&
    bungaCheck.valid &&
    pokokCheck.value !== null &&
    tenorCheck.value !== null &&
    bungaCheck.value !== null;

  const summary = useMemo(() => {
    if (!isValid) {
      return null;
    }
    return hitungRingkasanSimulasi({
      pokok: pokokCheck.value as number,
      bungaTahunan: bungaCheck.value as number,
      tenorBulan: tenorCheck.value as number,
      bersihRataRata,
    });
  }, [
    bersihRataRata,
    bungaCheck.value,
    isValid,
    pokokCheck.value,
    tenorCheck.value,
  ]);

  function schedulePoliteAnnouncement(
    nextPokok: string,
    nextTenor: string,
    nextBunga: string
  ) {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    timerRef.current = setTimeout(() => {
      timerRef.current = null;
      const p = validasiPokokPinjaman(nextPokok);
      const t = validasiTenorBulan(nextTenor);
      const b = validasiBungaTahunan(nextBunga);
      if (
        p.valid &&
        t.valid &&
        b.valid &&
        p.value !== null &&
        t.value !== null &&
        b.value !== null
      ) {
        const res = hitungRingkasanSimulasi({
          pokok: p.value,
          bungaTahunan: b.value,
          tenorBulan: t.value,
          bersihRataRata,
        });
        setLiveAnnouncement(
          `Cicilan per bulan ${formatRupiah(res.cicilanBulanan)}, rasio ${formatPersen(res.rasio, 1)}, zona ${res.labelZona}.`
        );
      }
    }, LIVE_DEBOUNCE_MS);
  }

  function updatePokok(val: string) {
    setPokokRaw(val);
    schedulePoliteAnnouncement(val, tenorRaw, bungaRaw);
  }

  function updateTenor(val: string) {
    setTenorRaw(val);
    schedulePoliteAnnouncement(pokokRaw, val, bungaRaw);
  }

  function updateBunga(val: string) {
    setBungaRaw(val);
    schedulePoliteAnnouncement(pokokRaw, tenorRaw, val);
  }

  function resetToDefault() {
    const p = String(defaultSkenario.pokok);
    const t = String(defaultSkenario.tenorBulan);
    const b = String(Number((defaultSkenario.bungaTahunan * 100).toFixed(2)));
    setJenisPembiayaan(defaultSkenario.jenisPembiayaan);
    setPokokRaw(p);
    setTenorRaw(t);
    setBungaRaw(b);
    schedulePoliteAnnouncement(p, t, b);
  }

  function handleSaveSimulation() {
    if (!summary) {
      showToast({
        variant: "error",
        title: "Simulasi belum dapat disimpan",
        description: "Perbaiki kolom input yang belum valid terlebih dahulu.",
      });
      return;
    }
    showToast({
      variant: "success",
      title: `Simulasi ${jenisPembiayaan} disimpan`,
      description: `Cicilan ${formatRupiah(summary.cicilanBulanan)}/bln (${formatPersen(summary.rasio, 1)}, zona ${summary.labelZona}).`,
    });
  }

  function handleToggleIncludeInReport(checked: boolean) {
    setIncludeInReport(checked);
    showToast({
      variant: "neutral",
      title: checked
        ? "Ringkasan simulasi akan disertakan"
        : "Ringkasan simulasi tidak disertakan",
      description: checked
        ? "Pilihan disimpan sementara untuk sesi pratinjau laporan."
        : "Simulasi disembunyikan dari ringkasan laporan sesi ini.",
    });
  }

  return {
    jenisPembiayaan,
    pokokRaw,
    tenorRaw,
    bungaRaw,
    includeInReport,
    errors,
    isValid,
    summary,
    liveAnnouncement,
    setJenisPembiayaan,
    updatePokok,
    updateTenor,
    updateBunga,
    resetToDefault,
    handleSaveSimulation,
    handleToggleIncludeInReport,
  };
}
