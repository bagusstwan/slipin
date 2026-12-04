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
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ToastVariant = "neutral" | "success" | "error";

export interface ToastInput {
  title: string;
  description?: string;
  variant?: ToastVariant;
  durationMs?: number;
}

export interface ToastItem extends ToastInput {
  id: string;
  variant: ToastVariant;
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

export interface ToastProviderProps {
  children: ReactNode;
}

export function ToastProvider({ children }: ToastProviderProps) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const counterRef = useRef(0);
  const timersRef = useRef<Map<string, ReturnType<typeof setTimeout>>>(
    new Map()
  );

  const dismissToast = useCallback((id: string) => {
    const timer = timersRef.current.get(id);
    if (timer) {
      clearTimeout(timer);
      timersRef.current.delete(id);
    }
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const showToast = useCallback(
    ({
      title,
      description,
      variant = "neutral",
      durationMs = 4000,
    }: ToastInput) => {
      counterRef.current += 1;
      const id = `toast-${counterRef.current}`;
      setToasts((prev) => [...prev, { id, title, description, variant }]);

      if (durationMs > 0) {
        const timer = setTimeout(() => {
          timersRef.current.delete(id);
          setToasts((prev) => prev.filter((item) => item.id !== id));
        }, durationMs);
        timersRef.current.set(id, timer);
      }

      return id;
    },
    []
  );

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      for (const timer of timers.values()) {
        clearTimeout(timer);
      }
      timers.clear();
    };
  }, []);

  return (
    <ToastContext.Provider value={{ showToast, dismissToast }}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 mx-auto flex w-full max-w-md flex-col gap-2 px-4">
        {toasts.map((item) => (
          <div
            key={item.id}
            role="status"
            aria-live="polite"
            data-toast-variant={item.variant}
            className={cn(
              "shadow-e2 duration-panel ease-standard pointer-events-auto flex items-start gap-3 rounded-md border px-4 py-3 transition-[opacity,transform] starting:translate-y-2 starting:opacity-0",
              VARIANT_CLASSES[item.variant]
            )}
          >
            <span className="mt-0.5 shrink-0">
              {renderVariantIcon(item.variant)}
            </span>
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
            </div>
            <button
              type="button"
              onClick={() => dismissToast(item.id)}
              aria-label="Tutup notifikasi"
              className="duration-fast ease-standard hover:bg-surface-sunk -my-1.5 -mr-2 inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-md transition-colors"
            >
              <X aria-hidden="true" size={16} strokeWidth={1.5} />
            </button>
          </div>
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
