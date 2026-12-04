"use client";

import { Search } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Input, useToast } from "@/components/ui";
import { PEKERJA_CONTOH } from "@/data/pekerja";
import { findNavByQuery, judulHalaman } from "./nav";
import { ProfileMenu } from "./profile-menu";

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { showToast } = useToast();
  const [query, setQuery] = useState("");

  const pageTitle = judulHalaman(pathname);

  function handleSearchSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      return;
    }

    const match = findNavByQuery(trimmed);
    if (match) {
      setQuery("");
      router.push(match.href);
      return;
    }

    showToast({
      variant: "neutral",
      title: "Halaman tidak ditemukan",
      description:
        "Coba ketik Ringkasan, Sumber Data, Biaya, Simulasi, Laporan, atau Privasi.",
    });
  }

  return (
    <header className="border-border bg-surface sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b px-4 sm:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <span className="text-ink-2 shrink-0 font-serif text-base font-medium lg:hidden">
          Slipin
        </span>
        <span
          aria-hidden="true"
          className="bg-border h-4 w-px shrink-0 lg:hidden"
        />
        <h1 className="tracking-heading text-ink truncate text-lg font-medium sm:text-xl">
          {pageTitle}
        </h1>
      </div>

      <div className="flex items-center gap-3">
        <form
          role="search"
          onSubmit={handleSearchSubmit}
          className="hidden sm:block sm:w-64"
        >
          <Input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Cari halaman"
            aria-label="Cari halaman"
            prefix={<Search aria-hidden="true" size={16} strokeWidth={1.5} />}
          />
        </form>

        <ProfileMenu pekerja={PEKERJA_CONTOH} />
      </div>
    </header>
  );
}
