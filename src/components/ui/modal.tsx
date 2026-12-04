"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { DialogShell } from "./dialog-shell";

export type ModalSize = "sm" | "md" | "lg";

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  footer?: ReactNode;
  size?: ModalSize;
  className?: string;
  children: ReactNode;
}

const SIZE_CLASSES: Record<ModalSize, string> = {
  sm: "max-w-md",
  md: "max-w-lg",
  lg: "max-w-2xl",
};

export function Modal({
  open,
  onClose,
  title,
  description,
  footer,
  size = "md",
  className,
  children,
}: ModalProps) {
  return (
    <DialogShell
      open={open}
      onClose={onClose}
      title={title}
      description={description}
      footer={footer}
      closeLabel="Tutup modal"
      dialogClassName={cn(
        "m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] rounded-lg starting:translate-y-2",
        SIZE_CLASSES[size],
        className
      )}
    >
      {children}
    </DialogShell>
  );
}
