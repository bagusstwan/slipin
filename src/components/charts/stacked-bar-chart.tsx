"use client";

import { useRef } from "react";
import { cn } from "@/lib/cn";
import { useElementWidth, useRevealOnce } from "./chart-frame";
import {
  NetLineOverlay,
  RightDirectLabels,
  XAxisLabels,
  YAxisGrid,
} from "./stacked-bar/axes-and-overlay";
import { StackedBarsLayer } from "./stacked-bar/bars-layer";
import { computeStackedBarLayout } from "./stacked-bar/layout";
import type {
  StackedBarChartProps,
  StackedBarDatum,
  StackedBarSeries,
} from "./stacked-bar/types";

export type { StackedBarChartProps, StackedBarDatum, StackedBarSeries };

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

  const layout = computeStackedBarLayout({
    data,
    series,
    lineOverlay,
    width,
    height,
  });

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
          <YAxisGrid
            ticks={layout.ticks}
            scaleY={layout.scaleY}
            marginLeft={layout.marginLeft}
            plotWidth={layout.plotWidth}
          />

          {/* Revealed chart graphics: batang tumbuh dari dasar */}
          <g>
            <StackedBarsLayer
              bars={layout.bars}
              series={series}
              barWidth={layout.barWidth}
              plotBottom={layout.plotBottom}
              inBarPlacement={layout.inBarPlacement}
              totalLabelPositions={layout.totalLabelPositions}
              revealed={revealed}
              reducedMotion={reducedMotion}
            />

            <NetLineOverlay
              linePoints={layout.linePoints}
              bars={layout.bars}
              linePath={layout.linePath}
              revealed={revealed}
              reducedMotion={reducedMotion}
            />

            <RightDirectLabels
              rightLabelsRaw={layout.rightLabelsRaw}
              resolvedRightLabels={layout.resolvedRightLabels}
              rightLabelX={layout.rightLabelX}
            />
          </g>

          <XAxisLabels bars={layout.bars} plotBottom={layout.plotBottom} />
        </g>
      </svg>
    </div>
  );
}
