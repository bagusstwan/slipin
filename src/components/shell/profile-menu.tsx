"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import type { FocusEvent, KeyboardEvent } from "react";
import type { Pekerja } from "@/data/types";
import { cn } from "@/lib/cn";
import { isNavActive } from "./nav";

export interface ProfileMenuProps {
  pekerja: Pekerja;
}

function getInitials(nama: string): string {
  const parts = nama.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) {
    return "SP";
  }
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function ProfileMenu({ pekerja }: ProfileMenuProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) {
      return;
    }

    function handlePointerDown(event: PointerEvent) {
      const target = event.target as Node | null;
      if (target && !containerRef.current?.contains(target)) {
        setOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [open]);

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape" && open) {
      event.preventDefault();
      setOpen(false);
      buttonRef.current?.focus();
    }
  }

  function handleBlur(event: FocusEvent<HTMLDivElement>) {
    const nextFocus = event.relatedTarget as Node | null;
    if (!event.currentTarget.contains(nextFocus)) {
      setOpen(false);
    }
  }

  const initials = getInitials(pekerja.nama);
  const isPrivasiActive = isNavActive(pathname, "/app/privasi");

  return (
    <div
      ref={containerRef}
      className="relative"
      onKeyDown={handleKeyDown}
      onBlur={handleBlur}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={`Menu profil ${pekerja.nama}`}
        onClick={() => setOpen((prev) => !prev)}
        className="border-control-border bg-primary-soft text-primary duration-fast ease-standard hover:bg-surface-sunk inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border px-2 text-sm font-medium transition-colors"
      >
        {initials}
      </button>

      {open ? (
        <div
          id={panelId}
          className="border-border bg-surface shadow-e2 absolute top-full right-0 z-40 mt-2 w-64 rounded-md border p-2"
        >
          <div className="border-border border-b px-3 py-2">
            <p className="text-ink text-sm font-medium">{pekerja.nama}</p>
            <p className="text-ink-2 text-xs">
              {pekerja.peran} · {pekerja.kota}
            </p>
          </div>

          <ul className="mt-1 space-y-1">
            <li>
              <Link
                href="/app/privasi"
                aria-current={isPrivasiActive ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={cn(
                  "duration-fast ease-standard flex min-h-11 items-center rounded-md px-3 text-sm transition-colors",
                  isPrivasiActive
                    ? "bg-surface-sunk text-ink font-medium"
                    : "text-ink-2 hover:bg-bg hover:text-ink"
                )}
              >
                Privasi dan persetujuan
              </Link>
            </li>
            <li>
              <Link
                href="/pembiayaan"
                onClick={() => setOpen(false)}
                className="text-ink-2 duration-fast ease-standard hover:bg-bg hover:text-ink flex min-h-11 items-center rounded-md px-3 text-sm transition-colors"
              >
                Buka portal pembiayaan
              </Link>
            </li>
            <li>
              <Link
                href="/masuk"
                onClick={() => setOpen(false)}
                className="text-ink-2 duration-fast ease-standard hover:bg-bg hover:text-ink flex min-h-11 items-center rounded-md px-3 text-sm transition-colors"
              >
                Keluar
              </Link>
            </li>
          </ul>
        </div>
      ) : null}
    </div>
  );
}
