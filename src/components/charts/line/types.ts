export interface LineChartDatum {
  bulan: string;
  value: number;
}

export interface LineChartProps {
  data: readonly LineChartDatum[];
  averageValue?: number;
  height?: number;
  ariaLabel: string;
  className?: string;
}

export interface TextBox {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export interface LinePoint {
  bulan: string;
  value: number;
  x: number;
  y: number;
  label: string;
}

export interface ValueLabelPosition {
  anchor: "start" | "middle" | "end";
  anchorX: number;
  y: number;
  needsLeader: boolean;
}

export interface LineChartLayout {
  ticks: number[];
  marginLeft: number;
  plotWidth: number;
  plotBottom: number;
  scaleY: (v: number) => number;
  points: LinePoint[];
  valueLabelPositions: ValueLabelPosition[];
  lowestTagX: number;
  lowestTagY: number;
  lowestTagAnchor: "start" | "middle" | "end";
  avgY: number | undefined;
  avgLabelText: string;
  avgLabelX: number;
  avgLabelY: number;
  linePath: string;
}
