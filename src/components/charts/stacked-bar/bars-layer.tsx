import { roundedTopRectPath, textColorForSeries } from "./layout";
import type {
  InBarPlacement,
  PlacedBar,
  StackedBarSeries,
  TotalLabelPosition,
} from "./types";

export function StackedBarsLayer({
  bars,
  series,
  barWidth,
  plotBottom,
  inBarPlacement,
  totalLabelPositions,
  revealed,
  reducedMotion,
}: {
  bars: readonly PlacedBar[];
  series: readonly StackedBarSeries[];
  barWidth: number;
  plotBottom: number;
  inBarPlacement: ReadonlyMap<string, InBarPlacement>;
  totalLabelPositions: readonly TotalLabelPosition[];
  revealed: boolean;
  reducedMotion: boolean;
}) {
  return (
    <>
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
              const segH = isTop ? seg.height : Math.max(0, seg.height - 1);
              const placed = inBarPlacement.get(ser.id);
              const showInside = placed && placed.barIndex === barIdx;

              return (
                <g key={ser.id}>
                  {isTop ? (
                    <path
                      d={roundedTopRectPath(bar.barX, segY, barWidth, segH, 2)}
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
    </>
  );
}
