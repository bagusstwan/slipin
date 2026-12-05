"use client";

import { useId, useRef } from "react";
import { useRevealOnce } from "@/components/charts/chart-frame";
import { BIAYA_BULANAN, PENDAPATAN_BULANAN } from "@/data";
import { cn } from "@/lib/cn";
import { formatBulan, formatRupiah } from "@/lib/format";
import { hitungBersih, hitungKotor, totalBiaya } from "@/lib/income";

export function NetVsGrossBars({ className }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const patternId = useId();
  const { revealed, reducedMotion } = useRevealOnce(containerRef, true);

  const pendapatanNov = PENDAPATAN_BULANAN[PENDAPATAN_BULANAN.length - 1];
  const biayaNov = BIAYA_BULANAN[BIAYA_BULANAN.length - 1];
  const kotorNov = hitungKotor(pendapatanNov);
  const jumlahBiayaNov = totalBiaya(biayaNov);
  const bersihNov = hitungBersih(pendapatanNov, biayaNov);

  const bersihPct = (bersihNov / kotorNov) * 100;
  const biayaPct = 100 - bersihPct;

  const growTransition = reducedMotion
    ? "none"
    : "transform var(--duration-slow) var(--ease-standard)";

  return (
    <div
      ref={containerRef}
      className={cn(
        "border-border bg-surface-sunk/75 text-ink rounded-[20px] border p-5 sm:p-7",
        className
      )}
    >
      <p className="sr-only">
        Perbandingan {formatBulan(pendapatanNov.bulan)}: total kotor{" "}
        {formatRupiah(kotorNov)}, potongan biaya operasional{" "}
        {formatRupiah(jumlahBiayaNov)}, pendapatan bersih{" "}
        {formatRupiah(bersihNov)}.
      </p>

      <div className="space-y-6" aria-hidden="true">
        {/* Batang 1: Pendapatan Kotor (kotak abu kebiruan terang) */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="text-ink-2 text-xs font-medium">
              Omzet kotor tercatat di aplikasi
            </span>
            <span className="text-ink-2 font-mono text-lg font-medium tabular-nums sm:text-xl">
              {formatRupiah(kotorNov)}
            </span>
          </div>
          <div className="bg-surface border-border h-7 w-full overflow-hidden rounded-sm border">
            <div
              className="bg-ink/20 border-ink-3/40 h-full w-full rounded-sm border"
              style={{
                transformOrigin: "left",
                transform: revealed ? "scaleX(1)" : "scaleX(0)",
                transition: growTransition,
              }}
            />
          </div>
        </div>

        {/* Batang 2: Pendapatan Bersih (emas logam pill) + potongan biaya bergaris miring emas muda */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="text-ink text-xs font-medium">
              Pendapatan bersih vs potongan biaya kerja
            </span>
            <span className="luxury-text-gold font-serif text-xl font-semibold tabular-nums sm:text-2xl">
              {formatRupiah(bersihNov)}
            </span>
          </div>

          <div className="bg-surface border-border relative flex h-8 w-full overflow-hidden rounded-[999px] border">
            <div
              className="flex h-full w-full overflow-hidden rounded-[999px]"
              style={{
                transformOrigin: "left",
                transform: revealed ? "scaleX(1)" : "scaleX(0)",
                transition: reducedMotion
                  ? "none"
                  : "transform var(--duration-slow) var(--ease-standard) 110ms",
              }}
            >
              <div
                className="h-full shrink-0 rounded-l-[999px]"
                style={{
                  width: `${bersihPct.toFixed(2)}%`,
                  backgroundImage:
                    "linear-gradient(90deg, var(--accent-light) 0%, var(--accent) 55%, var(--accent-dark) 100%)",
                }}
              />
              <div
                className="bg-champagne-tint h-full shrink-0 rounded-r-[999px]"
                style={{ width: `${biayaPct.toFixed(2)}%` }}
              >
                <svg className="block h-full w-full">
                  <defs>
                    <pattern
                      id={patternId}
                      width="8"
                      height="8"
                      patternTransform="rotate(45 0 0)"
                      patternUnits="userSpaceOnUse"
                    >
                      <line
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="8"
                        stroke="var(--accent-dark)"
                        strokeWidth="2.2"
                        strokeOpacity="0.65"
                      />
                    </pattern>
                  </defs>
                  <rect
                    width="100%"
                    height="100%"
                    fill={`url(#${patternId})`}
                  />
                </svg>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
            <span className="text-accent-ink font-mono font-medium">
              Bersih {Math.round(bersihPct)}%
            </span>
            <span className="text-danger font-mono font-medium">
              Potongan biaya operasional: -{formatRupiah(jumlahBiayaNov)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
