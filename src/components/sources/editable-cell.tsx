"use client";

import { AlertCircle, Check, Pencil, X } from "lucide-react";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { cn } from "@/lib/cn";

export interface EditableCellProps {
  displayValue: string;
  rawValue: string;
  ariaLabel: string;
  editButtonLabel: string;
  inputType?: "text" | "number";
  align?: "left" | "right";
  validate: (raw: string) => {
    valid: boolean;
    error: string | null;
  };
  onSave: (validRaw: string) => void;
  testId?: string;
}

export function EditableCell({
  displayValue,
  rawValue,
  ariaLabel,
  editButtonLabel,
  inputType = "text",
  align = "left",
  validate,
  onSave,
  testId,
}: EditableCellProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(rawValue);
  const [error, setError] = useState<string | null>(null);
  const errorId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [editing]);

  function openEdit() {
    setDraft(rawValue);
    setError(null);
    setEditing(true);
  }

  function returnFocusToTrigger() {
    requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  }

  function cancelEdit() {
    setEditing(false);
    setError(null);
    setDraft(rawValue);
    returnFocusToTrigger();
  }

  function commitEdit() {
    const check = validate(draft);
    if (!check.valid) {
      setError(check.error);
      inputRef.current?.focus();
      return;
    }
    setEditing(false);
    setError(null);
    onSave(draft.trim());
    returnFocusToTrigger();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter") {
      event.preventDefault();
      commitEdit();
    } else if (event.key === "Escape") {
      event.preventDefault();
      cancelEdit();
    }
  }

  if (!editing) {
    return (
      <button
        ref={triggerRef}
        type="button"
        onClick={openEdit}
        aria-label={editButtonLabel}
        data-test={testId}
        className={cn(
          "text-ink duration-fast ease-standard hover:bg-primary-soft inline-flex min-h-11 items-center gap-1.5 rounded-sm px-2 py-1 text-sm transition-colors",
          align === "right" && "ml-auto font-mono tabular-nums"
        )}
      >
        <span>{displayValue}</span>
        <Pencil
          aria-hidden="true"
          size={14}
          strokeWidth={1.5}
          className="text-ink-3 shrink-0"
        />
      </button>
    );
  }

  return (
    <div className={cn("space-y-1 py-1", align === "right" && "text-left")}>
      <div className="flex items-center gap-1.5">
        <input
          ref={inputRef}
          type={inputType}
          inputMode={inputType === "number" ? "numeric" : undefined}
          value={draft}
          onChange={(event) => {
            setDraft(event.target.value);
            if (error) {
              setError(null);
            }
          }}
          onKeyDown={handleKeyDown}
          aria-label={ariaLabel}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={error ? errorId : undefined}
          data-test={testId ? `${testId}-input` : undefined}
          className={cn(
            "bg-surface text-ink min-h-11 w-32 rounded-sm border px-2.5 font-mono text-sm tabular-nums",
            error ? "border-danger" : "border-control-border"
          )}
        />
        <button
          type="button"
          onClick={commitEdit}
          aria-label="Simpan perubahan"
          data-test={testId ? `${testId}-save` : undefined}
          className="border-control-border bg-primary text-ink-inverse hover:bg-primary-hover inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm border transition-colors"
        >
          <Check aria-hidden="true" size={16} strokeWidth={1.5} />
        </button>
        <button
          type="button"
          onClick={cancelEdit}
          aria-label="Batal ubah"
          data-test={testId ? `${testId}-cancel` : undefined}
          className="border-control-border bg-surface text-ink-2 hover:bg-primary-soft hover:text-ink inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm border transition-colors"
        >
          <X aria-hidden="true" size={16} strokeWidth={1.5} />
        </button>
      </div>

      {error ? (
        <p
          id={errorId}
          role="alert"
          data-test={testId ? `${testId}-error` : undefined}
          className="text-danger flex max-w-60 items-start gap-1 text-xs font-medium whitespace-normal"
        >
          <AlertCircle
            aria-hidden="true"
            size={14}
            strokeWidth={1.5}
            className="mt-0.5 shrink-0"
          />
          <span>{error}</span>
        </p>
      ) : null}
    </div>
  );
}
