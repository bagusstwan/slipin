"use client";

import { Building2, LogOut, Users } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import { SkipLink } from "@/components/shell/skip-link";
import { cn } from "@/lib/cn";

export interface LenderShellProps {
  lembagaNama: string;
  children: ReactNode;
}

function LenderNavLinks({ active }: { active: boolean }) {
  return (
    <nav
      aria-label="Navigasi portal pembiayaan"
      className="flex flex-wrap items-center gap-1 sm:gap-2"
    >
      <Link
        href="/lender"
        aria-current={active ? "page" : undefined}
        className={cn(
          "duration-fast ease-standard inline-flex min-h-11 items-center gap-2 rounded-md px-3 text-sm font-medium transition-colors",
          active
            ? "bg-champagne-tint text-ink"
            : "text-ink-2 hover:bg-surface-sunk hover:text-ink"
        )}
      >
        <Users
          aria-hidden="true"
          size={16}
          strokeWidth={1.5}
          className="text-accent-ink shrink-0"
        />
        <span>Daftar pemohon</span>
      </Link>

      <Link
        href="/app"
        className="text-ink-2 duration-fast ease-standard hover:bg-surface-sunk hover:text-ink inline-flex min-h-11 items-center rounded-md px-3 text-sm font-medium transition-colors"
      >
        Mode pekerja
      </Link>

      <Link
        href="/sign-in"
        className="text-ink-2 duration-fast ease-standard hover:bg-surface-sunk hover:text-ink inline-flex min-h-11 items-center gap-1.5 rounded-md px-3 text-sm font-medium transition-colors"
      >
        <LogOut aria-hidden="true" size={16} strokeWidth={1.5} />
        <span>Keluar</span>
      </Link>
    </nav>
  );
}

function LenderNavWithPathname() {
  const pathname = usePathname();
  const active = pathname === "/lender" || pathname.startsWith("/lender/");
  return <LenderNavLinks active={active} />;
}

export function LenderShell({ lembagaNama, children }: LenderShellProps) {
  return (
    <div className="bg-bg text-ink flex min-h-dvh flex-col">
      <SkipLink />

      <header className="border-border bg-surface sticky top-0 z-30 border-b">
        <div className="mx-auto flex min-h-16 max-w-[1360px] flex-wrap items-center justify-between gap-3 px-4 py-2 sm:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              href="/lender"
              className="tracking-heading text-ink inline-flex min-h-11 items-center rounded-sm font-serif text-xl font-medium"
            >
              Slipin
            </Link>
            <span aria-hidden="true" className="bg-border h-5 w-px shrink-0" />
            <div className="flex min-w-0 items-center gap-2 text-sm">
              <Building2
                aria-hidden="true"
                size={16}
                strokeWidth={1.5}
                className="text-accent-ink shrink-0"
              />
              <span className="text-ink truncate font-medium">
                {lembagaNama}
              </span>
              <span className="text-ink-3 hidden sm:inline">
                · Portal pembiayaan
              </span>
            </div>
          </div>

          <Suspense fallback={<LenderNavLinks active />}>
            <LenderNavWithPathname />
          </Suspense>
        </div>
      </header>

      <main
        id="konten"
        tabIndex={-1}
        className="mx-auto w-full max-w-[1360px] flex-1 px-4 py-6 outline-none sm:px-8 lg:py-8"
      >
        {children}
      </main>
    </div>
  );
}
