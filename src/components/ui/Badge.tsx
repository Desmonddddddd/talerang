import { cn } from "@/lib/utils";

type BadgeVariant = "amber" | "teal" | "navy" | "outline" | "muted";
type BadgeSize = "sm" | "md";

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  size?: BadgeSize;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  amber: "bg-amber/10 text-amber-dark",
  teal: "bg-teal/10 text-teal-dark",
  navy: "bg-navy/10 text-navy",
  outline: "border border-border text-slate bg-transparent",
  muted: "bg-snow text-slate",
};

const sizeStyles: Record<BadgeSize, string> = {
  sm: "px-2.5 py-0.5 text-[10px]",
  md: "px-3 py-1 text-xs",
};

function Badge({
  children,
  variant = "amber",
  size = "md",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full font-medium uppercase tracking-wide leading-none whitespace-nowrap",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
    >
      {children}
    </span>
  );
}

export { Badge };
export type { BadgeProps, BadgeVariant, BadgeSize };
