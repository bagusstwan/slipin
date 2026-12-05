"use client";

import { useRef } from "react";
import { useRevealOnce } from "@/components/charts/chart-frame";
import { monotoneCubicPath } from "./spline";

export function MiniSparkline({ values }: { values: readonly number[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { revealed, reducedMotion } = useRevealOnce(ref, true);

  if (values.length < 2) {
    return null;
  }

  const w = 112;
  const h = 32;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const points = values.map((v, i) => ({
    x: 4 + (i / (values.length - 1)) * (w - 8),
    y: 4 + ((max - v) / span) * (h - 8),
  }));
  const d = monotoneCubicPath(points);
  const last = points[points.length - 1];

  return (
    <div ref={ref} aria-hidden="true" className="h-8 w-28 shrink-0">
      <svg viewBox={`0 0 ${w} ${h}`} className="h-full w-full overflow-visible">
        <path
          d={d}
          fill="none"
          stroke="var(--accent-ink)"
          strokeWidth="1.75"
          strokeLinecap="round"
          pathLength={100}
          strokeDasharray="100"
          strokeDashoffset={revealed ? 0 : 100}
          style={{
            transition: reducedMotion
              ? "none"
              : "stroke-dashoffset 700ms var(--ease-standard)",
          }}
        />
        <circle cx={last.x} cy={last.y} r={3} fill="var(--accent-dark)" />
      </svg>
    </div>
  );
}
