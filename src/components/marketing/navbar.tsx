"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { Button } from "@/components/ui";
import { cn } from "@/lib/cn";
import { SlipinMark } from "./brand-mark";

const PUBLIC_NAV_LINKS = [
  { label: "Cara kerja", href: "/#how-it-works" },
  { label: "Untuk pembiayaan", href: "/for-lenders" },
  { label: "Keamanan", href: "/#security" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => {
    function handleScroll() {
      const next = window.scrollY > 12;
      setScrolled((prev) => (prev === next ? prev : next));
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
      menuButtonRef.current?.focus();
    }
  }

  return (
    <header
      ref={containerRef}
      onKeyDown={handleKeyDown}
      data-scrolled={scrolled ? "true" : "false"}
      className="sticky top-0 z-30 bg-transparent"
    >
      {/* Lapisan kaca putih tipis dengan hairline emas saat scroll tanpa melompatkan tata letak */}
      <div
        aria-hidden="true"
        className={cn(
          "border-border bg-surface/80 shadow-e1 duration-panel ease-standard pointer-events-none absolute inset-0 border-b backdrop-blur-md transition-opacity motion-reduce:transition-none",
          scrolled ? "opacity-100" : "opacity-0"
        )}
      >
        <div
          className="luxury-hairline absolute inset-x-0 bottom-0"
          aria-hidden="true"
        />
      </div>

      <div className="relative mx-auto flex h-18 max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-8">
        <Link
          href="/"
          className="tracking-heading text-ink inline-flex min-h-11 items-center gap-2.5 rounded-sm font-serif text-xl font-semibold"
        >
          <SlipinMark />
          <span>Slipin</span>
        </Link>

        <nav
          aria-label="Navigasi publik"
          className="hidden items-center gap-6 md:flex"
        >
          {PUBLIC_NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="link-luxury text-ink-2 duration-fast ease-standard hover:text-ink inline-flex min-h-11 items-center rounded-sm text-sm font-medium transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <Link
            href="/sign-in"
            className="link-luxury text-ink-2 duration-fast ease-standard hover:text-ink inline-flex min-h-11 items-center rounded-sm px-2 text-sm font-medium transition-colors"
          >
            Masuk
          </Link>
          <Button
            href="/sign-in"
            variant="primary"
            size="md"
            className="luxury-btn-gold"
          >
            Coba prototype
          </Button>
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((prev) => !prev)}
          className="border-control-border text-ink duration-fast ease-standard hover:bg-surface-sunk inline-flex min-h-11 items-center gap-2 rounded-md border px-3 text-sm font-medium transition-colors md:hidden"
        >
          {open ? (
            <X aria-hidden="true" size={16} strokeWidth={1.5} />
          ) : (
            <Menu aria-hidden="true" size={16} strokeWidth={1.5} />
          )}
          <span>Menu</span>
        </button>
      </div>

      {open ? (
        <div
          id={menuId}
          className="border-border bg-surface/95 relative border-t px-4 py-4 backdrop-blur-md md:hidden"
        >
          <nav aria-label="Menu seluler" className="flex flex-col gap-1">
            {PUBLIC_NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-ink-2 duration-fast ease-standard hover:bg-bg hover:text-ink flex min-h-11 items-center rounded-md px-3 text-sm font-medium transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="border-border mt-4 flex flex-col gap-2 border-t pt-4">
            <Button
              href="/sign-in"
              variant="secondary"
              size="md"
              onClick={() => setOpen(false)}
              className="w-full"
            >
              Masuk
            </Button>
            <Button
              href="/sign-in"
              variant="primary"
              size="md"
              onClick={() => setOpen(false)}
              className="luxury-btn-gold w-full"
            >
              Coba prototype
            </Button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
