import type { HTMLAttributes, ReactNode, Ref } from "react";
import { cn } from "@/lib/cn";

export type CardHeadingLevel = "h2" | "h3" | "h4";

export interface CardProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "title"
> {
  title?: string;
  description?: string;
  action?: ReactNode;
  as?: CardHeadingLevel;
  children: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export function Card({
  title,
  description,
  action,
  as: Heading = "h2",
  className,
  children,
  ref,
  ...props
}: CardProps) {
  const hasHeader = Boolean(title || description || action);

  return (
    <div
      ref={ref}
      className={cn(
        "border-border bg-surface shadow-e1 rounded-md border p-4 sm:p-6",
        className
      )}
      {...props}
    >
      {hasHeader ? (
        <div className="border-border mb-4 flex flex-wrap items-start justify-between gap-4 border-b pb-4">
          <div className="min-w-0">
            {title ? (
              <Heading className="tracking-heading text-ink text-lg font-medium">
                {title}
              </Heading>
            ) : null}
            {description ? (
              <p className="text-ink-2 mt-1 text-sm">{description}</p>
            ) : null}
          </div>
          {action ? <div className="shrink-0">{action}</div> : null}
        </div>
      ) : null}
      {children}
    </div>
  );
}
