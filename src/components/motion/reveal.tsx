"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface RevealProps {
  children: ReactNode;
  delayMs?: number;
  className?: string;
}

function isHashMatch(el: HTMLElement): boolean {
  const rawHash = window.location.hash;
  if (!rawHash || rawHash.length <= 1) {
    return false;
  }

  let target: HTMLElement | null = null;
  try {
    target = document.getElementById(decodeURIComponent(rawHash.slice(1)));
  } catch {
    return false;
  }

  if (!target) {
    return false;
  }

  return target === el || target.contains(el) || el.contains(target);
}

/** Pembungkus animasi gulir yang tetap terlihat untuk anchor, fokus, cetak, dan reduced motion */
export function Reveal({ children, delayMs = 0, className }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  const revealImmediately = () => {
    const el = ref.current;
    if (!el) {
      return;
    }
    el.classList.add("motion-reveal-instant");
    el.classList.remove("motion-reveal-pending");
    el.style.transitionDelay = "";
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) {
      return;
    }

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.matchMedia("print").matches ||
      typeof IntersectionObserver !== "function"
    ) {
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.94 || isHashMatch(el)) {
      return;
    }

    el.style.transitionDelay = `${delayMs}ms`;
    el.classList.add("motion-reveal-pending");

    let disconnected = false;
    let observer: IntersectionObserver | null = null;

    const finishReveal = () => {
      if (disconnected) {
        return;
      }
      disconnected = true;
      el.classList.remove("motion-reveal-pending");
      el.style.transitionDelay = "";
      observer?.disconnect();
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("scroll", onViewportCheck);
      window.removeEventListener("resize", onViewportCheck);
      window.removeEventListener("beforeprint", finishReveal);
    };

    const onHashChange = () => {
      if (isHashMatch(el)) {
        el.classList.add("motion-reveal-instant");
        finishReveal();
      }
    };

    const onViewportCheck = () => {
      const box = el.getBoundingClientRect();
      if (box.top <= window.innerHeight * 0.98) {
        finishReveal();
      }
    };

    try {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            finishReveal();
          }
        },
        { threshold: 0.04, rootMargin: "0px 0px -10px 0px" }
      );
      observer.observe(el);
    } catch {
      finishReveal();
      return;
    }

    window.addEventListener("hashchange", onHashChange);
    window.addEventListener("scroll", onViewportCheck, { passive: true });
    window.addEventListener("resize", onViewportCheck, { passive: true });
    window.addEventListener("beforeprint", finishReveal);

    return () => {
      disconnected = true;
      observer?.disconnect();
      el.classList.remove("motion-reveal-pending");
      el.style.transitionDelay = "";
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("scroll", onViewportCheck);
      window.removeEventListener("resize", onViewportCheck);
      window.removeEventListener("beforeprint", finishReveal);
    };
  }, [delayMs]);

  return (
    <div
      ref={ref}
      onFocusCapture={revealImmediately}
      className={cn("motion-reveal", className)}
    >
      {children}
    </div>
  );
}
