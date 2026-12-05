import { formatBulanSingkat, formatTickJuta } from "@/lib/chart";
import type { LinePoint, PlacedBar, RightLabelRaw } from "./types";

export function YAxisGrid({
  ticks,
  scaleY,
  marginLeft,
  plotWidth,
}: {
  ticks: readonly number[];
  scaleY: (v: number) => number;
  marginLeft: number;
  plotWidth: number;
}) {
  return (
    <>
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
    </>
  );
}

export function NetLineOverlay({
  linePoints,
  bars,
  linePath,
  revealed,
  reducedMotion,
}: {
  linePoints: readonly LinePoint[];
  bars: readonly PlacedBar[];
  linePath: string;
  revealed: boolean;
  reducedMotion: boolean;
}) {
  if (linePoints.length === 0) {
    return null;
  }

  return (
    <g
      style={{
        opacity: revealed ? 1 : 0,
        transition: reducedMotion
          ? "none"
          : "opacity var(--duration-slow) var(--ease-standard) 220ms",
      }}
    >
      <path d={linePath} fill="none" stroke="var(--ink)" strokeWidth={2} />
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
  );
}

export function RightDirectLabels({
  rightLabelsRaw,
  resolvedRightLabels,
  rightLabelX,
}: {
  rightLabelsRaw: readonly RightLabelRaw[];
  resolvedRightLabels: ReadonlyArray<{ id: string; y: number }>;
  rightLabelX: number;
}) {
  return (
    <>
      {rightLabelsRaw.map((raw) => {
        const adj = resolvedRightLabels.find((item) => item.id === raw.id);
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
    </>
  );
}

export function XAxisLabels({
  bars,
  plotBottom,
}: {
  bars: readonly PlacedBar[];
  plotBottom: number;
}) {
  return (
    <>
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
    </>
  );
}
