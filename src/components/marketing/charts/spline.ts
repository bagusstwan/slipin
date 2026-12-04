export interface SplinePoint {
  x: number;
  y: number;
}

/** Fritsch-Carlson monotone cubic Hermite interpolation path. */
export function monotoneCubicPath(points: readonly SplinePoint[]): string {
  const n = points.length;
  if (n === 0) {
    return "";
  }
  if (n === 1) {
    return `M ${points[0].x} ${points[0].y}`;
  }
  if (n === 2) {
    return `M ${points[0].x} ${points[0].y} L ${points[1].x} ${points[1].y}`;
  }

  const dx: number[] = [];
  const dy: number[] = [];
  const slope: number[] = [];

  for (let i = 0; i < n - 1; i++) {
    const ddx = points[i + 1].x - points[i].x;
    const ddy = points[i + 1].y - points[i].y;
    dx.push(ddx);
    dy.push(ddy);
    slope.push(ddx === 0 ? 0 : ddy / ddx);
  }

  const tangent: number[] = [slope[0]];
  for (let i = 1; i < n - 1; i++) {
    if (slope[i - 1] * slope[i] <= 0) {
      tangent.push(0);
    } else {
      const common = dx[i - 1] + dx[i];
      tangent.push(
        (3 * common) /
          ((common + dx[i]) / slope[i - 1] + (common + dx[i - 1]) / slope[i])
      );
    }
  }
  tangent.push(slope[n - 2]);

  const segments: string[] = [
    `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`,
  ];
  for (let i = 0; i < n - 1; i++) {
    const step = dx[i] / 3;
    const cp1x = points[i].x + step;
    const cp1y = points[i].y + tangent[i] * step;
    const cp2x = points[i + 1].x - step;
    const cp2y = points[i + 1].y - tangent[i + 1] * step;
    segments.push(
      `C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${points[i + 1].x.toFixed(1)} ${points[i + 1].y.toFixed(1)}`
    );
  }

  return segments.join(" ");
}

export function monotoneAreaPath(
  points: readonly SplinePoint[],
  baselineY: number
): string {
  if (points.length === 0) {
    return "";
  }
  const curve = monotoneCubicPath(points);
  const last = points[points.length - 1];
  const first = points[0];
  return `${curve} L ${last.x.toFixed(1)} ${baselineY.toFixed(1)} L ${first.x.toFixed(1)} ${baselineY.toFixed(1)} Z`;
}
