"use client";

import { Check, Info } from "lucide-react";
import { Button } from "@/components/ui";
import { cn } from "@/lib/cn";
import type { PilihanPeriode } from "@/lib/period";
import {
  DEMO_MODE_OPTIONS,
  PERIODE_OPTIONS,
  type DemoStateMode,
} from "./types";

export interface DashboardHeaderProps {
  rentangLabel: string;
  periode: PilihanPeriode;
  mode: DemoStateMode;
  isLoading: boolean;
  bannerMessage: string | null;
  onSelectPeriode: (periode: PilihanPeriode) => void;
  onSelectMode: (mode: DemoStateMode) => void;
}

export function DashboardHeader({
  rentangLabel,
  periode,
  mode,
  isLoading,
  bannerMessage,
  onSelectPeriode,
  onSelectMode,
}: DashboardHeaderProps) {
  const isNormalLike = mode === "normal" || mode === "loading";
  const judulRingkasan =
    rentangLabel && isNormalLike
      ? `Ringkasan, ${rentangLabel}`
      : rentangLabel && mode === "partial"
        ? `Ringkasan, ${rentangLabel}`
        : "Ringkasan pendapatan";

  return (
    <div className="space-y-5">
      <fieldset className="border-border bg-surface-sunk rounded-md border px-3 py-2.5 sm:px-4">
        <legend className="text-ink-3 px-1 text-xs font-medium">
          Kontrol pratinjau · Tampilan simulasi
        </legend>
        <div
          role="radiogroup"
          aria-label="Pilih kondisi tampilan ringkasan pratinjau"
          className="flex flex-wrap gap-2"
        >
          {DEMO_MODE_OPTIONS.map((option) => {
            const active =
              mode === option.id || (isLoading && option.id === "loading");
            return (
              <label
                key={option.id}
                className={cn(
                  "duration-fast ease-standard has-[:focus-visible]:outline-primary inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-sm border px-3 py-1.5 text-xs font-medium transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 sm:min-h-10",
                  active
                    ? "border-primary bg-primary text-ink-inverse"
                    : "border-control-border bg-surface text-ink-2 hover:bg-primary-soft hover:text-ink"
                )}
              >
                <input
                  type="radio"
                  name="demo-dashboard-mode"
                  value={option.id}
                  checked={active}
                  onChange={() => onSelectMode(option.id)}
                  className="sr-only"
                />
                {active ? (
                  <Check aria-hidden="true" size={14} strokeWidth={1.5} />
                ) : null}
                <span>{option.label}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2
            data-test="dashboard-heading"
            className="tracking-heading text-ink font-serif text-2xl font-medium sm:text-3xl"
          >
            {judulRingkasan}
          </h2>
          <p className="text-ink-2 mt-1 text-sm">
            Gabungan pendapatan kotor dikurangi biaya operasional bulanan Anda.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <fieldset className="border-control-border bg-surface inline-flex rounded-md border p-1">
            <legend className="sr-only">Pilih periode laporan</legend>
            <div
              role="radiogroup"
              aria-label="Rentang periode ringkasan"
              className="flex flex-wrap gap-1"
            >
              {PERIODE_OPTIONS.map((opt) => {
                const selected = periode === opt.value;
                return (
                  <label
                    key={opt.value}
                    data-test={`period-${opt.value}`}
                    className={cn(
                      "duration-fast ease-standard has-[:focus-visible]:outline-primary inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-sm px-3 text-sm font-medium transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 sm:min-h-10",
                      selected
                        ? "bg-primary text-ink-inverse"
                        : "text-ink-2 hover:bg-primary-soft hover:text-ink"
                    )}
                  >
                    <input
                      type="radio"
                      name="dashboard-periode"
                      value={String(opt.value)}
                      checked={selected}
                      onChange={() => onSelectPeriode(opt.value)}
                      className="sr-only"
                    />
                    {selected ? (
                      <Check aria-hidden="true" size={14} strokeWidth={1.5} />
                    ) : null}
                    <span>{opt.label}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div className="flex flex-wrap gap-2">
            <Button variant="primary" size="md" href="/app/sources">
              Unggah rekap baru
            </Button>
            <Button variant="secondary" size="md" href="/app/reports">
              Buat laporan
            </Button>
          </div>
        </div>
      </div>

      {bannerMessage && !isLoading && mode !== "empty" ? (
        <div
          role="status"
          aria-live="polite"
          data-test="period-banner"
          className="border-info bg-info-soft text-ink flex items-start gap-2.5 rounded-md border px-4 py-3 text-sm"
        >
          <Info
            aria-hidden="true"
            size={18}
            strokeWidth={1.5}
            className="text-info mt-0.5 shrink-0"
          />
          <p>{bannerMessage}</p>
        </div>
      ) : null}
    </div>
  );
}
