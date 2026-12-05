import {
  hindariTabrakanLabel,
  niceTicks,
  skalaLinear,
  tataLetakTumpuk,
} from "@/lib/chart";
import { computeTotalLabelPositions } from "./label-layout";
import type {
  InBarPlacement,
  StackedBarDatum,
  StackedBarLayout,
  StackedBarSeries,
} from "./types";

export function textColorForSeries(colorToken: string): string {
  if (
    colorToken.includes("--chart-2") ||
    colorToken.includes("--accent") ||
    colorToken.includes("--warning")
  ) {
    return "var(--ink)";
  }
  return "var(--surface)";
}

export function roundedTopRectPath(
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

export function computeStackedBarLayout(params: {
  data: readonly StackedBarDatum[];
  series: readonly StackedBarSeries[];
  lineOverlay?: readonly number[];
  width: number;
  height: number;
}): StackedBarLayout {
  const { data, series, lineOverlay, width, height } = params;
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
  const inBarPlacement = new Map<string, InBarPlacement>();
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

  const totalLabelPositions = computeTotalLabelPositions({
    bars,
    barTops,
    barWidth,
    marginLeft,
    staggerTotals,
    hasLineOverlay,
  });

  // Collect right-side labels (fallback platform labels + optional "Bersih" overlay label)
  const lastBar = bars[bars.length - 1];
  const rightLabelsRaw: StackedBarLayout["rightLabelsRaw"] = [];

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

  return {
    ticks,
    marginLeft,
    plotWidth,
    plotBottom,
    barWidth,
    scaleY,
    inBarPlacement,
    bars,
    totalLabelPositions,
    linePoints,
    linePath,
    rightLabelsRaw,
    resolvedRightLabels,
    rightLabelX,
  };
}
