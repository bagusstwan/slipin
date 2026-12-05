import { Inbox } from "lucide-react";
import type { HTMLAttributes, ReactNode, Ref } from "react";
import { cn } from "@/lib/cn";

export interface EmptyStateProps extends HTMLAttributes<HTMLDivElement> {
  icon?: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
  headingAs?: "h2" | "h3";
  ref?: Ref<HTMLDivElement>;
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  headingAs = "h3",
  className,
  ref,
  ...props
}: EmptyStateProps) {
  const Heading = headingAs;
  return (
    <div
      ref={ref}
      className={cn(
        "border-border bg-surface flex flex-col items-center justify-center rounded-md border px-4 py-12 text-center sm:px-6",
        className
      )}
      {...props}
    >
      <div
        aria-hidden="true"
        className="bg-surface-sunk text-ink-3 flex h-12 w-12 items-center justify-center rounded-md"
      >
        {icon ?? <Inbox size={32} strokeWidth={1.5} />}
      </div>
      <Heading className="text-ink mt-4 text-base font-medium">{title}</Heading>
      <p className="measure text-ink-2 mt-1 text-sm">{description}</p>
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}
