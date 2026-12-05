"use client";

import { ArrowRight, Check } from "lucide-react";
import { useEffect, useRef } from "react";
import { Button } from "@/components/ui";
import type { PlatformId, PlatformInfo } from "@/data/types";
import { cn } from "@/lib/cn";

export interface PlatformPickerProps {
  platforms: readonly PlatformInfo[];
  selected: readonly PlatformId[];
  focusHeading: boolean;
  onHeadingFocused: () => void;
  onToggle: (id: PlatformId) => void;
  onNext: () => void;
}

export function PlatformPicker({
  platforms,
  selected,
  focusHeading,
  onHeadingFocused,
  onToggle,
  onNext,
}: PlatformPickerProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (focusHeading) {
      headingRef.current?.focus();
      onHeadingFocused();
    }
  }, [focusHeading, onHeadingFocused]);

  const canProceed = selected.length > 0;
  const disabledReasonId = "platform-picker-reason";

  return (
    <section aria-labelledby="heading-langkah-1" className="space-y-6">
      <div>
        <h2
          id="heading-langkah-1"
          ref={headingRef}
          tabIndex={-1}
          className="tracking-heading text-ink font-serif text-2xl font-medium outline-none sm:text-3xl"
        >
          Pilih platform pendapatan
        </h2>
        <p className="measure text-ink-2 mt-1 text-sm">
          Pilih satu atau beberapa platform tempat Anda menerima penghasilan.
          Anda akan mengunggah tangkapan layar secara mandiri; Slipin tidak
          terhubung ke akun platform Anda.
        </p>
      </div>

      <fieldset className="space-y-4">
        <legend className="text-ink-2 text-sm font-medium">
          Platform yang ingin diunggah ({selected.length} dipilih)
        </legend>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {platforms.map((platform) => {
            const isChecked = selected.includes(platform.id);
            return (
              <label
                key={platform.id}
                data-test={`platform-card-${platform.id}`}
                className={cn(
                  "duration-fast ease-standard has-[:focus-visible]:outline-primary flex min-h-28 cursor-pointer items-start gap-3 rounded-md border p-4 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2",
                  isChecked
                    ? "border-primary bg-champagne-tint/55 shadow-e1"
                    : "border-control-border bg-surface hover:bg-bg"
                )}
              >
                <span className="relative mt-0.5 flex min-h-6 min-w-6 shrink-0 items-center justify-center">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => onToggle(platform.id)}
                    className="peer sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={cn(
                      "flex h-5 w-5 items-center justify-center rounded-sm border transition-colors",
                      isChecked
                        ? "border-primary bg-primary text-ink-inverse"
                        : "border-control-border bg-surface text-transparent"
                    )}
                  >
                    <Check size={14} strokeWidth={1.5} />
                  </span>
                </span>

                <span className="min-w-0 space-y-1">
                  <span className="text-ink block text-base font-medium">
                    {platform.nama}
                  </span>
                  <span className="text-ink-2 block text-xs leading-relaxed">
                    Foto: {platform.halamanDifoto}
                  </span>
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="flex flex-col items-start gap-2 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <p id={disabledReasonId} className="text-ink-2 text-xs">
          {canProceed
            ? `${selected.length} platform siap untuk langkah unggah tangkapan layar.`
            : "Pilih minimal satu platform untuk melanjutkan."}
        </p>

        <Button
          type="button"
          variant="primary"
          size="md"
          disabled={!canProceed}
          aria-describedby={!canProceed ? disabledReasonId : undefined}
          onClick={onNext}
          data-test="btn-to-step-2"
        >
          <span className="inline-flex items-center gap-2">
            <span>Lanjut ke unggah berkas</span>
            <ArrowRight aria-hidden="true" size={16} strokeWidth={1.5} />
          </span>
        </Button>
      </div>
    </section>
  );
}
