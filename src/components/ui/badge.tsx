import { AlertTriangle, BadgeCheck, Ban, Clock } from "lucide-react";
import type { HTMLAttributes, ReactNode, Ref } from "react";
import type { StatusVerifikasiPemohon } from "@/data/types";
import { cn } from "@/lib/cn";

export type BadgeTone = "neutral" | "success" | "warning" | "danger" | "info";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
  icon?: ReactNode;
  children: ReactNode;
  ref?: Ref<HTMLSpanElement>;
}

const TONE_CLASSES: Record<BadgeTone, string> = {
  neutral: "bg-surface-sunk text-ink-2",
  success: "bg-success-soft text-success",
  warning: "bg-warning-soft text-warning-ink",
  danger: "bg-danger-soft text-danger",
  info: "bg-info-soft text-info",
};

export function Badge({
  tone = "neutral",
  icon,
  className,
  children,
  ref,
  ...props
}: BadgeProps) {
  return (
    <span
      ref={ref}
      className={cn(
        "inline-flex h-6 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium whitespace-nowrap",
        TONE_CLASSES[tone],
        className
      )}
      {...props}
    >
      {icon ? (
        <span aria-hidden="true" className="inline-flex shrink-0 items-center">
          {icon}
        </span>
      ) : null}
      <span>{children}</span>
    </span>
  );
}

export interface StatusBadgeProps extends Omit<
  HTMLAttributes<HTMLSpanElement>,
  "children"
> {
  status: StatusVerifikasiPemohon;
  ref?: Ref<HTMLSpanElement>;
}

const STATUS_CONFIG: Record<
  StatusVerifikasiPemohon,
  { tone: BadgeTone; label: string }
> = {
  Terverifikasi: { tone: "success", label: "Terverifikasi" },
  Menunggu: { tone: "info", label: "Menunggu" },
  "Perlu tinjauan": { tone: "warning", label: "Perlu tinjauan" },
  Dicabut: { tone: "danger", label: "Dicabut" },
};

function renderStatusIcon(status: StatusVerifikasiPemohon): ReactNode {
  switch (status) {
    case "Terverifikasi":
      return <BadgeCheck size={16} strokeWidth={1.5} />;
    case "Menunggu":
      return <Clock size={16} strokeWidth={1.5} />;
    case "Perlu tinjauan":
      return <AlertTriangle size={16} strokeWidth={1.5} />;
    case "Dicabut":
      return <Ban size={16} strokeWidth={1.5} />;
  }
}

export function StatusBadge({ status, ...props }: StatusBadgeProps) {
  const { tone, label } = STATUS_CONFIG[status];
  return (
    <Badge tone={tone} icon={renderStatusIcon(status)} {...props}>
      {label}
    </Badge>
  );
}
