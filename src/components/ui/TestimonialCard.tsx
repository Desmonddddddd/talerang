import { cn } from "@/lib/utils";
import { Badge } from "./Badge";

type TestimonialType = "student" | "corporate" | "academic";

interface TestimonialCardProps {
  quote: string;
  name: string;
  role: string;
  company: string;
  type: TestimonialType;
  className?: string;
}

const typeConfig: Record<
  TestimonialType,
  { label: string; variant: "amber" | "teal" | "navy" }
> = {
  student: { label: "Student", variant: "amber" },
  corporate: { label: "Corporate", variant: "teal" },
  academic: { label: "Academic", variant: "navy" },
};

function TestimonialCard({
  quote,
  name,
  role,
  company,
  type,
  className,
}: TestimonialCardProps) {
  const { label, variant } = typeConfig[type];

  return (
    <div
      className={cn(
        "relative bg-white rounded-2xl card-shadow p-8 lg:p-10 overflow-hidden flex flex-col h-full",
        className
      )}
    >
      {/* Decorative quote mark */}
      <span
        className="absolute -top-2 left-6 text-[120px] leading-none font-heading text-amber/20 select-none pointer-events-none"
        aria-hidden="true"
      >
        &ldquo;
      </span>

      {/* Type badge */}
      <div className="relative z-10 mb-4">
        <Badge variant={variant} size="sm">
          {label}
        </Badge>
      </div>

      {/* Quote */}
      <blockquote className="relative z-10 flex-1">
        <p className="text-charcoal text-base leading-relaxed">
          {quote}
        </p>
      </blockquote>

      {/* Divider */}
      <div className="relative z-10 my-6 h-px w-full bg-border" />

      {/* Attribution */}
      <div className="relative z-10">
        <p className="font-semibold text-charcoal text-sm">{name}</p>
        <p className="text-slate text-sm mt-0.5">
          {role}
          <span className="mx-1.5 text-border">&middot;</span>
          {company}
        </p>
      </div>
    </div>
  );
}

export { TestimonialCard };
export type { TestimonialCardProps, TestimonialType };
