"use client";

import { useRef } from "react";
import {
  formatBulanSingkat,
  formatTickJuta,
  hindariTabrakanLabel,
  niceTicks,
  skalaLinear,
  tataLetakTumpuk,
} from "@/lib/chart";
import { cn } from "@/lib/cn";
import { formatJuta } from "@/lib/format";
import { useElementWidth, useRevealOnce } from "./chart-frame";

export interface StackedBarSeries {
  id: string;
  label: string;
  color: string;
}

export interface StackedBarDatum {
  bulan: string;
  values: Readonly<Record<string, number>>;
}

export interface StackedBarChartProps {
  data: readonly StackedBarDatum[];
  series: readonly StackedBarSeries[];
  lineOverlay?: readonly number[];
  height?: number;
  ariaLabel: string;
  className?: string;
}

function textColorForSeries(colorToken: string): string {
  if (
    colorToken.includes("--chart-2") ||
    colorToken.includes("--accent") ||
    colorToken.includes("--warning")
  ) {
    return "var(--ink)";
  }
  return "var(--surface)";
}

function roundedTopRectPath(
  x: number,
  y: number,
  width: number,
  height: number,
  radius = 2
): string {
  if (height <= 0 || width <= 0) {
    return "";
  }
  const r = Math.min(radius, width / 2, height);
  return [
    `M ${x} ${y + height}`,
    `L ${x} ${y + r}`,
    `Q ${x} ${y} ${x + r} ${y}`,
    `L ${x + width - r} ${y}`,
    `Q ${x + width} ${y} ${x + width} ${y + r}`,
    `L ${x + width} ${y + height}`,
    "Z",
  ].join(" ");
}

function estimateMonoTextWidth(text: string, fontSize = 12): number {
  return text.length * fontSize * 0.62;
}

export function StackedBarChart({
  data,
  series,
  lineOverlay,
  height = 260,
  ariaLabel,
  className,
}: StackedBarChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);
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

  const barTotals = data.map((item) =>
    series.reduce((sum, ser) => sum + Math.max(0, item.values[ser.id] ?? 0), 0)
  );
  const overlayMax = lineOverlay ? Math.max(0, ...lineOverlay) : 0;
  const maxVal = Math.max(0, ...barTotals, overlayMax);

  const ticks = niceTicks(0, maxVal, 5);
  const domainMax = ticks[ticks.length - 1] || 1;

  const hasLineOverlay = Boolean(
    lineOverlay && lineOverlay.length === data.length
  );
  const marginLeft = 50;
  const tentativelyCompactSlot = (width - marginLeft - 16) / data.length;
  const needTotalStagger = tentativelyCompactSlot < 60;
  const marginTop =
    tentativelyCompactSlot < 42 ? 66 : needTotalStagger ? 48 : 28;
  const marginBottom = 28;

  // Compute preliminary bar width to decide whether right margin is needed for outside labels
  const minRightMargin = hasLineOverlay ? 56 : 16;
  const prelimPlotW = Math.max(80, width - marginLeft - minRightMargin);
  const prelimSlotW = prelimPlotW / data.length;
  const prelimBarW = Math.min(48, Math.max(16, Math.floor(prelimSlotW * 0.62)));

  const plotBottom = height - marginBottom;
  const scaleY = skalaLinear([0, domainMax], [plotBottom, marginTop]);

  // First pass layout to inspect segment sizes
  const prelimBars = data.map((item) =>
    tataLetakTumpuk(
      series.map((s) => ({ id: s.id, value: item.values[s.id] ?? 0 })),
      plotBottom,
      scaleY
    )
  );

  // Determine which series fit inside their largest segment vs need right-side labels
  const inBarPlacement = new Map<
    string,
    { barIndex: number; segmentY: number; segmentHeight: number }
  >();
  const rightSideSeries: StackedBarSeries[] = [];

  for (const ser of series) {
    let bestBarIdx = -1;
    let bestVal = 0;
    for (let i = 0; i < data.length; i++) {
      const val = Math.max(0, data[i].values[ser.id] ?? 0);
      if (val >= bestVal && val > 0) {
        bestVal = val;
        bestBarIdx = i;
      }
    }

    if (bestBarIdx === -1) {
      continue;
    }

    const seg = prelimBars[bestBarIdx].find((s) => s.id === ser.id);
    const estWidth = ser.label.length * 7.2 + 8;
    if (seg && seg.height >= 20 && prelimBarW >= estWidth) {
      inBarPlacement.set(ser.id, {
        barIndex: bestBarIdx,
        segmentY: seg.y,
        segmentHeight: seg.height,
      });
    } else {
      rightSideSeries.push(ser);
    }
  }

  const marginRight = rightSideSeries.length > 0 || hasLineOverlay ? 56 : 16;
  const plotWidth = Math.max(80, width - marginLeft - marginRight);
  const slotWidth = plotWidth / data.length;
  const barWidth = Math.min(48, Math.max(16, Math.floor(slotWidth * 0.62)));
  const staggerTotals = slotWidth < 60;

  const bars = prelimBars.map((segments, index) => {
    const slotX = marginLeft + index * slotWidth;
    const barX = slotX + (slotWidth - barWidth) / 2;
    const topPositiveIndex = segments.reduce(
      (lastIdx, seg, sIdx) => (seg.height > 0 ? sIdx : lastIdx),
      -1
    );
    return {
      bulan: data[index].bulan,
      total: barTotals[index],
      barX,
      centerX: barX + barWidth / 2,
      segments,
      topPositiveIndex,
    };
  });

  // Compute bar total label coordinates; resolve collisions upward on narrow widths
  const barTops = bars.map((bar) => {
    const topSeg =
      bar.topPositiveIndex >= 0
        ? bar.segments[bar.topPositiveIndex]
        : undefined;
    return topSeg ? topSeg.y : plotBottom;
  });

  const placedTotalBoxes: Array<{
    x1: number;
    y1: number;
    x2: number;
    y2: number;
  }> = [];

  const totalLabelPositions = bars.map((bar, index) => {
    const barTopY = barTops[index];
    const text = formatJuta(bar.total);
    const labelW = estimateMonoTextWidth(text, 12);
    const isLastRightAnchor =
      staggerTotals && hasLineOverlay && index === bars.length - 1;
    const isFirstLeftClipped = bar.centerX - labelW / 2 < marginLeft;
    const anchor: "start" | "middle" | "end" = isLastRightAnchor
      ? "end"
      : isFirstLeftClipped
        ? "start"
        : "middle";
    const x = isLastRightAnchor
      ? bar.barX + barWidth
      : isFirstLeftClipped
        ? marginLeft
        : bar.centerX;
    const boxLeft =
      anchor === "start" ? x : anchor === "end" ? x - labelW : x - labelW / 2;
    const boxRight = boxLeft + labelW;

    let y = Math.max(14, barTopY - 8);
    if (staggerTotals) {
      while (
        y > 16 &&
        placedTotalBoxes.some(
          (b) =>
            boxLeft - 3 < b.x2 &&
            boxRight + 3 > b.x1 &&
            y - 14 < b.y2 &&
            y + 3 > b.y1
        )
      ) {
        y = Math.max(14, y - 17);
      }
    }

    placedTotalBoxes.push({
      x1: boxLeft - 2,
      y1: y - 13,
      x2: boxRight + 2,
      y2: y + 3,
    });

    return {
      barTopY,
      y,
      x,
      anchor,
      needsLeader: barTopY - y > 12,
      text,
    };
  });

  // Collect right-side labels (fallback platform labels + optional "Bersih" overlay label)
  const lastBar = bars[bars.length - 1];
  const rightLabelsRaw: Array<{
    id: string;
    label: string;
    y: number;
    color: string;
  }> = [];

  for (const ser of rightSideSeries) {
    const seg = lastBar.segments.find((s) => s.id === ser.id);
    if (seg && seg.value > 0) {
      rightLabelsRaw.push({
        id: ser.id,
        label: ser.label,
        y: seg.y + seg.height / 2 + 4,
        color: "var(--ink)",
      });
    }
  }

  const linePoints =
    hasLineOverlay && lineOverlay
      ? bars.map((bar, index) => ({
          x: bar.centerX,
          y: scaleY(lineOverlay[index]),
          value: lineOverlay[index],
        }))
      : [];

  if (linePoints.length > 0) {
    const lastPoint = linePoints[linePoints.length - 1];
    rightLabelsRaw.push({
      id: "__bersih",
      label: "Bersih",
      y: lastPoint.y + 4,
      color: "var(--ink)",
    });
  }

  const resolvedRightLabels = hindariTabrakanLabel(
    rightLabelsRaw.map((item) => ({ id: item.id, y: item.y })),
    [Math.max(14, marginTop - 6), plotBottom - 4],
    15
  );

  const rightLabelX = lastBar.barX + barWidth + 8;
  const linePath = linePoints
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

          {/* Revealed chart graphics: batang tumbuh dari dasar */}
          <g>
            {/* Stacked bars */}
            {bars.map((bar, barIdx) => (
              <g key={bar.bulan}>
                <g
                  style={{
                    transform: revealed ? "scaleY(1)" : "scaleY(0)",
                    transformOrigin: `${bar.centerX}px ${plotBottom}px`,
                    transformBox: "view-box",
                    opacity: revealed ? 1 : 0,
                    transition: reducedMotion
                      ? "none"
                      : `transform var(--duration-slow) var(--ease-standard) ${barIdx * 60}ms, opacity var(--duration-panel) var(--ease-standard) ${barIdx * 60}ms`,
                  }}
                >
                  {bar.segments.map((seg, segIdx) => {
                    if (seg.height <= 0) {
                      return null;
                    }
                    const ser = series[segIdx];
                    const isTop = segIdx === bar.topPositiveIndex;
                    const segY = seg.y;
                    const segH = isTop
                      ? seg.height
                      : Math.max(0, seg.height - 1);
                    const placed = inBarPlacement.get(ser.id);
                    const showInside = placed && placed.barIndex === barIdx;

                    return (
                      <g key={ser.id}>
                        {isTop ? (
                          <path
                            d={roundedTopRectPath(
                              bar.barX,
                              segY,
                              barWidth,
                              segH,
                              2
                            )}
                            fill={ser.color}
                          />
                        ) : (
                          <>
                            <rect
                              x={bar.barX}
                              y={segY + 0.5}
                              width={barWidth}
                              height={Math.max(0, seg.height - 1)}
                              fill={ser.color}
                            />
                            <line
                              x1={bar.barX}
                              x2={bar.barX + barWidth}
                              y1={segY}
                              y2={segY}
                              stroke="var(--surface)"
                              strokeWidth={1}
                            />
                          </>
                        )}

                        {showInside ? (
                          <text
                            x={bar.centerX}
                            y={segY + seg.height / 2 + 4}
                            textAnchor="middle"
                            fontSize={12}
                            fontWeight={500}
                            fill={textColorForSeries(ser.color)}
                          >
                            {ser.label}
                          </text>
                        ) : null}
                      </g>
                    );
                  })}
                </g>

                {/* Bar total label above each bar */}
                <g
                  style={{
                    opacity: revealed ? 1 : 0,
                    transition: reducedMotion
                      ? "none"
                      : `opacity var(--duration-panel) var(--ease-standard) ${barIdx * 60 + 180}ms`,
                  }}
                >
                  {totalLabelPositions[barIdx].needsLeader ? (
                    <line
                      x1={bar.centerX}
                      x2={bar.centerX}
                      y1={totalLabelPositions[barIdx].barTopY - 2}
                      y2={totalLabelPositions[barIdx].y + 3}
                      stroke="var(--control-border)"
                      strokeWidth={1}
                    />
                  ) : null}
                  <text
                    x={totalLabelPositions[barIdx].x}
                    y={totalLabelPositions[barIdx].y}
                    textAnchor={totalLabelPositions[barIdx].anchor}
                    fontSize={12}
                    fontWeight={500}
                    fill="var(--ink)"
                    className="font-mono tabular-nums"
                  >
                    {totalLabelPositions[barIdx].text}
                  </text>
                </g>
              </g>
            ))}

            {/* Optional net-income line overlay */}
            {linePoints.length > 0 ? (
              <g
                style={{
                  opacity: revealed ? 1 : 0,
                  transition: reducedMotion
                    ? "none"
                    : "opacity var(--duration-slow) var(--ease-standard) 220ms",
                }}
              >
                <path
                  d={linePath}
                  fill="none"
                  stroke="var(--ink)"
                  strokeWidth={2}
                />
                {linePoints.map((pt, idx) => (
                  <circle
                    key={bars[idx].bulan}
                    cx={pt.x}
                    cy={pt.y}
                    r={4}
                    fill="var(--ink)"
                    stroke="var(--surface)"
                    strokeWidth={1.5}
                  />
                ))}
              </g>
            ) : null}

            {/* Right-side direct labels */}
            {rightLabelsRaw.map((raw) => {
              const adj = resolvedRightLabels.find(
                (item) => item.id === raw.id
              );
              const labelY = adj ? adj.y : raw.y;
              return (
                <text
                  key={raw.id}
                  x={rightLabelX}
                  y={labelY}
                  textAnchor="start"
                  fontSize={12}
                  fontWeight={500}
                  fill={raw.color}
                >
                  {raw.label}
                </text>
              );
            })}
          </g>

          {/* X-axis month labels */}
          {bars.map((bar) => (
            <text
              key={`x-${bar.bulan}`}
              x={bar.centerX}
              y={plotBottom + 18}
              textAnchor="middle"
              fontSize={12}
              fill="var(--ink-2)"
            >
              {formatBulanSingkat(bar.bulan.slice(0, 7))}
            </text>
          ))}
        </g>
      </svg>
    </div>
  );
}
