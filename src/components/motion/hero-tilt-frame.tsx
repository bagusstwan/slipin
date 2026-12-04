"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface HeroTiltFrameProps {
  children: ReactNode;
  className?: string;
}

export function HeroTiltFrame({ children, className }: HeroTiltFrameProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  function canTilt(): boolean {
    if (typeof window === "undefined") {
      return false;
    }
    if (window.innerWidth < 1024) {
      return false;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return false;
    }
    return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const el = frameRef.current;
    if (!el || !canTilt()) {
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) {
      return;
    }

    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    const rotateY = Math.max(-5.5, Math.min(5.5, nx * 5.5));
    const rotateX = Math.max(-4.5, Math.min(4.5, -ny * 4.5));

    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
    }

    rafRef.current = requestAnimationFrame(() => {
      el.style.transitionDuration = "140ms";
      el.style.transform = `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) rotateZ(0deg)`;
    });
  }

  function handlePointerLeave() {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    const el = frameRef.current;
    if (el) {
      el.style.transitionDuration = "";
      el.style.transform = "";
    }
  }

  return (
    <div
      ref={frameRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn(
        "duration-slow ease-standard relative transition-transform will-change-transform motion-reduce:transform-none motion-reduce:transition-none lg:rotate-[1.25deg]",
        className
      )}
    >
      {children}
    </div>
  );
}
