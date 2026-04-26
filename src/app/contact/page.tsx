import type { Metadata } from "next";
import {
  Mail,
  Phone,
  MessageCircle,
  ExternalLink,
  Clock,
  MapPin,
} from "lucide-react";
import { contactInfo } from "@/lib/constants";
import { ContactForm } from "@/components/contact/ContactForm";
import { FAQ } from "@/components/contact/FAQ";

/* ── Metadata ── */

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Talerang. Apply for programs, explore partnerships, or ask questions about our work-readiness platform.",
};

/* ── Social links config ── */

const socialLinks = [
  { label: "LinkedIn", href: contactInfo.social.linkedin },
  { label: "Instagram", href: contactInfo.social.instagram },
  { label: "Twitter", href: contactInfo.social.twitter },
  { label: "YouTube", href: contactInfo.social.youtube },
  { label: "Facebook", href: contactInfo.social.facebook },
];

/* ── Page ── */

export default function ContactPage() {
  return (
    <main>
      {/* ── 1 · Hero ── */}
      <section className="bg-gradient-navy py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <span className="mb-4 inline-block rounded-full bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-white/80">
            Contact
          </span>
          <h1 className="font-heading text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Get In Touch
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/60 sm:text-lg">
            Have questions about our programs? Want to explore a partnership?
            We&apos;d love to hear from you.
          </p>
        </div>
      </section>

      {/* ── 2 · Contact Section ── */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-5 lg:gap-14">
          {/* Left — Form */}
          <div className="lg:col-span-3">
            <ContactForm />
          </div>

          {/* Right — Info Card */}
          <div className="lg:col-span-2">
            <div className="sticky top-8 space-y-8 rounded-2xl bg-navy-light p-8 text-white sm:p-10">
              <div>
                <h2 className="font-heading text-xl font-bold">
                  Contact Information
                </h2>
                <p className="mt-1 text-sm text-white/50">
                  Reach out through any of these channels.
                </p>
              </div>

              {/* Channels */}
              <div className="space-y-5">
                {/* Email */}
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="group flex items-start gap-4 rounded-xl p-3 transition-colors hover:bg-white/5"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber/15">
                    <Mail className="h-5 w-5 text-amber" />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-white/50">
                      Email
                    </p>
                    <p className="text-sm font-medium text-white group-hover:text-amber transition-colors">
                      {contactInfo.email}
                    </p>
                  </div>
                </a>

                {/* Phone */}
                <a
                  href={`tel:${contactInfo.phone.replace(/\s/g, "")}`}
                  className="group flex items-start gap-4 rounded-xl p-3 transition-colors hover:bg-white/5"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal/15">
                    <Phone className="h-5 w-5 text-teal" />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-white/50">
                      Phone
                    </p>
                    <p className="text-sm font-medium text-white group-hover:text-teal transition-colors">
                      {contactInfo.phone}
                    </p>
                  </div>
                </a>

                {/* WhatsApp */}
                <a
                  href={`https://wa.me/${contactInfo.whatsapp.replace(/[+\s]/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4 rounded-xl p-3 transition-colors hover:bg-white/5"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-green-500/15">
                    <MessageCircle className="h-5 w-5 text-green-400" />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-white/50">
                      WhatsApp
                    </p>
                    <p className="text-sm font-medium text-white group-hover:text-green-400 transition-colors">
                      {contactInfo.whatsapp}
                    </p>
                  </div>
                </a>
              </div>

              {/* Divider */}
              <div className="h-px bg-white/10" />

              {/* Social */}
              <div>
                <p className="mb-3 text-xs font-medium uppercase tracking-wide text-white/50">
                  Follow Us
                </p>
                <div className="flex flex-wrap gap-2">
                  {socialLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Follow Talerang on ${link.label}`}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-white/5 px-3 py-2 text-xs font-medium text-white/60 transition-all hover:bg-amber/15 hover:text-amber"
                    >
                      <ExternalLink className="h-3 w-3" />
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>

              {/* Response time */}
              <div className="flex items-center gap-2 rounded-xl bg-white/5 px-4 py-3">
                <Clock className="h-4 w-4 shrink-0 text-amber" />
                <p className="text-xs text-white/60">
                  We typically respond within 24 hours
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3 · FAQ ── */}
      <FAQ />

      {/* ── 4 · Location ── */}
      <section className="border-t border-border bg-white py-12">
        <div className="mx-auto flex max-w-6xl items-center justify-center gap-3 px-6 text-center">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-navy/5">
            <MapPin className="h-5 w-5 text-navy" />
          </div>
          <div className="text-left">
            <p className="text-sm font-medium text-charcoal">
              Based in India
            </p>
            <p className="text-xs text-slate">
              Serving students and corporates nationwide
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
