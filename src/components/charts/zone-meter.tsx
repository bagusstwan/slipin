"use client";

import { AlertCircle, AlertTriangle, CheckCircle2 } from "lucide-react";
import { useRef, type ReactNode } from "react";
import { Badge, type BadgeTone } from "@/components/ui";
import type { ZonaCicilan } from "@/data/types";
import { cn } from "@/lib/cn";
import { formatPersen } from "@/lib/format";
import { zonaCicilan } from "@/lib/installment";
import { useElementWidth, useRevealOnce } from "./chart-frame";

export interface ZoneMeterProps {
  ratio: number;
  zone?: ZonaCicilan;
  ariaLabel?: string;
  className?: string;
}

interface ZoneMeta {
  label: "Aman" | "Waspada" | "Berisiko";
  tone: BadgeTone;
  summary: string;
  icon: ReactNode;
}

const ZONE_META: Record<ZonaCicilan, ZoneMeta> = {
  aman: {
    label: "Aman",
    tone: "success",
    summary: "Cicilan berada di dalam batas aman 30% pendapatan bersih.",
    icon: <CheckCircle2 aria-hidden="true" size={16} strokeWidth={1.5} />,
  },
  waspada: {
    label: "Waspada",
    tone: "warning",
    summary:
      "Cicilan berada di rentang 30% hingga 40%, ruang cadangan mulai sempit.",
    icon: <AlertTriangle aria-hidden="true" size={16} strokeWidth={1.5} />,
  },
  berisiko: {
    label: "Berisiko",
    tone: "danger",
    summary: "Cicilan melampaui 40% pendapatan bersih.",
    icon: <AlertCircle aria-hidden="true" size={16} strokeWidth={1.5} />,
  },
};

const MAX_DISPLAY_RATIO = 0.6;

export function ZoneMeter({
  ratio,
  zone: zoneOverride,
  ariaLabel = "Rasio cicilan terhadap pendapatan bersih",
  className,
}: ZoneMeterProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const width = useElementWidth(containerRef);
  const { revealed, reducedMotion } = useRevealOnce(containerRef, width > 0);

  const safeRatio = Number.isFinite(ratio) ? Math.max(0, ratio) : 0;
  const clampedRatio = Math.min(safeRatio, MAX_DISPLAY_RATIO);
  const targetPercent = (clampedRatio / MAX_DISPLAY_RATIO) * 100;
  const currentPercent = revealed ? targetPercent : 0;

  const zone = zoneOverride ?? zonaCicilan(safeRatio);
  const meta = ZONE_META[zone];

  const percentValue = Number((safeRatio * 100).toFixed(1));
  const formattedPercent = formatPersen(safeRatio, 1);
  const valueText = `${percentValue.toFixed(1).replace(".", ",")} persen, zona ${meta.label}`;

  const valueTranslateX =
    currentPercent <= 8 ? "0%" : currentPercent >= 92 ? "-100%" : "-50%";

  return (
    <div
      ref={containerRef}
      role="meter"
      aria-label={ariaLabel}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percentValue}
      aria-valuetext={valueText}
      className={cn("w-full", className)}
    >
      <div className="pt-8">
        <div className="relative">
          {/* Marker label + small downward triangle above track */}
          <div
            data-zone-value="true"
            className="pointer-events-none absolute -top-7 whitespace-nowrap"
            style={{
              left: `${currentPercent}%`,
              transform: `translateX(${valueTranslateX})`,
              transition: reducedMotion
                ? "none"
                : "left var(--duration-slow) var(--ease-standard)",
            }}
          >
            <span className="text-ink font-mono text-xs font-medium tabular-nums">
              {formattedPercent}
            </span>
          </div>

          <div
            data-zone-marker="true"
            aria-hidden="true"
            className="pointer-events-none absolute -top-2 z-10 flex -translate-x-1/2 flex-col items-center"
            style={{
              left: `${currentPercent}%`,
              transition: reducedMotion
                ? "none"
                : "left var(--duration-slow) var(--ease-standard)",
            }}
          >
            <svg width={10} height={6} viewBox="0 0 10 6" className="block">
              <polygon points="0,0 10,0 5,6" fill="var(--ink)" />
            </svg>
            <span className="bg-ink block h-3.5 w-0.5" />
          </div>

          {/* 12px flat horizontal bar with three zones */}
          <div
            data-zone-track="true"
            aria-hidden="true"
            className="border-control-border relative flex h-3 w-full overflow-hidden rounded-sm border"
          >
            <div className="bg-success-soft h-full w-1/2" />
            <div className="bg-ink-3 h-full w-px shrink-0" />
            <div className="bg-warning-soft h-full flex-1" />
            <div className="bg-ink-3 h-full w-px shrink-0" />
            <div className="bg-danger-soft h-full w-1/3" />
          </div>

          {/* Threshold marks below track */}
          <div aria-hidden="true" className="relative mt-2 h-4">
            <span
              data-zone-threshold="30"
              className="text-ink-3 absolute left-1/2 -translate-x-1/2 font-mono text-xs whitespace-nowrap tabular-nums"
            >
              30%
            </span>
            <span
              data-zone-threshold="40"
              className="text-ink-3 absolute -translate-x-1/2 font-mono text-xs whitespace-nowrap tabular-nums"
              style={{ left: "66.6667%" }}
            >
              40%
            </span>
          </div>

          {/* Zone names centered directly beneath each zone */}
          <div
            aria-hidden="true"
            className="text-ink-2 relative mt-1 h-4 text-xs font-medium"
          >
            <span
              data-zone-name="aman"
              className="absolute -translate-x-1/2 whitespace-nowrap"
              style={{ left: "25%" }}
            >
              Aman
            </span>
            <span
              data-zone-name="waspada"
              className="absolute -translate-x-1/2 whitespace-nowrap"
              style={{ left: "58.3333%" }}
            >
              Waspada
            </span>
            <span
              data-zone-name="berisiko"
              className="absolute -translate-x-1/2 whitespace-nowrap"
              style={{ left: "83.3333%" }}
            >
              Berisiko
            </span>
          </div>
        </div>
      </div>

      {/* Active zone result statement with icon + text */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <Badge tone={meta.tone} icon={meta.icon} data-zone-badge="true">
          {meta.label}
        </Badge>
        <span className="text-ink-2 text-sm">{meta.summary}</span>
      </div>
    </div>
  );
}
