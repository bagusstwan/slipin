import Link from "next/link";
import { Loader2 } from "lucide-react";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
  Ref,
} from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "md" | "lg";

interface ButtonBaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  leadingIcon?: ReactNode;
  loading?: boolean;
  disabled?: boolean;
  className?: string;
  children: ReactNode;
}

export interface ButtonAsButtonProps
  extends
    ButtonBaseProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonBaseProps> {
  href?: undefined;
  ref?: Ref<HTMLButtonElement>;
}

export interface ButtonAsLinkProps
  extends
    ButtonBaseProps,
    Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonBaseProps> {
  href: string;
  ref?: Ref<HTMLAnchorElement>;
}

export type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "btn-luxury-sheen bg-primary text-white hover:bg-primary-hover active:bg-primary-hover active:brightness-95",
  secondary:
    "border border-control-border bg-surface text-ink hover:bg-surface-sunk active:bg-border",
  ghost:
    "bg-transparent text-primary hover:bg-primary-soft active:bg-primary-soft active:brightness-95",
  danger: "bg-danger text-white hover:brightness-95 active:brightness-90",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  md: "h-11 px-4 text-sm sm:h-10",
  lg: "h-12 px-5 text-base",
};

export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    leadingIcon,
    loading = false,
    disabled = false,
    className,
    children,
    href,
    ...rest
  } = props;

  const isDisabled = disabled || loading;

  const classes = cn(
    "inline-flex shrink-0 items-center justify-center gap-2 rounded-md font-medium whitespace-nowrap transition-colors duration-fast ease-standard select-none",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    isDisabled && "cursor-not-allowed opacity-60",
    className
  );

  const iconContent = loading ? (
    <Loader2
      aria-hidden="true"
      size={size === "lg" ? 20 : 16}
      strokeWidth={1.5}
      className="shrink-0 animate-spin"
    />
  ) : leadingIcon ? (
    <span aria-hidden="true" className="inline-flex shrink-0 items-center">
      {leadingIcon}
    </span>
  ) : null;

  if (typeof href === "string") {
    const { ref, onClick, tabIndex, ...anchorProps } = rest as Omit<
      ButtonAsLinkProps,
      keyof ButtonBaseProps | "href"
    >;

    if (isDisabled) {
      return (
        <span
          role="link"
          aria-disabled="true"
          aria-busy={loading || undefined}
          className={classes}
          {...anchorProps}
        >
          {iconContent}
          <span>{children}</span>
        </span>
      );
    }

    return (
      <Link
        ref={ref}
        href={href}
        tabIndex={tabIndex}
        onClick={onClick}
        className={classes}
        {...anchorProps}
      >
        {iconContent}
        <span>{children}</span>
      </Link>
    );
  }

  const {
    ref,
    type = "button",
    ...buttonProps
  } = rest as Omit<ButtonAsButtonProps, keyof ButtonBaseProps | "href">;

  return (
    <button
      ref={ref}
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={classes}
      {...buttonProps}
    >
      {iconContent}
      <span>{children}</span>
    </button>
  );
}
