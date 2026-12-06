import type { Metadata } from "next";
import { AppShell } from "@/components/shell";

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
  alternates: null,
};

export default function AppLayout({ children }: LayoutProps<"/app">) {
  return (
    <>
      <style>{`
        :root {
          --offset-bawah: calc(64px + env(safe-area-inset-bottom));
        }
        @media (min-width: 1024px) {
          :root {
            --offset-bawah: 0px;
          }
        }
      `}</style>
      <AppShell>{children}</AppShell>
    </>
  );
}
