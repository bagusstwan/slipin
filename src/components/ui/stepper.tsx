import { Check } from "lucide-react";
import type { HTMLAttributes, Ref } from "react";
import { cn } from "@/lib/cn";

export interface StepperStep {
  id?: string;
  label: string;
}

export interface StepperProps extends HTMLAttributes<HTMLElement> {
  steps: readonly StepperStep[];
  currentStep: number;
  label?: string;
  ref?: Ref<HTMLElement>;
}

export function Stepper({
  steps,
  currentStep,
  label = "Tahapan proses",
  className,
  ref,
  ...props
}: StepperProps) {
  const total = steps.length;
  const activeStep =
    total === 0 ? 0 : Math.min(Math.max(Math.trunc(currentStep), 1), total);
  const activeItem = activeStep > 0 ? steps[activeStep - 1] : undefined;

  return (
    <nav
      ref={ref}
      aria-label={label}
      className={cn("w-full", className)}
      {...props}
    >
      {activeItem ? (
        <div className="border-border bg-surface shadow-e1 flex items-center justify-between gap-3 rounded-md border px-4 py-3 sm:hidden">
          <div className="min-w-0">
            <p className="text-ink-3 text-xs font-medium tabular-nums">
              Langkah {activeStep} dari {total}
            </p>
            <p className="text-ink mt-0.5 truncate text-sm font-medium">
              {activeItem.label}
            </p>
          </div>
          <span className="bg-primary-soft text-primary shrink-0 rounded-lg px-2.5 py-1 font-mono text-xs font-medium tabular-nums">
            {activeStep}/{total}
          </span>
        </div>
      ) : null}

      <ol className="hidden items-center gap-4 sm:flex">
        {steps.map((step, index) => {
          const stepNumber = index + 1;
          const isCompleted = stepNumber < activeStep;
          const isCurrent = stepNumber === activeStep;
          const statusText = isCompleted
            ? "Selesai"
            : isCurrent
              ? "Aktif"
              : "Berikutnya";

          return (
            <li
              key={step.id ?? `${stepNumber}-${step.label}`}
              aria-current={isCurrent ? "step" : undefined}
              className="flex min-w-0 flex-1 items-center gap-3"
            >
              <span
                aria-hidden="true"
                className={cn(
                  "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-medium tabular-nums",
                  isCompleted && "bg-primary text-white",
                  isCurrent &&
                    "border-primary bg-primary-soft text-primary border-2",
                  !isCompleted &&
                    !isCurrent &&
                    "border-control-border bg-surface text-ink-2 border"
                )}
              >
                {isCompleted ? (
                  <Check size={16} strokeWidth={1.5} />
                ) : (
                  stepNumber
                )}
              </span>

              <div className="min-w-0">
                <p
                  className={cn(
                    "truncate text-sm font-medium",
                    isCompleted || isCurrent ? "text-ink" : "text-ink-2"
                  )}
                >
                  {step.label}
                </p>
                <p
                  className={cn(
                    "text-xs font-medium",
                    isCompleted
                      ? "text-primary"
                      : isCurrent
                        ? "text-ink-2"
                        : "text-ink-3"
                  )}
                >
                  {statusText}
                </p>
              </div>

              {stepNumber < total ? (
                <span
                  aria-hidden="true"
                  className={cn(
                    "h-px flex-1",
                    isCompleted ? "bg-primary" : "bg-border"
                  )}
                />
              ) : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
