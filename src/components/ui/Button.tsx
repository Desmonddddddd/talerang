"use client";

import { forwardRef } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import Link from "next/link";
import { Loader2, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost" | "outline";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonBaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: LucideIcon;
  loading?: boolean;
  href?: string;
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
}

type ButtonAsButton = ButtonBaseProps &
  Omit<HTMLMotionProps<"button">, keyof ButtonBaseProps>;

type ButtonAsLink = ButtonBaseProps &
  Omit<React.ComponentProps<typeof Link>, keyof ButtonBaseProps | "ref">;

type ButtonProps = ButtonAsButton | ButtonAsLink;

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-amber text-white shadow-md hover:opacity-90 active:opacity-95",
  secondary:
    "bg-navy text-white hover:bg-navy-light active:bg-navy-dark",
  outline:
    "border-2 border-navy text-navy bg-transparent hover:bg-navy/5 active:bg-navy/10",
  ghost:
    "text-navy bg-transparent hover:bg-navy/5 active:bg-navy/10",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm gap-1.5 rounded-lg",
  md: "px-6 py-2.5 text-sm gap-2 rounded-xl",
  lg: "px-8 py-3.5 text-base gap-2.5 rounded-xl",
};

const iconSizes: Record<ButtonSize, number> = {
  sm: 14,
  md: 16,
  lg: 18,
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      icon: Icon,
      loading = false,
      disabled = false,
      href,
      children,
      className,
      ...rest
    },
    ref
  ) => {
    const isDisabled = disabled || loading;

    const classes = cn(
      "inline-flex items-center justify-center font-medium transition-colors duration-200",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-2",
      "select-none cursor-pointer",
      variantStyles[variant],
      sizeStyles[size],
      isDisabled && "pointer-events-none opacity-50 cursor-not-allowed",
      className
    );

    const content = (
      <>
        {loading ? (
          <Loader2
            size={iconSizes[size]}
            className="animate-spin shrink-0"
          />
        ) : Icon ? (
          <Icon size={iconSizes[size]} className="shrink-0" />
        ) : null}
        <span>{children}</span>
      </>
    );

    if (href && !isDisabled) {
      return (
        <Link href={href} className={classes} {...(rest as Omit<React.ComponentProps<typeof Link>, "href" | "className" | "ref">)}>
          {content}
        </Link>
      );
    }

    return (
      <motion.button
        ref={ref}
        className={classes}
        disabled={isDisabled}
        whileTap={isDisabled ? undefined : { scale: 0.97 }}
        {...(rest as Omit<HTMLMotionProps<"button">, "ref" | "className" | "disabled">)}
      >
        {content}
      </motion.button>
    );
  }
);

Button.displayName = "Button";

export { Button };
export type { ButtonProps, ButtonVariant, ButtonSize };
