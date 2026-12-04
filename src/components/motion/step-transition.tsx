"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function StepTransition({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn("motion-step-enter", className)}>{children}</div>;
}
