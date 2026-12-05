"use client";

import { useId, useRef } from "react";
import { cn } from "@/lib/cn";
import { useElementWidth, useRevealOnce } from "./chart-frame";
import { computeLineChartLayout } from "./line/layout";
import { LineSeriesLayer, LineXAxisLabels } from "./line/series-layer";
import type { LineChartDatum, LineChartProps } from "./line/types";
import { YAxisGrid } from "./stacked-bar/axes-and-overlay";

export type { LineChartDatum, LineChartProps };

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

  const layout = computeLineChartLayout({ data, averageValue, width, height });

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
          <YAxisGrid
            ticks={layout.ticks}
            scaleY={layout.scaleY}
            marginLeft={layout.marginLeft}
            plotWidth={layout.plotWidth}
          />

          <LineSeriesLayer layout={layout} clipId={clipId} />

          <LineXAxisLabels
            points={layout.points}
            plotBottom={layout.plotBottom}
          />
        </g>
      </svg>
    </div>
  );
}
