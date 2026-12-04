"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { DialogShell } from "./dialog-shell";

export interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  footer?: ReactNode;
  className?: string;
  children: ReactNode;
}

export function Drawer({
  open,
  onClose,
  title,
  description,
  footer,
  className,
  children,
}: DrawerProps) {
  return (
    <DialogShell
      open={open}
      onClose={onClose}
      title={title}
      description={description}
      footer={footer}
      closeLabel="Tutup panel"
      dialogClassName={cn(
        "mx-0 mt-auto mb-0 max-h-[85dvh] w-full max-w-none rounded-t-lg rounded-b-none starting:translate-y-4 sm:my-0 sm:mr-0 sm:ml-auto sm:h-dvh sm:max-h-dvh sm:max-w-md sm:rounded-l-lg sm:rounded-r-none sm:starting:translate-y-0 sm:starting:translate-x-4",
        className
      )}
    >
      {children}
    </DialogShell>
  );
}
