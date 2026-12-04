import type { HTMLAttributes, Ref } from "react";
import { cn } from "@/lib/cn";

export type SkeletonVariant = "line" | "block";

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  variant?: SkeletonVariant;
  label?: string;
  ref?: Ref<HTMLDivElement>;
}

const VARIANT_CLASSES: Record<SkeletonVariant, string> = {
  line: "h-4 w-full rounded-sm",
  block: "h-24 w-full rounded-md",
};

export function Skeleton({
  variant = "line",
  label = "Memuat",
  className,
  ref,
  ...props
}: SkeletonProps) {
  return (
    <div ref={ref} role="status" className="contents" {...props}>
      <span className="sr-only">{label}</span>
      <div
        aria-hidden="true"
        className={cn(
          "bg-surface-sunk animate-pulse",
          VARIANT_CLASSES[variant],
          className
        )}
      />
    </div>
  );
}

export interface SkeletonStatProps extends HTMLAttributes<HTMLDivElement> {
  emphasis?: "default" | "primary";
  label?: string;
  ref?: Ref<HTMLDivElement>;
}

export function SkeletonStat({
  emphasis = "default",
  label = "Memuat",
  className,
  ref,
  ...props
}: SkeletonStatProps) {
  const isPrimary = emphasis === "primary";

  return (
    <div
      ref={ref}
      role="status"
      className={cn(
        "border-border bg-surface shadow-e1 rounded-md border p-4 sm:p-6",
        isPrimary && "border-l-primary border-l-4",
        className
      )}
      {...props}
    >
      <span className="sr-only">{label}</span>
      <div
        aria-hidden="true"
        className="bg-surface-sunk h-4 w-32 animate-pulse rounded-sm"
      />
      <div
        aria-hidden="true"
        className={cn(
          "bg-surface-sunk mt-3 animate-pulse rounded-sm",
          isPrimary ? "h-12 w-52" : "h-8 w-36"
        )}
      />
      <div
        aria-hidden="true"
        className="bg-surface-sunk mt-3 h-4 w-40 animate-pulse rounded-sm"
      />
    </div>
  );
}
