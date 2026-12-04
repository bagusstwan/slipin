import { ArrowDown, ArrowUp, Minus } from "lucide-react";
import type { HTMLAttributes, ReactNode, Ref } from "react";
import { cn } from "@/lib/cn";

export type StatEmphasis = "default" | "primary";
export type StatDeltaDirection = "up" | "down" | "flat";

export interface StatDelta {
  text: string;
  direction?: StatDeltaDirection;
}

export interface StatProps extends HTMLAttributes<HTMLDivElement> {
  label: string;
  value?: string;
  delta?: StatDelta;
  helper?: string;
  emphasis?: StatEmphasis;
  loading?: boolean;
  ref?: Ref<HTMLDivElement>;
}

const DELTA_STYLES: Record<StatDeltaDirection, string> = {
  up: "text-success",
  down: "text-danger",
  flat: "text-ink-2",
};

function renderDeltaIcon(direction: StatDeltaDirection): ReactNode {
  switch (direction) {
    case "up":
      return <ArrowUp aria-hidden="true" size={16} strokeWidth={1.5} />;
    case "down":
      return <ArrowDown aria-hidden="true" size={16} strokeWidth={1.5} />;
    case "flat":
      return <Minus aria-hidden="true" size={16} strokeWidth={1.5} />;
  }
}

export function Stat({
  label,
  value = "",
  delta,
  helper,
  emphasis = "default",
  loading = false,
  className,
  ref,
  ...props
}: StatProps) {
  const isPrimary = emphasis === "primary";

  if (loading) {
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
        <span className="sr-only">Memuat</span>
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

  const direction = delta?.direction ?? "flat";

  return (
    <div
      ref={ref}
      className={cn(
        "border-border bg-surface shadow-e1 rounded-md border p-4 sm:p-6",
        isPrimary && "border-l-primary border-l-4",
        className
      )}
      {...props}
    >
      <p className="text-ink-2 text-sm font-medium">{label}</p>
      <p
        className={cn(
          "text-ink mt-2 font-mono font-medium tabular-nums",
          isPrimary ? "tracking-heading text-4xl sm:text-5xl" : "text-2xl"
        )}
      >
        {value}
      </p>
      {delta ? (
        <p
          className={cn(
            "mt-2 flex items-center gap-1 text-xs font-medium",
            DELTA_STYLES[direction]
          )}
        >
          {renderDeltaIcon(direction)}
          <span>{delta.text}</span>
        </p>
      ) : null}
      {helper ? <p className="text-ink-3 mt-1 text-xs">{helper}</p> : null}
    </div>
  );
}
