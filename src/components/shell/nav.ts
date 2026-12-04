import type { LucideIcon } from "lucide-react";
import {
  Calculator,
  FileText,
  LayoutDashboard,
  ShieldCheck,
  Upload,
  Wallet,
} from "lucide-react";

export interface PekerjaNavItem {
  id: string;
  label: string;
  href: string;
  icon: LucideIcon;
}

export const PEKERJA_NAV_ITEMS: readonly PekerjaNavItem[] = [
  {
    id: "ringkasan",
    label: "Ringkasan",
    href: "/app",
    icon: LayoutDashboard,
  },
  {
    id: "sumber",
    label: "Sumber Data",
    href: "/app/sumber",
    icon: Upload,
  },
  {
    id: "biaya",
    label: "Biaya",
    href: "/app/biaya",
    icon: Wallet,
  },
  {
    id: "simulasi",
    label: "Simulasi",
    href: "/app/simulasi",
    icon: Calculator,
  },
  {
    id: "laporan",
    label: "Laporan",
    href: "/app/laporan",
    icon: FileText,
  },
  {
    id: "privasi",
    label: "Privasi",
    href: "/app/privasi",
    icon: ShieldCheck,
  },
];

function normalizePath(path: string): string {
  if (path.length > 1 && path.endsWith("/")) {
    return path.slice(0, -1);
  }
  return path;
}

export function isNavActive(pathname: string, href: string): boolean {
  const current = normalizePath(pathname);
  const target = normalizePath(href);

  if (target === "/app") {
    return current === "/app";
  }
  return current === target || current.startsWith(`${target}/`);
}

export function judulHalaman(pathname: string): string {
  const matched = PEKERJA_NAV_ITEMS.find((item) =>
    isNavActive(pathname, item.href)
  );
  return matched ? matched.label : "Slipin";
}

export function findNavByQuery(query: string): PekerjaNavItem | undefined {
  const q = query.trim().toLowerCase();
  if (!q) {
    return undefined;
  }
  return PEKERJA_NAV_ITEMS.find(
    (item) =>
      item.label.toLowerCase().includes(q) || item.id.toLowerCase().includes(q)
  );
}
