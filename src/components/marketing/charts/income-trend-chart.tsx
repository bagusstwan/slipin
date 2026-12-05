"use client";

import { useId, useRef, useState } from "react";
import { useRevealOnce } from "@/components/charts/chart-frame";
import { BIAYA_BULANAN, PENDAPATAN_BULANAN } from "@/data";
import { formatBulanSingkat } from "@/lib/chart";
import { cn } from "@/lib/cn";
import { formatBulan, formatRupiah } from "@/lib/format";
import { hitungBersih, rataRata } from "@/lib/income";
import { monotoneAreaPath, monotoneCubicPath } from "./spline";

export interface IncomeTrendChartProps {
  compact?: boolean;
  height?: number;
  className?: string;
}

export function IncomeTrendChart({
  compact = false,
  height = 220,
  className,
}: IncomeTrendChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const gradId = useId();
  const titleId = useId();
  const descId = useId();
  const { revealed, reducedMotion } = useRevealOnce(containerRef, true);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const series = PENDAPATAN_BULANAN.map((p, i) => ({
    bulan: p.bulan,
    bersih: hitungBersih(p, BIAYA_BULANAN[i]),
  }));
  const rata = Math.round(rataRata(series.map((s) => s.bersih)));

  const vbW = compact ? 380 : 460;
  const vbH = compact ? 150 : 220;
  const padL = compact ? 18 : 22;
  const padR = compact ? 22 : 28;
  const padT = compact ? 28 : 34;
  const padB = compact ? 26 : 30;
  const plotW = vbW - padL - padR;
  const plotH = vbH - padT - padB;
  const baseY = padT + plotH;

  const minVal = 2_400_000;
  const maxVal = 4_100_000;
  const mapY = (val: number) =>
    padT + ((maxVal - val) / (maxVal - minVal)) * plotH;

  const points = series.map((item, idx) => ({
    ...item,
    x: padL + (idx / (series.length - 1)) * plotW,
    y: mapY(item.bersih),
  }));

  const linePath = monotoneCubicPath(points);
  const areaPath = monotoneAreaPath(points, baseY);
  const avgY = mapY(rata);
  const guideRatios = [0.15, 0.5, 0.85] as const;
  const lastIdx = points.length - 1;
  const lastPt = points[lastIdx];
  const focusedPt = activeIdx !== null ? points[activeIdx] : null;

  return (
    <div
      ref={containerRef}
      style={{ height }}
      className={cn("relative w-full select-none", className)}
    >
      <p className="sr-only">
        Grafik tren pendapatan bersih Jun-Nov 2026: rata-rata{" "}
        {formatRupiah(rata)}. Bulan terakhir {formatBulan(lastPt.bulan)}{" "}
        {formatRupiah(lastPt.bersih)}.
      </p>

      <svg
        role="img"
        aria-labelledby={`${titleId} ${descId}`}
        viewBox={`0 0 ${vbW} ${vbH}`}
        className="block h-full w-full overflow-visible"
      >
        <title id={titleId}>Tren pendapatan bersih bulanan</title>
        <desc id={descId}>
          {series
            .map((s) => `${formatBulan(s.bulan)}: ${formatRupiah(s.bersih)}`)
            .join(", ")}
          . Rata-rata: {formatRupiah(rata)}.
        </desc>

        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="0%"
              stopColor="var(--accent-light)"
              stopOpacity="0.65"
            />
            <stop offset="48%" stopColor="var(--accent)" stopOpacity="0.22" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Hanya 3 garis bantu horizontal sangat tipis (6% opasitas), tanpa kotak grid */}
        <g aria-hidden="true">
          {guideRatios.map((ratio) => {
            const gy = padT + plotH * ratio;
            return (
              <line
                key={ratio}
                x1={padL}
                x2={vbW - padR}
                y1={gy}
                y2={gy}
                stroke="var(--ink)"
                strokeOpacity="0.06"
                strokeWidth="1"
              />
            );
          })}

          {/* Garis rata-rata putus-putus abu navy dengan label Ink Navy */}
          <line
            x1={padL}
            x2={vbW - padR}
            y1={avgY}
            y2={avgY}
            stroke="var(--ink-3)"
            strokeOpacity="0.62"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
          {!compact ? (
            <text
              x={padL}
              y={avgY - 6}
              fontSize="11"
              fill="var(--ink)"
              className="font-mono"
            >
              rata-rata {formatRupiah(rata)}
            </text>
          ) : null}

          {/* Isi area gradien emas logam fade-in */}
          <path
            d={areaPath}
            fill={`url(#${gradId})`}
            style={{
              opacity: revealed ? 1 : 0,
              transition: reducedMotion
                ? "none"
                : "opacity 700ms var(--ease-standard) 140ms",
            }}
          />

          {/* Kurva halus monotone cubic emas tua tergambar dengan stroke-dashoffset */}
          <path
            d={linePath}
            fill="none"
            stroke="var(--accent-ink)"
            strokeWidth="2.25"
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray="100"
            strokeDashoffset={revealed ? 0 : 100}
            style={{
              transition: reducedMotion
                ? "none"
                : "stroke-dashoffset 850ms var(--ease-standard)",
            }}
          />

          {/* Sorotan bulan terakhir dengan pendar champagne dan titik emas tegas */}
          <circle
            cx={lastPt.x}
            cy={lastPt.y}
            r={compact ? 9 : 12}
            fill="var(--accent-light)"
            fillOpacity={0.85}
          />
          <circle
            cx={lastPt.x}
            cy={lastPt.y}
            r={compact ? 4 : 5}
            fill="var(--accent-dark)"
            stroke="var(--surface)"
            strokeWidth="2"
          />
          {activeIdx === null ? (
            <text
              x={lastPt.x}
              y={lastPt.y - 12}
              textAnchor="end"
              fontSize={compact ? "10" : "11"}
              fontWeight="600"
              fill="var(--ink)"
              className="font-mono tabular-nums"
            >
              {formatRupiah(lastPt.bersih)}
            </text>
          ) : null}

          {/* Label bulan kecil */}
          {points.map((pt) => (
            <text
              key={pt.bulan}
              x={pt.x}
              y={vbH - 6}
              textAnchor="middle"
              fontSize={compact ? "10" : "11"}
              fill="var(--ink-3)"
              className="font-mono"
            >
              {formatBulanSingkat(pt.bulan)}
            </text>
          ))}
        </g>

        {/* Titik interaktif hover/fokus keyboard untuk tooltip */}
        {points.map((pt, idx) => {
          const isFocused = activeIdx === idx;
          return (
            <g key={`hit-${pt.bulan}`}>
              {isFocused ? (
                <circle
                  aria-hidden="true"
                  cx={pt.x}
                  cy={pt.y}
                  r={6}
                  fill="var(--surface)"
                  stroke="var(--accent-ink)"
                  strokeWidth="2.5"
                />
              ) : null}
              <circle
                cx={pt.x}
                cy={pt.y}
                r={15}
                fill="transparent"
                tabIndex={0}
                role="button"
                aria-label={`${formatBulan(pt.bulan)}: bersih ${formatRupiah(pt.bersih)}`}
                onMouseEnter={() => setActiveIdx(idx)}
                onMouseLeave={() => setActiveIdx(null)}
                onFocus={() => setActiveIdx(idx)}
                onBlur={() => setActiveIdx(null)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") {
                    setActiveIdx(null);
                  }
                }}
                className="focus:outline-accent cursor-pointer focus:outline-2"
              />
            </g>
          );
        })}
      </svg>

      {focusedPt ? (
        <div
          role="status"
          style={{
            left: `${(focusedPt.x / vbW) * 100}%`,
            top: `${Math.max(4, ((focusedPt.y - 44) / vbH) * 100)}%`,
          }}
          className="border-border-strong bg-surface/85 text-ink shadow-e1 pointer-events-none absolute -translate-x-1/2 rounded-md border px-2.5 py-1.5 text-xs whitespace-nowrap backdrop-blur-md"
        >
          <span className="text-ink-2">{formatBulan(focusedPt.bulan)}: </span>
          <span className="text-accent-ink font-mono font-medium tabular-nums">
            {formatRupiah(focusedPt.bersih)}
          </span>
        </div>
      ) : null}
    </div>
  );
}
