import type { Metadata } from "next";
import { BookOpen, Calendar, Clock, ExternalLink, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { contactInfo } from "@/lib/constants";

/* ── Metadata ── */

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Insights on career readiness, work skills, and professional development from the Talerang team.",
};

/* ── Blog post data ── */

interface BlogPost {
  title: string;
  excerpt: string;
  category: string;
  categoryVariant: "amber" | "teal" | "navy";
  date: string;
  readTime: string;
}

const posts: BlogPost[] = [
  {
    title: "5 Skills Every Graduate Needs in 2025",
    excerpt:
      "The job market is evolving fast. Here are the critical skills that set apart work-ready graduates from the rest of the pack.",
    category: "Career Tips",
    categoryVariant: "amber",
    date: "Mar 15, 2025",
    readTime: "5 min read",
  },
  {
    title: "How Harvard Case Studies Build Real-World Leaders",
    excerpt:
      "Discover why Fortune 500 companies swear by the case study method — and how Talerang brings it to Indian classrooms.",
    category: "Industry Insights",
    categoryVariant: "navy",
    date: "Feb 28, 2025",
    readTime: "7 min read",
  },
  {
    title: "From Intern to Full-Time: Meghna's Journey at Deutsche Bank",
    excerpt:
      "How one Talerang graduate turned a six-month internship into a full-time analyst role at one of the world's top banks.",
    category: "Student Stories",
    categoryVariant: "teal",
    date: "Feb 10, 2025",
    readTime: "4 min read",
  },
  {
    title: "Why Soft Skills Are the New Hard Skills",
    excerpt:
      "Communication, teamwork, and adaptability aren't nice-to-haves anymore — they're the skills employers rank highest.",
    category: "Career Tips",
    categoryVariant: "amber",
    date: "Jan 22, 2025",
    readTime: "6 min read",
  },
  {
    title: "Inside the Model Career Competition: A Student's Perspective",
    excerpt:
      "A first-hand account of what it's like to solve real business challenges in a corporate boardroom simulation at age 16.",
    category: "Student Stories",
    categoryVariant: "teal",
    date: "Jan 8, 2025",
    readTime: "5 min read",
  },
  {
    title: "The Future of Work-Readiness in India",
    excerpt:
      "India produces 10 million graduates annually, but less than half are employable. Here's how the ecosystem is changing.",
    category: "Industry Insights",
    categoryVariant: "navy",
    date: "Dec 18, 2024",
    readTime: "8 min read",
  },
];

/* ── Page ── */

export default function BlogPage() {
  return (
    <main>
      {/* ── 1 · Hero ── */}
      <section className="bg-gradient-navy py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <span className="mb-4 inline-block rounded-full bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-white/80">
            Blog
          </span>
          <h1 className="font-heading text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Our Blog
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/60 sm:text-lg">
            Insights on career readiness and professional development from the
            Talerang team.
          </p>
        </div>
      </section>

      {/* ── 2 · Blog Grid ── */}
      <section className="bg-snow py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, idx) => (
              <article
                key={idx}
                className="group overflow-hidden rounded-2xl bg-white card-shadow transition-all duration-300 hover:-translate-y-1 hover:card-shadow-hover"
              >
                {/* Image placeholder */}
                <div className="flex h-48 items-center justify-center bg-navy-light">
                  <BookOpen className="h-10 w-10 text-white/20" />
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Category */}
                  <Badge variant={post.categoryVariant} size="sm">
                    {post.category}
                  </Badge>

                  {/* Title */}
                  <h2 className="mt-3 font-heading text-lg font-bold leading-snug text-charcoal line-clamp-2">
                    {post.title}
                  </h2>

                  {/* Excerpt */}
                  <p className="mt-2 text-sm leading-relaxed text-slate line-clamp-2">
                    {post.excerpt}
                  </p>

                  {/* Meta */}
                  <div className="mt-4 flex items-center gap-4 border-t border-border pt-4 text-xs text-slate-light">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {post.date}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {post.readTime}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3 · CTA ── */}
      <section className="border-t border-border bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-2xl px-6 text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-amber-dark">
            Stay Updated
          </p>
          <h2 className="mt-3 font-heading text-2xl font-bold text-charcoal sm:text-3xl">
            More articles coming soon
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate">
            Follow us on LinkedIn for the latest insights on career readiness,
            student success stories, and industry perspectives.
          </p>
          <a
            href={contactInfo.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-6 inline-flex items-center gap-2 rounded-xl bg-[#0A66C2] px-6 py-3 text-sm font-medium text-white shadow-md transition-all hover:brightness-110 hover:shadow-lg"
          >
            <ExternalLink className="h-4 w-4" />
            Follow on LinkedIn
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      </section>
    </main>
  );
}
