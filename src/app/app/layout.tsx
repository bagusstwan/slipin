import { AppShell } from "@/components/shell";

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
