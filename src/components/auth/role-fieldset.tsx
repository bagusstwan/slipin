"use client";

import { Check } from "lucide-react";
import type { PeranMasuk } from "@/lib/auth";
import { cn } from "@/lib/cn";

const ROLE_OPTIONS = [
  {
    value: "pekerja",
    title: "Pekerja",
    desc: "Kelola rekap pendapatan & laporan (/app)",
  },
  {
    value: "pemberi-pembiayaan",
    title: "Petugas pembiayaan",
    desc: "Tinjau daftar pemohon di portal pembiayaan (/lender)",
  },
] as const;

export function RoleFieldset({
  value,
  onChange,
}: {
  value: PeranMasuk;
  onChange: (next: PeranMasuk) => void;
}) {
  return (
    <fieldset className="space-y-2.5">
      <legend className="text-ink text-sm font-medium">Masuk sebagai</legend>
      <div className="grid grid-cols-1 gap-3">
        {ROLE_OPTIONS.map((option) => {
          const selected = value === option.value;
          return (
            <label
              key={option.value}
              className={cn(
                "duration-fast ease-standard flex min-h-14 cursor-pointer items-center justify-between gap-3 rounded-[14px] border p-4 transition-colors",
                selected
                  ? "border-accent-dark bg-champagne-tint/45 ring-accent/55 shadow-e1 ring-2"
                  : "border-control-border bg-surface hover:border-ink/60"
              )}
            >
              <span className="flex min-w-0 items-start gap-3">
                <input
                  type="radio"
                  name="peran"
                  value={option.value}
                  checked={selected}
                  onChange={() => onChange(option.value)}
                  className="accent-primary mt-0.5 h-5 w-5 shrink-0"
                />
                <span className="min-w-0">
                  <span
                    className={cn(
                      "text-ink block text-sm",
                      selected ? "font-semibold" : "font-medium"
                    )}
                  >
                    {option.title}
                  </span>
                  <span className="text-ink-2 block text-xs">
                    {option.desc}
                  </span>
                </span>
              </span>
              {selected ? (
                <Check
                  aria-hidden="true"
                  size={16}
                  strokeWidth={1.5}
                  className="text-accent-ink shrink-0"
                />
              ) : null}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
