"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface RevealProps {
  children: ReactNode;
  delayMs?: number;
  className?: string;
}

export function Reveal({ children, delayMs = 0, className }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) {
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.94) {
      return;
    }

    if (typeof IntersectionObserver === "undefined") {
      return;
    }

    el.style.transitionDelay = `${delayMs}ms`;
    el.classList.add("motion-reveal-pending");

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          el.classList.remove("motion-reveal-pending");
          observer.disconnect();
        }
      },
      { threshold: 0.06, rootMargin: "0px 0px -20px 0px" }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      el.classList.remove("motion-reveal-pending");
      el.style.transitionDelay = "";
    };
  }, [delayMs]);

  return (
    <div ref={ref} className={cn("motion-reveal", className)}>
      {children}
    </div>
  );
}
