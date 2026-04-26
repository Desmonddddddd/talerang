import { corporatePartners } from "@/lib/constants";

export default function Partners() {
  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section header */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="mb-4 inline-flex items-center rounded-full border border-navy/10 bg-navy/5 px-4 py-1.5 text-sm font-medium text-navy">
            Our Network
          </span>
          <h2 className="font-heading mt-4 text-3xl font-bold tracking-tight text-charcoal sm:text-4xl lg:text-5xl">
            400+ Corporate Partners
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-slate">
            From Fortune 500 giants to innovative startups, our partners trust
            Talerang graduates to deliver from day one.
          </p>
        </div>

        {/* Partner grid */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {corporatePartners.map((name) => (
            <div
              key={name}
              className="flex items-center justify-center rounded-xl border border-border bg-snow px-4 py-5 text-center text-sm font-semibold text-charcoal/80 transition-all duration-200 hover:border-amber/40 hover:bg-amber/[0.03] hover:text-charcoal"
            >
              {name}
            </div>
          ))}
        </div>

        {/* "and more" */}
        <p className="mt-8 text-center text-sm text-slate">
          &hellip; and 390+ more leading companies across India
        </p>
      </div>
    </section>
  );
}
