"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";
import { formatRupiah } from "@/lib/format";

export interface CountUpTextProps {
  value: number;
  format: "rupiah" | "percent" | "integer";
  decimals?: number;
  prefix?: string;
  suffix?: string;
  durationMs?: number;
  className?: string;
  "data-test"?: string;
}

function formatCountOutput(
  value: number,
  format: CountUpTextProps["format"],
  decimals = 0,
  prefix = "",
  suffix = ""
): string {
  if (format === "rupiah") {
    return `${prefix}${formatRupiah(Math.round(value))}${suffix}`;
  }
  if (format === "percent") {
    const fixed = value.toFixed(decimals).replace(".", ",");
    return `${prefix}${fixed}${suffix}`;
  }
  return `${prefix}${Math.round(value).toString()}${suffix}`;
}

export function CountUpText({
  value,
  format,
  decimals = 0,
  prefix = "",
  suffix = "",
  durationMs = 750,
  className,
  "data-test": dataTest,
}: CountUpTextProps) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const finalText = formatCountOutput(value, format, decimals, prefix, suffix);

  useEffect(() => {
    const el = spanRef.current;
    if (!el) {
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = finalText;
      return;
    }

    if (typeof IntersectionObserver === "undefined") {
      el.textContent = finalText;
      return;
    }

    let frameId = 0;
    let started = false;

    const runAnimation = () => {
      if (started) {
        return;
      }
      started = true;
      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const t = Math.min(1, elapsed / durationMs);
        const eased = 1 - Math.pow(1 - t, 3);
        const current = value * eased;
        if (el) {
          el.textContent =
            t >= 1
              ? finalText
              : formatCountOutput(current, format, decimals, prefix, suffix);
        }
        if (t < 1) {
          frameId = requestAnimationFrame(step);
        }
      };

      frameId = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          runAnimation();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (frameId) {
        cancelAnimationFrame(frameId);
      }
      el.textContent = finalText;
    };
  }, [decimals, durationMs, finalText, format, prefix, suffix, value]);

  return (
    <span className={cn("inline-grid tabular-nums", className)}>
      <span
        aria-hidden="true"
        data-countup-reserve={finalText}
        className="invisible col-start-1 row-start-1 select-none"
      />
      <span
        ref={spanRef}
        data-test={dataTest}
        className="col-start-1 row-start-1"
      >
        {finalText}
      </span>
    </span>
  );
}
