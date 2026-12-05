"use client";

import { Upload } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui";
import { cn } from "@/lib/cn";
import { PEKERJA_NAV_ITEMS, isNavActive } from "./nav";

const LEFT_TABS = [PEKERJA_NAV_ITEMS[0], PEKERJA_NAV_ITEMS[2]] as const;
const UPLOAD_TAB = PEKERJA_NAV_ITEMS[1];
const RIGHT_TABS = [PEKERJA_NAV_ITEMS[3], PEKERJA_NAV_ITEMS[4]] as const;

export function TabBar() {
  const pathname = usePathname();
  const isUploadActive = isNavActive(pathname, UPLOAD_TAB.href);

  function renderTabLink(item: (typeof PEKERJA_NAV_ITEMS)[number]) {
    const Icon = item.icon;
    const active = isNavActive(pathname, item.href);
    return (
      <Link
        key={item.id}
        href={item.href}
        aria-current={active ? "page" : undefined}
        className={cn(
          "duration-fast ease-standard inline-flex min-h-11 min-w-11 flex-col items-center justify-center gap-0.5 rounded-md px-1 py-1 text-xs transition-colors",
          active
            ? "bg-champagne-tint text-ink font-medium"
            : "text-ink-2 hover:text-ink"
        )}
      >
        <Icon
          aria-hidden="true"
          size={20}
          strokeWidth={1.5}
          className={active ? "text-accent-ink" : "text-ink-2"}
        />
        <span className="truncate">{item.label}</span>
      </Link>
    );
  }

  return (
    <nav
      aria-label="Navigasi bawah"
      className="border-border bg-surface fixed inset-x-0 bottom-0 z-30 h-[calc(4rem+env(safe-area-inset-bottom))] border-t pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <div className="mx-auto grid h-full max-w-lg grid-cols-[1fr_1fr_1.15fr_1fr_1fr] items-center gap-1 px-2">
        {LEFT_TABS.map(renderTabLink)}

        <div className="flex justify-center">
          <Button
            href={UPLOAD_TAB.href}
            variant="primary"
            size="md"
            aria-current={isUploadActive ? "page" : undefined}
            className="h-12 min-w-11 flex-col gap-0.5 px-3 py-1 text-xs leading-none"
          >
            <Upload aria-hidden="true" size={16} strokeWidth={1.5} />
            <span>Unggah</span>
          </Button>
        </div>

        {RIGHT_TABS.map(renderTabLink)}
      </div>
    </nav>
  );
}
