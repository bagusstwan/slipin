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

export interface PlacedSegment {
  id: string;
  value: number;
  y: number;
  height: number;
}

export interface PlacedBar {
  bulan: string;
  total: number;
  barX: number;
  centerX: number;
  segments: PlacedSegment[];
  topPositiveIndex: number;
}

export interface TotalLabelPosition {
  barTopY: number;
  y: number;
  x: number;
  anchor: "start" | "middle" | "end";
  needsLeader: boolean;
  text: string;
}

export interface RightLabelRaw {
  id: string;
  label: string;
  y: number;
  color: string;
}

export interface LinePoint {
  x: number;
  y: number;
  value: number;
}

export interface InBarPlacement {
  barIndex: number;
  segmentY: number;
  segmentHeight: number;
}

export interface StackedBarLayout {
  ticks: number[];
  marginLeft: number;
  plotWidth: number;
  plotBottom: number;
  barWidth: number;
  scaleY: (v: number) => number;
  inBarPlacement: Map<string, InBarPlacement>;
  bars: PlacedBar[];
  totalLabelPositions: TotalLabelPosition[];
  linePoints: LinePoint[];
  linePath: string;
  rightLabelsRaw: RightLabelRaw[];
  resolvedRightLabels: Array<{ id: string; y: number }>;
  rightLabelX: number;
}
