import { formatJuta } from "@/lib/format";
import type { PlacedBar, TotalLabelPosition } from "./types";

function estimateMonoTextWidth(text: string, fontSize = 12): number {
  return text.length * fontSize * 0.62;
}

export function computeTotalLabelPositions(params: {
  bars: readonly PlacedBar[];
  barTops: readonly number[];
  barWidth: number;
  marginLeft: number;
  staggerTotals: boolean;
  hasLineOverlay: boolean;
}): TotalLabelPosition[] {
  const { bars, barTops, barWidth, marginLeft, staggerTotals, hasLineOverlay } =
    params;

  const placedTotalBoxes: Array<{
    x1: number;
    y1: number;
    x2: number;
    y2: number;
  }> = [];

  return bars.map((bar, index) => {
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
}
