"use client";

import { useEffect, useRef } from "react";
import type { ChangeEvent, ClipboardEvent, KeyboardEvent } from "react";
import { cn } from "@/lib/cn";

export interface OtpInputProps {
  digits: readonly string[];
  onChange: (nextDigits: string[]) => void;
  onComplete?: (code: string) => void;
  error?: boolean;
  disabled?: boolean;
  describedBy?: string;
  focusTrigger?: number;
}

export function OtpInput({
  digits,
  onChange,
  onComplete,
  error = false,
  disabled = false,
  describedBy,
  focusTrigger = 0,
}: OtpInputProps) {
  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    if (focusTrigger > 0) {
      inputsRef.current[0]?.focus();
    }
  }, [focusTrigger]);

  function applyAndNotify(nextDigits: string[], nextFocusIndex: number | null) {
    onChange(nextDigits);
    if (nextFocusIndex !== null && nextFocusIndex >= 0 && nextFocusIndex < 6) {
      inputsRef.current[nextFocusIndex]?.focus();
    }
    if (nextDigits.every((d) => /^\d$/.test(d))) {
      onComplete?.(nextDigits.join(""));
    }
  }

  function handleChange(index: number, event: ChangeEvent<HTMLInputElement>) {
    const rawDigits = event.target.value.replace(/\D/g, "");

    if (rawDigits.length === 0) {
      const next = [...digits];
      next[index] = "";
      applyAndNotify(next, null);
      return;
    }

    if (rawDigits.length > 1) {
      const next = [...digits];
      const start = rawDigits.length >= 6 ? 0 : index;
      const chars = rawDigits.slice(0, 6 - start).split("");
      chars.forEach((ch, offset) => {
        next[start + offset] = ch;
      });
      const focusTarget = Math.min(5, start + chars.length);
      applyAndNotify(next, focusTarget);
      return;
    }

    const next = [...digits];
    next[index] = rawDigits;
    const nextFocus = index < 5 ? index + 1 : null;
    applyAndNotify(next, nextFocus);
  }

  function handleKeyDown(
    index: number,
    event: KeyboardEvent<HTMLInputElement>
  ) {
    if (event.key === "Backspace") {
      if (digits[index]) {
        event.preventDefault();
        const next = [...digits];
        next[index] = "";
        onChange(next);
      } else if (index > 0) {
        event.preventDefault();
        inputsRef.current[index - 1]?.focus();
      }
      return;
    }

    if (event.key === "ArrowLeft" && index > 0) {
      event.preventDefault();
      inputsRef.current[index - 1]?.focus();
      return;
    }

    if (event.key === "ArrowRight" && index < 5) {
      event.preventDefault();
      inputsRef.current[index + 1]?.focus();
    }
  }

  function handlePaste(index: number, event: ClipboardEvent<HTMLInputElement>) {
    event.preventDefault();
    const pasted = event.clipboardData.getData("text").replace(/\D/g, "");
    if (!pasted) {
      return;
    }
    const next = [...digits];
    const start = pasted.length >= 6 ? 0 : index;
    const chars = pasted.slice(0, 6 - start).split("");
    chars.forEach((ch, offset) => {
      next[start + offset] = ch;
    });
    const focusTarget = Math.min(5, start + chars.length);
    applyAndNotify(next, focusTarget);
  }

  return (
    <div
      role="group"
      aria-label="Kode verifikasi 6 digit"
      className="grid grid-cols-6 gap-2 sm:gap-3"
    >
      {Array.from({ length: 6 }, (_, index) => (
        <input
          key={index}
          ref={(el) => {
            inputsRef.current[index] = el;
          }}
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          maxLength={6}
          autoComplete={index === 0 ? "one-time-code" : "off"}
          aria-label={`Digit ${index + 1} dari 6`}
          aria-invalid={error || undefined}
          aria-describedby={describedBy}
          disabled={disabled}
          value={digits[index] ?? ""}
          onChange={(event) => handleChange(index, event)}
          onKeyDown={(event) => handleKeyDown(index, event)}
          onPaste={(event) => handlePaste(index, event)}
          className={cn(
            "text-ink duration-fast ease-standard focus:border-accent-dark focus:outline-accent-dark focus:ring-accent/45 shadow-e1 h-12 w-full min-w-11 rounded-[10px] border text-center font-mono text-lg font-medium tabular-nums transition-colors focus:ring-2 focus:outline-2 focus:outline-offset-2 sm:h-14",
            error
              ? "border-danger bg-danger-soft/45"
              : "border-control-border bg-surface",
            disabled &&
              "bg-surface-sunk text-ink-3 cursor-not-allowed opacity-60"
          )}
        />
      ))}
    </div>
  );
}
