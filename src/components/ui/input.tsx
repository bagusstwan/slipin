import type { InputHTMLAttributes, ReactNode, Ref } from "react";
import { cn } from "@/lib/cn";

export interface InputProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "prefix"
> {
  prefix?: ReactNode;
  suffix?: ReactNode;
  error?: boolean;
  inputClassName?: string;
  ref?: Ref<HTMLInputElement>;
}

export function Input({
  prefix,
  suffix,
  error = false,
  disabled = false,
  className,
  inputClassName,
  ref,
  "aria-invalid": ariaInvalid,
  ...props
}: InputProps) {
  const isInvalid = error || ariaInvalid === true || ariaInvalid === "true";

  return (
    <div
      className={cn(
        "bg-surface duration-fast ease-standard focus-within:outline-primary flex min-h-11 w-full items-center rounded-sm border transition-colors focus-within:outline-2 focus-within:outline-offset-2 lg:min-h-10",
        isInvalid ? "border-danger" : "border-control-border",
        disabled && "bg-surface-sunk cursor-not-allowed opacity-60",
        className
      )}
    >
      {prefix ? (
        <span className="text-ink-2 pl-3 text-sm font-medium select-none">
          {prefix}
        </span>
      ) : null}
      <input
        ref={ref}
        disabled={disabled}
        aria-invalid={isInvalid || undefined}
        className={cn(
          "text-ink placeholder:text-ink-3 disabled:text-ink-3 h-11 w-full min-w-0 bg-transparent px-3 text-sm placeholder:opacity-100 focus:outline-none disabled:cursor-not-allowed lg:h-10",
          Boolean(prefix) && "pl-2",
          Boolean(suffix) && "pr-2",
          inputClassName
        )}
        {...props}
      />
      {suffix ? (
        <span className="text-ink-2 pr-3 text-sm select-none">{suffix}</span>
      ) : null}
    </div>
  );
}
