import type { Ref, TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean;
  ref?: Ref<HTMLTextAreaElement>;
}

export function Textarea({
  error = false,
  disabled = false,
  rows = 3,
  className,
  ref,
  "aria-invalid": ariaInvalid,
  ...props
}: TextareaProps) {
  const isInvalid = error || ariaInvalid === true || ariaInvalid === "true";

  return (
    <textarea
      ref={ref}
      rows={rows}
      disabled={disabled}
      aria-invalid={isInvalid || undefined}
      className={cn(
        "bg-surface text-ink duration-fast ease-standard placeholder:text-ink-3 disabled:bg-surface-sunk disabled:text-ink-3 block min-h-11 w-full rounded-sm border px-3 py-2.5 text-sm transition-colors placeholder:opacity-100 disabled:cursor-not-allowed disabled:opacity-60",
        isInvalid ? "border-danger" : "border-control-border",
        className
      )}
      {...props}
    />
  );
}
