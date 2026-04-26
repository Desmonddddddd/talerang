import { cn } from "@/lib/utils";

type CardPadding = "none" | "sm" | "md" | "lg";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverable?: boolean;
  padding?: CardPadding;
}

const paddingStyles: Record<CardPadding, string> = {
  none: "",
  sm: "p-4",
  md: "p-6",
  lg: "p-8 lg:p-10",
};

function Card({
  children,
  className,
  hoverable = false,
  padding = "md",
}: CardProps) {
  return (
    <div
      className={cn(
        "bg-white rounded-2xl card-shadow",
        paddingStyles[padding],
        hoverable &&
          "hover:card-shadow-hover hover:-translate-y-1 transition-all duration-300",
        className
      )}
    >
      {children}
    </div>
  );
}

/* ─── Subcomponents ─── */

interface CardSectionProps {
  children: React.ReactNode;
  className?: string;
}

function CardHeader({ children, className }: CardSectionProps) {
  return (
    <div className={cn("px-6 pt-6 pb-0", className)}>
      {children}
    </div>
  );
}

function CardBody({ children, className }: CardSectionProps) {
  return (
    <div className={cn("px-6 py-4", className)}>
      {children}
    </div>
  );
}

function CardFooter({ children, className }: CardSectionProps) {
  return (
    <div
      className={cn(
        "px-6 pb-6 pt-0 border-t border-border mt-2",
        className
      )}
    >
      {children}
    </div>
  );
}

/* ─── Attach subcomponents ─── */

Card.Header = CardHeader;
Card.Body = CardBody;
Card.Footer = CardFooter;

export { Card, CardHeader, CardBody, CardFooter };
export type { CardProps, CardSectionProps, CardPadding };
