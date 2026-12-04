import { AlertCircle } from "lucide-react";
import { cloneElement, isValidElement, useId } from "react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface FieldControlProps {
  id?: string;
  "aria-describedby"?: string;
  "aria-invalid"?: boolean;
}

export interface FieldProps {
  label: string;
  htmlFor?: string;
  hint?: string;
  error?: string;
  required?: boolean;
  className?: string;
  children: ReactNode | ((controlProps: FieldControlProps) => ReactNode);
}

export function Field({
  label,
  htmlFor,
  hint,
  error,
  required = true,
  className,
  children,
}: FieldProps) {
  const generatedId = useId();
  const controlId = htmlFor ?? generatedId;
  const hintId = hint ? `${controlId}-hint` : undefined;
  const errorId = error ? `${controlId}-error` : undefined;
  const describedBy = [errorId, hintId].filter(Boolean).join(" ") || undefined;

  const controlProps: FieldControlProps = {
    id: controlId,
    "aria-describedby": describedBy,
    "aria-invalid": error ? true : undefined,
  };

  let renderedControl: ReactNode;
  if (typeof children === "function") {
    renderedControl = children(controlProps);
  } else if (isValidElement<FieldControlProps>(children)) {
    const existingDescribedBy = children.props["aria-describedby"];
    const mergedDescribedBy =
      [existingDescribedBy, describedBy].filter(Boolean).join(" ") || undefined;
    renderedControl = cloneElement(children, {
      id: children.props.id ?? controlId,
      "aria-describedby": mergedDescribedBy,
      "aria-invalid":
        children.props["aria-invalid"] ?? (error ? true : undefined),
    });
  } else {
    renderedControl = children;
  }

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={controlId} className="text-ink text-sm font-medium">
        {label}
        {!required ? (
          <span className="text-ink-3 font-normal"> (opsional)</span>
        ) : null}
      </label>

      {renderedControl}

      {error ? (
        <p
          id={errorId}
          role="alert"
          className="text-danger flex items-start gap-1.5 text-xs font-medium"
        >
          <AlertCircle
            aria-hidden="true"
            size={16}
            strokeWidth={1.5}
            className="mt-0.5 shrink-0"
          />
          <span>{error}</span>
        </p>
      ) : null}

      {hint ? (
        <p id={hintId} className="text-ink-3 text-xs">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
