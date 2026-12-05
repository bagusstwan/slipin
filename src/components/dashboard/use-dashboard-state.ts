"use client";

import { useEffect, useRef, useState } from "react";
import type { PilihanPeriode } from "@/lib/period";
import type { DemoStateMode } from "./types";

const LOADING_DELAY_MS = 800;

export function useDashboardState() {
  const [periode, setPeriode] = useState<PilihanPeriode>(6);
  const [mode, setMode] = useState<DemoStateMode>("normal");
  const [isLoading, setIsLoading] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  function clearPendingTimer() {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }

  useEffect(() => {
    return () => {
      clearPendingTimer();
    };
  }, []);

  function startLoadingCycle(onFinish: () => void) {
    clearPendingTimer();
    setIsLoading(true);
    timerRef.current = setTimeout(() => {
      timerRef.current = null;
      setIsLoading(false);
      onFinish();
    }, LOADING_DELAY_MS);
  }

  function handleSelectPeriode(nextPeriode: PilihanPeriode) {
    if (nextPeriode === periode && !isLoading) {
      return;
    }
    setPeriode(nextPeriode);
    if (mode === "empty" || mode === "partial") {
      return;
    }
    startLoadingCycle(() => {
      setMode("normal");
    });
  }

  function handleSelectMode(nextMode: DemoStateMode) {
    if (nextMode === "loading") {
      setMode("loading");
      startLoadingCycle(() => {
        setMode("normal");
      });
      return;
    }

    clearPendingTimer();
    setIsLoading(false);
    setMode(nextMode);
  }

  return {
    periode,
    mode,
    isLoading,
    handleSelectPeriode,
    handleSelectMode,
  };
}
