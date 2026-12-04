"use client";

import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { cn } from "@/lib/cn";
import { PEKERJA_NAV_ITEMS, isNavActive } from "./nav";

const STORAGE_KEY = "slipin:sidebar-collapsed";
let listeners: Array<() => void> = [];

function subscribeCollapsed(callback: () => void): () => void {
  listeners.push(callback);
  const handleStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      callback();
    }
  };
  window.addEventListener("storage", handleStorage);
  return () => {
    listeners = listeners.filter((item) => item !== callback);
    window.removeEventListener("storage", handleStorage);
  };
}

function getCollapsedSnapshot(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "true";
  } catch {
    return false;
  }
}

function getCollapsedServerSnapshot(): boolean {
  return false;
}

function setCollapsedStorage(next: boolean) {
  try {
    window.localStorage.setItem(STORAGE_KEY, String(next));
  } catch {
    // Abaikan jika penyimpanan lokal tidak tersedia
  }
  for (const listener of listeners) {
    listener();
  }
}

export function Sidebar() {
  const pathname = usePathname();
  const collapsed = useSyncExternalStore(
    subscribeCollapsed,
    getCollapsedSnapshot,
    getCollapsedServerSnapshot
  );

  return (
    <aside
      data-collapsed={collapsed ? "true" : "false"}
      className={cn(
        "border-border bg-surface duration-panel ease-standard sticky top-0 hidden h-dvh shrink-0 flex-col border-r transition-[width] motion-reduce:transition-none lg:flex",
        collapsed ? "w-18" : "w-62"
      )}
    >
      <div
        className={cn(
          "border-border flex h-16 items-center border-b px-3",
          collapsed ? "justify-center" : "justify-between px-4"
        )}
      >
        {!collapsed ? (
          <Link
            href="/app"
            className="tracking-heading text-ink rounded-sm font-serif text-xl font-medium"
          >
            Slipin
          </Link>
        ) : null}

        <button
          type="button"
          aria-expanded={!collapsed}
          aria-label={
            collapsed ? "Perluas navigasi samping" : "Ciutkan navigasi samping"
          }
          title={collapsed ? "Perluas menu" : "Ciutkan menu"}
          onClick={() => setCollapsedStorage(!collapsed)}
          className="text-ink-2 duration-fast ease-standard hover:bg-surface-sunk hover:text-ink inline-flex min-h-11 min-w-11 items-center justify-center rounded-md transition-colors"
        >
          {collapsed ? (
            <PanelLeftOpen aria-hidden="true" size={20} strokeWidth={1.5} />
          ) : (
            <PanelLeftClose aria-hidden="true" size={20} strokeWidth={1.5} />
          )}
        </button>
      </div>

      <nav
        aria-label="Navigasi utama"
        className="flex-1 overflow-y-auto px-2 py-4"
      >
        <ul className="space-y-1">
          {PEKERJA_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isNavActive(pathname, item.href);

            return (
              <li key={item.id}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  aria-label={item.label}
                  title={item.label}
                  className={cn(
                    "duration-fast ease-standard flex min-h-11 items-center gap-3 rounded-md px-3 text-sm transition-colors",
                    collapsed && "justify-center px-0",
                    active
                      ? "bg-surface-sunk text-ink font-medium"
                      : "text-ink-2 hover:bg-bg hover:text-ink"
                  )}
                >
                  <Icon
                    aria-hidden="true"
                    size={20}
                    strokeWidth={1.5}
                    className={cn(
                      "shrink-0",
                      active ? "text-primary" : "text-ink-2"
                    )}
                  />
                  <span className={cn("truncate", collapsed && "sr-only")}>
                    {item.label}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
