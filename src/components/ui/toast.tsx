"use client";

import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ToastVariant = "neutral" | "success" | "error";

export interface ToastAction {
  label: string;
  href: string;
}

export interface ToastInput {
  title: string;
  description?: string;
  variant?: ToastVariant;
  durationMs?: number;
  action?: ToastAction;
}

export interface ToastItem extends ToastInput {
  id: string;
  variant: ToastVariant;
  durationMs: number;
}

export interface ToastContextValue {
  showToast: (toast: ToastInput) => string;
  dismissToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

const VARIANT_CLASSES: Record<ToastVariant, string> = {
  neutral: "border-border bg-surface text-ink",
  success: "border-success bg-success-soft text-success",
  error: "border-danger bg-danger-soft text-danger",
};

function renderVariantIcon(variant: ToastVariant): ReactNode {
  switch (variant) {
    case "neutral":
      return (
        <Info
          aria-hidden="true"
          size={16}
          strokeWidth={1.5}
          className="text-ink-2"
        />
      );
    case "success":
      return <CheckCircle2 aria-hidden="true" size={16} strokeWidth={1.5} />;
    case "error":
      return <AlertCircle aria-hidden="true" size={16} strokeWidth={1.5} />;
  }
}

interface ToastCardProps {
  item: ToastItem;
  onDismiss: (id: string) => void;
}

function ToastCard({ item, onDismiss }: ToastCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const isPaused = isHovered || isFocused;

  useEffect(() => {
    if (item.durationMs <= 0 || isPaused) {
      return;
    }
    const timer = setTimeout(() => {
      onDismiss(item.id);
    }, item.durationMs);
    return () => clearTimeout(timer);
  }, [isPaused, item.durationMs, item.id, onDismiss]);

  return (
    <div
      data-toast-variant={item.variant}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setIsFocused(false);
        }
      }}
      className={cn(
        "shadow-e2 duration-panel ease-standard pointer-events-auto flex items-start gap-3 rounded-md border px-4 py-3 transition-[opacity,transform] starting:translate-y-2 starting:opacity-0",
        VARIANT_CLASSES[item.variant]
      )}
    >
      <span className="mt-0.5 shrink-0">{renderVariantIcon(item.variant)}</span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium">{item.title}</p>
        {item.description ? (
          <p
            className={cn(
              "mt-0.5 text-xs",
              item.variant === "neutral" ? "text-ink-2" : "text-current"
            )}
          >
            {item.description}
          </p>
        ) : null}
        {item.action ? (
          <div className="mt-1.5">
            <Link
              href={item.action.href}
              onClick={() => onDismiss(item.id)}
              className="inline-flex min-h-6 items-center text-xs font-semibold underline underline-offset-4"
            >
              {item.action.label}
            </Link>
          </div>
        ) : null}
      </div>
      <button
        type="button"
        onClick={() => onDismiss(item.id)}
        aria-label="Tutup notifikasi"
        className="duration-fast ease-standard hover:bg-surface-sunk -my-1.5 -mr-2 inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-md transition-colors"
      >
        <X aria-hidden="true" size={16} strokeWidth={1.5} />
      </button>
    </div>
  );
}

export interface ToastProviderProps {
  children: ReactNode;
}

export function ToastProvider({ children }: ToastProviderProps) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const counterRef = useRef(0);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const showToast = useCallback(
    ({
      title,
      description,
      variant = "neutral",
      durationMs = 4000,
      action,
    }: ToastInput) => {
      counterRef.current += 1;
      const id = `toast-${counterRef.current}`;
      setToasts((prev) => [
        ...prev,
        { id, title, description, variant, durationMs, action },
      ]);
      return id;
    },
    []
  );

  return (
    <ToastContext.Provider value={{ showToast, dismissToast }}>
      {children}
      <div
        role="status"
        aria-live="polite"
        aria-atomic="false"
        aria-label="Notifikasi"
        style={{ bottom: "calc(var(--offset-bawah, 0px) + 1rem)" }}
        className="pointer-events-none fixed inset-x-0 z-50 mx-auto flex w-full max-w-md flex-col gap-2 px-4"
      >
        {toasts.map((item) => (
          <ToastCard key={item.id} item={item} onDismiss={dismissToast} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error("useToast harus dipakai di dalam ToastProvider.");
  }
  return ctx;
}
