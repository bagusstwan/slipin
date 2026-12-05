import { formatBulanSingkat } from "@/lib/chart";
import type { LineChartLayout, LinePoint } from "./types";

export function LineSeriesLayer({
  layout,
  clipId,
}: {
  layout: LineChartLayout;
  clipId: string;
}) {
  return (
    <g clipPath={`url(#${clipId})`}>
      {layout.avgY !== undefined ? (
        <g>
          <line
            x1={layout.marginLeft}
            x2={layout.marginLeft + layout.plotWidth}
            y1={layout.avgY}
            y2={layout.avgY}
            stroke="var(--control-border)"
            strokeWidth={1.5}
            strokeDasharray="4 4"
          />
          <text
            x={layout.avgLabelX}
            y={layout.avgLabelY}
            textAnchor="end"
            fontSize={12}
            fontWeight={500}
            fill="var(--ink-2)"
          >
            {layout.avgLabelText}
          </text>
        </g>
      ) : null}

      <path
        d={layout.linePath}
        fill="none"
        stroke="var(--chart-1)"
        strokeWidth={2}
      />

      {layout.points.map((pt, idx) => {
        const valPos = layout.valueLabelPositions[idx];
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
        x={layout.lowestTagX}
        y={layout.lowestTagY}
        textAnchor={layout.lowestTagAnchor}
        fontSize={12}
        fontWeight={500}
        fill="var(--ink-2)"
      >
        Terendah
      </text>
    </g>
  );
}

export function LineXAxisLabels({
  points,
  plotBottom,
}: {
  points: readonly LinePoint[];
  plotBottom: number;
}) {
  return (
    <>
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
    </>
  );
}
