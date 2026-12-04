"use client";

import { useId, useRef } from "react";
import {
  formatBulanSingkat,
  formatTickJuta,
  niceTicks,
  skalaLinear,
} from "@/lib/chart";
import { cn } from "@/lib/cn";
import { formatJuta } from "@/lib/format";
import { useElementWidth, useRevealOnce } from "./chart-frame";

export interface LineChartDatum {
  bulan: string;
  value: number;
}

export interface LineChartProps {
  data: readonly LineChartDatum[];
  averageValue?: number;
  height?: number;
  ariaLabel: string;
  className?: string;
}

interface TextBox {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

function estimateTextWidth(text: string, fontSize = 12, mono = false): number {
  return text.length * fontSize * (mono ? 0.62 : 0.48);
}

function makeTextBox(
  anchorX: number,
  baselineY: number,
  text: string,
  anchor: "start" | "middle" | "end",
  mono = false
): TextBox {
  const w = estimateTextWidth(text, 12, mono);
  const x1 =
    anchor === "start"
      ? anchorX
      : anchor === "end"
        ? anchorX - w
        : anchorX - w / 2;
  return {
    x1: x1 - 4,
    y1: baselineY - 16,
    x2: x1 + w + 4,
    y2: baselineY + 6,
  };
}

function boxesOverlap(a: TextBox, b: TextBox): boolean {
  return !(a.x2 <= b.x1 || a.x1 >= b.x2 || a.y2 <= b.y1 || a.y1 >= b.y2);
}

function formatAverageCurrency(value: number): string {
  const formatted = formatJuta(value);
  return Math.abs(value) >= 1_000_000
    ? `Rata-rata Rp ${formatted}`
    : `Rata-rata ${formatted}`;
}

export function LineChart({
  data,
  averageValue,
  height = 260,
  ariaLabel,
  className,
}: LineChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const clipId = useId();
  const width = useElementWidth(containerRef);
  const { revealed, reducedMotion } = useRevealOnce(containerRef, width > 0);

  if (width <= 0 || data.length === 0) {
    return (
      <div
        ref={containerRef}
        style={{ height }}
        className={cn("w-full", className)}
      />
    );
  }

  const maxVal = Math.max(
    0,
    ...data.map((d) => d.value),
    averageValue !== undefined ? averageValue : 0
  );
  const ticks = niceTicks(0, maxVal, 5);
  const domainMax = ticks[ticks.length - 1] || 1;

  const marginLeft = 50;
  const marginRight = 16;
  const plotWidth = Math.max(80, width - marginLeft - marginRight);
  const padX = Math.min(28, Math.max(18, Math.floor(plotWidth * 0.08)));
  const spanX = Math.max(1, plotWidth - padX * 2);
  const stepX = data.length > 1 ? spanX / (data.length - 1) : 0;
  const staggerValues = data.length > 1 && stepX < 62;

  const marginTop = staggerValues ? 46 : 30;
  const marginBottom = 28;
  const plotBottom = height - marginBottom;

  const scaleY = skalaLinear([0, domainMax], [plotBottom, marginTop]);

  const points = data.map((item, index) => {
    const x =
      data.length === 1
        ? marginLeft + plotWidth / 2
        : marginLeft + padX + index * stepX;
    const y = scaleY(item.value);
    return {
      bulan: item.bulan,
      value: item.value,
      x,
      y,
      label: formatJuta(item.value),
    };
  });

  // Identify lowest point (first occurrence if tied)
  let lowestIndex = 0;
  for (let i = 1; i < points.length; i++) {
    if (points[i].value < points[lowestIndex].value) {
      lowestIndex = i;
    }
  }

  // Value label positions above each point (staggered safely on narrow screens)
  const valueLabelPositions = points.map((pt, index) => {
    const w = estimateTextWidth(pt.label, 12, true);
    let anchor: "start" | "middle" | "end" = "middle";
    let anchorX = pt.x;
    if (pt.x - w / 2 < marginLeft) {
      anchor = "start";
      anchorX = marginLeft;
    } else if (pt.x + w / 2 > marginLeft + plotWidth) {
      anchor = "end";
      anchorX = marginLeft + plotWidth;
    }

    if (!staggerValues || index % 2 === 0) {
      return {
        anchor,
        anchorX,
        y: Math.max(14, pt.y - 10),
        needsLeader: false,
      };
    }

    const leftEvenY = points[index - 1].y - 10;
    const rightEvenY =
      index + 1 < points.length ? points[index + 1].y - 10 : leftEvenY;
    const oddY = Math.max(
      14,
      Math.min(pt.y - 10, leftEvenY - 17, rightEvenY - 17)
    );
    return {
      anchor,
      anchorX,
      y: oddY,
      needsLeader: pt.y - oddY > 14,
    };
  });

  // Lowest point marker "Terendah" below its dot (or above value label if too close to bottom)
  const lowestPt = points[lowestIndex];
  const lowestValuePos = valueLabelPositions[lowestIndex];
  const canPlaceBelow = lowestPt.y + 18 <= plotBottom - 6;
  const lowestTagY = canPlaceBelow
    ? lowestPt.y + 18
    : Math.max(14, lowestValuePos.y - 16);

  const lowestTagWidth = estimateTextWidth("Terendah", 12, false);
  let lowestTagAnchor: "start" | "middle" | "end" = "middle";
  let lowestTagX = lowestPt.x;
  if (lowestPt.x - lowestTagWidth / 2 < marginLeft) {
    lowestTagAnchor = "start";
    lowestTagX = marginLeft;
  } else if (lowestPt.x + lowestTagWidth / 2 > marginLeft + plotWidth) {
    lowestTagAnchor = "end";
    lowestTagX = marginLeft + plotWidth;
  }

  // Place average line label on right edge without colliding with point values or "Terendah"
  const occupiedBoxes: TextBox[] = valueLabelPositions.map((pos, idx) =>
    makeTextBox(pos.anchorX, pos.y, points[idx].label, pos.anchor, true)
  );
  occupiedBoxes.push(
    makeTextBox(lowestTagX, lowestTagY, "Terendah", lowestTagAnchor, false)
  );
  for (const pt of points) {
    occupiedBoxes.push({
      x1: pt.x - 6,
      y1: pt.y - 6,
      x2: pt.x + 6,
      y2: pt.y + 6,
    });
  }

  const avgY = averageValue !== undefined ? scaleY(averageValue) : undefined;
  const avgLabelText =
    averageValue !== undefined ? formatAverageCurrency(averageValue) : "";
  const avgLabelX = marginLeft + plotWidth;
  let avgLabelY = avgY !== undefined ? avgY - 6 : 0;

  if (avgY !== undefined) {
    const candidates = [
      avgY - 8,
      avgY + 16,
      avgY + 30,
      avgY + 46,
      avgY + 60,
      avgY + 74,
      avgY - 24,
      marginTop - 4,
    ].filter((cy) => cy >= 14 && cy <= plotBottom - 6);

    for (const candidateY of candidates) {
      const candidateBox = makeTextBox(
        avgLabelX,
        candidateY,
        avgLabelText,
        "end",
        false
      );
      if (!occupiedBoxes.some((box) => boxesOverlap(candidateBox, box))) {
        avgLabelY = candidateY;
        break;
      }
    }
  }

  const linePath = points
    .map((pt, idx) => `${idx === 0 ? "M" : "L"} ${pt.x} ${pt.y}`)
    .join(" ");

  return (
    <div
      ref={containerRef}
      style={{ height }}
      className={cn("w-full", className)}
    >
      <svg
        role="img"
        aria-label={ariaLabel}
        width={width}
        height={height}
        className="block overflow-visible font-sans"
      >
        <defs>
          <clipPath id={clipId}>
            <rect
              x={0}
              y={0}
              height={height}
              style={{
                width: revealed ? width : 0,
                transition: reducedMotion
                  ? "none"
                  : "width var(--duration-slow) var(--ease-standard)",
              }}
            />
          </clipPath>
        </defs>

        <g aria-hidden="true">
          {/* Y-axis gridlines and tick labels */}
          {ticks.map((tick) => {
            const y = scaleY(tick);
            return (
              <g key={tick}>
                <line
                  x1={marginLeft}
                  x2={marginLeft + plotWidth}
                  y1={y}
                  y2={y}
                  stroke="var(--border)"
                  strokeWidth={1}
                />
                <text
                  x={marginLeft - 8}
                  y={y + 4}
                  textAnchor="end"
                  fontSize={12}
                  fill="var(--ink-2)"
                  className="font-mono tabular-nums"
                >
                  {formatTickJuta(tick)}
                </text>
              </g>
            );
          })}

          {/* Revealed line, dots, and direct labels */}
          <g clipPath={`url(#${clipId})`}>
            {avgY !== undefined ? (
              <g>
                <line
                  x1={marginLeft}
                  x2={marginLeft + plotWidth}
                  y1={avgY}
                  y2={avgY}
                  stroke="var(--control-border)"
                  strokeWidth={1.5}
                  strokeDasharray="4 4"
                />
                <text
                  x={avgLabelX}
                  y={avgLabelY}
                  textAnchor="end"
                  fontSize={12}
                  fontWeight={500}
                  fill="var(--ink-2)"
                >
                  {avgLabelText}
                </text>
              </g>
            ) : null}

            <path
              d={linePath}
              fill="none"
              stroke="var(--chart-1)"
              strokeWidth={2}
            />

            {points.map((pt, idx) => {
              const valPos = valueLabelPositions[idx];
              return (
                <g key={pt.bulan}>
                  {valPos.needsLeader ? (
                    <line
                      x1={pt.x}
                      x2={pt.x}
                      y1={pt.y - 5}
                      y2={valPos.y + 3}
                      stroke="var(--control-border)"
                      strokeWidth={1}
                    />
                  ) : null}
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={4}
                    fill="var(--chart-1)"
                    stroke="var(--surface)"
                    strokeWidth={1.5}
                  />
                  <text
                    x={valPos.anchorX}
                    y={valPos.y}
                    textAnchor={valPos.anchor}
                    fontSize={12}
                    fontWeight={500}
                    fill="var(--ink)"
                    className="font-mono tabular-nums"
                  >
                    {pt.label}
                  </text>
                </g>
              );
            })}

            <text
              x={lowestTagX}
              y={lowestTagY}
              textAnchor={lowestTagAnchor}
              fontSize={12}
              fontWeight={500}
              fill="var(--ink-2)"
            >
              Terendah
            </text>
          </g>

          {/* X-axis month labels */}
          {points.map((pt) => (
            <text
              key={`x-${pt.bulan}`}
              x={pt.x}
              y={plotBottom + 18}
              textAnchor="middle"
              fontSize={12}
              fill="var(--ink-2)"
            >
              {formatBulanSingkat(pt.bulan.slice(0, 7))}
            </text>
          ))}
        </g>
      </svg>
    </div>
  );
}
