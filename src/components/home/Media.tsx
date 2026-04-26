import { mediaPartners } from "@/lib/constants";

export default function Media() {
  return (
    <section className="border-t border-b border-border bg-snow py-16">
      <div className="mx-auto max-w-5xl px-6">
        <p className="mb-10 text-center text-sm font-semibold tracking-widest text-slate uppercase">
          Featured In
        </p>

        {/* Desktop: single row. Mobile: wrap */}
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
          {mediaPartners.map((name, i) => (
            <div key={name} className="flex items-center gap-10">
              <span className="whitespace-nowrap text-lg font-semibold text-slate transition-colors duration-200 hover:text-charcoal">
                {name}
              </span>
              {/* Divider — hide after last item */}
              {i < mediaPartners.length - 1 && (
                <span
                  aria-hidden="true"
                  className="hidden h-5 w-px bg-border lg:block"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
