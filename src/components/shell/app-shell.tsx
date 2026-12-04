import type { ReactNode } from "react";
import { Header } from "./header";
import { Sidebar } from "./sidebar";
import { SkipLink } from "./skip-link";
import { TabBar } from "./tab-bar";

export interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="bg-bg flex min-h-dvh">
      <SkipLink />
      <Sidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header />
        <main
          id="konten"
          tabIndex={-1}
          className="mx-auto w-full max-w-[1360px] flex-1 px-4 pt-6 pb-[calc(5.5rem+env(safe-area-inset-bottom))] outline-none sm:px-8 lg:py-8"
        >
          {children}
        </main>
      </div>

      <TabBar />
    </div>
  );
}
