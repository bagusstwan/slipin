import { formatBulan, formatRupiah } from "./format";

export interface TumpukMasukan {
  id: string;
  value: number;
}

export interface TumpukSegmen {
  id: string;
  value: number;
  y: number;
  height: number;
  bottom: number;
}

export interface LabelPosisi {
  id: string;
  y: number;
}

const NICE_MULTIPLIERS = [1, 2, 2.5, 5, 10] as const;

export function skalaLinear(
  domain: readonly [number, number],
  range: readonly [number, number]
): (value: number) => number {
  const [d0, d1] = domain;
  const [r0, r1] = range;
  const span = d1 - d0;

  if (span === 0) {
    return () => r0;
  }

  return (value: number) => r0 + ((value - d0) / span) * (r1 - r0);
}

export function niceTicks(
  minValue: number,
  maxValue: number,
  maxTicks = 5
): number[] {
  const limit = Math.max(2, Math.floor(maxTicks));
  const low = Math.min(minValue, maxValue);
  let high = Math.max(minValue, maxValue);

  if (high === low) {
    high = low === 0 ? 1_000_000 : low + Math.abs(low) * 0.5;
  }

  const rawStep = (high - low) / (limit - 1);
  const magnitude = 10 ** Math.floor(Math.log10(rawStep));

  let chosenStep = rawStep;
  let tickStart = low;
  let tickCount = limit;

  outer: for (let scaleExp = 0; scaleExp < 3; scaleExp++) {
    const scale = magnitude * 10 ** scaleExp;
    for (const mult of NICE_MULTIPLIERS) {
      const candidate = mult * scale;
      if (candidate < rawStep) {
        continue;
      }
      const startIndex = Math.floor(low / candidate);
      const endIndex = Math.ceil(high / candidate);
      const count = endIndex - startIndex + 1;
      if (count <= limit) {
        chosenStep = candidate;
        tickStart = startIndex * candidate;
        tickCount = count;
        break outer;
      }
    }
  }

  const ticks: number[] = [];
  for (let i = 0; i < tickCount; i++) {
    ticks.push(Math.round((tickStart + i * chosenStep) * 1e6) / 1e6);
  }
  return ticks;
}

export function tataLetakTumpuk(
  segments: readonly TumpukMasukan[],
  baselineY: number,
  scaleY: (value: number) => number
): TumpukSegmen[] {
  let runningTotal = 0;
  const result: TumpukSegmen[] = [];

  for (const seg of segments) {
    const value = Math.max(0, seg.value);
    const nextTotal = runningTotal + value;
    const bottom = runningTotal === 0 ? baselineY : scaleY(runningTotal);
    const top = scaleY(nextTotal);
    const height = Math.max(0, bottom - top);

    result.push({
      id: seg.id,
      value,
      y: top,
      height,
      bottom,
    });

    runningTotal = nextTotal;
  }

  return result;
}

export function hindariTabrakanLabel(
  labels: readonly LabelPosisi[],
  bounds: readonly [number, number],
  minGap = 14
): LabelPosisi[] {
  if (labels.length === 0) {
    return [];
  }

  const minBound = Math.min(bounds[0], bounds[1]);
  const maxBound = Math.max(bounds[0], bounds[1]);
  const gap = Math.max(0, minGap);

  const indexed = labels.map((item, index) => ({
    id: item.id,
    index,
    y: Math.min(Math.max(item.y, minBound), maxBound),
  }));

  indexed.sort((a, b) => a.y - b.y || a.index - b.index);

  for (let i = 1; i < indexed.length; i++) {
    if (indexed[i].y < indexed[i - 1].y + gap) {
      indexed[i].y = indexed[i - 1].y + gap;
    }
  }

  const lastIdx = indexed.length - 1;
  if (indexed[lastIdx].y > maxBound) {
    indexed[lastIdx].y = maxBound;
    for (let i = lastIdx - 1; i >= 0; i--) {
      if (indexed[i].y > indexed[i + 1].y - gap) {
        indexed[i].y = indexed[i + 1].y - gap;
      }
    }
  }

  if (indexed[0].y < minBound) {
    indexed[0].y = minBound;
    for (let i = 1; i < indexed.length; i++) {
      indexed[i].y = Math.min(
        maxBound,
        Math.max(indexed[i].y, indexed[i - 1].y + gap)
      );
    }
  }

  const resolved = new Array<LabelPosisi>(labels.length);
  for (const item of indexed) {
    resolved[item.index] = { id: item.id, y: item.y };
  }
  return resolved;
}

export function formatTickJuta(nilai: number): string {
  if (nilai === 0) {
    return "Rp 0";
  }
  if (Math.abs(nilai) < 1_000_000) {
    return formatRupiah(nilai);
  }
  const jutaan = nilai / 1_000_000;
  const teks = Number.isInteger(jutaan)
    ? jutaan.toString()
    : Number(jutaan.toFixed(1)).toString().replace(".", ",");
  return `Rp ${teks} jt`;
}

export function formatBulanSingkat(isoBulan: string): string {
  return formatBulan(isoBulan).split(" ")[0] ?? isoBulan;
}
