"use client";

import { useState } from "react";
import type { ButtonHTMLAttributes, Ref } from "react";
import { cn } from "@/lib/cn";

export interface ToggleProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "role" | "aria-checked" | "onChange"
> {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  activeLabel?: string;
  inactiveLabel?: string;
  label?: string;
  ref?: Ref<HTMLButtonElement>;
}

export function Toggle({
  checked,
  defaultChecked = false,
  onCheckedChange,
  activeLabel = "Aktif",
  inactiveLabel = "Nonaktif",
  label,
  disabled = false,
  className,
  onClick,
  ref,
  ...props
}: ToggleProps) {
  const [internalChecked, setInternalChecked] = useState(defaultChecked);
  const isControlled = checked !== undefined;
  const isChecked = isControlled ? checked : internalChecked;
  const stateLabel = isChecked ? activeLabel : inactiveLabel;

  function handleClick(event: React.MouseEvent<HTMLButtonElement>) {
    if (disabled) {
      return;
    }
    const next = !isChecked;
    if (!isControlled) {
      setInternalChecked(next);
    }
    onCheckedChange?.(next);
    onClick?.(event);
  }

  return (
    <button
      ref={ref}
      type="button"
      role="switch"
      aria-checked={isChecked}
      disabled={disabled}
      onClick={handleClick}
      className={cn(
        "duration-fast ease-standard inline-flex min-h-11 min-w-11 items-center gap-3 rounded-md px-1 text-sm font-medium transition-colors select-none disabled:cursor-not-allowed disabled:opacity-60",
        className
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className={cn(
          "duration-fast ease-standard relative inline-flex h-6 w-11 shrink-0 items-center rounded-lg border transition-colors",
          isChecked
            ? "border-primary bg-primary"
            : "border-control-border bg-surface-sunk"
        )}
      >
        <span
          className={cn(
            "shadow-e1 duration-fast ease-standard inline-block h-4 w-4 rounded-lg transition-[transform,background-color]",
            isChecked ? "translate-x-6 bg-white" : "bg-ink-3 translate-x-0.5"
          )}
        />
      </span>
      <span className="text-ink flex items-center gap-1.5">
        {label ? <span>{label}:</span> : null}
        <span className={isChecked ? "text-ink" : "text-ink-2"}>
          {stateLabel}
        </span>
      </span>
    </button>
  );
}
