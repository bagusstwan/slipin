import { ChevronDown } from "lucide-react";
import type { Ref, SelectHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  error?: boolean;
  ref?: Ref<HTMLSelectElement>;
}

export function Select({
  error = false,
  disabled = false,
  className,
  children,
  ref,
  "aria-invalid": ariaInvalid,
  ...props
}: SelectProps) {
  const isInvalid = error || ariaInvalid === true || ariaInvalid === "true";

  return (
    <div className="relative w-full">
      <select
        ref={ref}
        disabled={disabled}
        aria-invalid={isInvalid || undefined}
        className={cn(
          "bg-surface text-ink duration-fast ease-standard disabled:bg-surface-sunk disabled:text-ink-3 h-11 w-full appearance-none rounded-sm border pr-10 pl-3 text-sm transition-colors disabled:cursor-not-allowed disabled:opacity-60",
          isInvalid ? "border-danger" : "border-control-border",
          className
        )}
        {...props}
      >
        {children}
      </select>
      <ChevronDown
        aria-hidden="true"
        size={16}
        strokeWidth={1.5}
        className="text-ink-2 pointer-events-none absolute top-1/2 right-3 -translate-y-1/2"
      />
    </div>
  );
}
