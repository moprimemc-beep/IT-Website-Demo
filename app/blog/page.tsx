import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { PageHeader } from "@/components/sections/PageHeader";
import { CTASection } from "@/components/sections/CTASection";
import { BLOG_POSTS } from "@/data/blog";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Einschätzungen aus der Praxis: Cybersecurity, künstliche Intelligenz, Cloud-Migration, Zero Trust und DevOps.",
};

const dateFormatter = new Intl.DateTimeFormat("de-DE", { year: "numeric", month: "long", day: "numeric" });

export default function BlogPage() {
  return (
    <>
      <PageHeader
        eyebrow="Insights"
        title="Einschätzungen statt Buzzwords."
        description="Kurze, konkrete Beiträge aus unserem Team zu Themen, die uns in Kundenprojekten tatsächlich begegnen."
      />

      <section className="bg-bg-deep py-24">
        <Container>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {BLOG_POSTS.map((post, index) => (
              <Reveal key={post.slug} delay={index * 0.05}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex h-full flex-col rounded-lg border border-border-soft bg-surface/50 p-7 transition-colors hover:border-accent/50"
                >
                  <span className="font-mono text-xs uppercase tracking-[0.15em] text-accent">
                    {post.category}
                  </span>
                  <h2 className="mt-3 font-heading text-lg font-semibold text-paper group-hover:text-accent">
                    {post.title}
                  </h2>
                  <p className="mt-2 flex-1 text-sm text-paper-muted">{post.excerpt}</p>
                  <div className="mt-5 flex items-center justify-between text-xs text-paper-muted">
                    <span>{dateFormatter.format(new Date(post.date))} · {post.readingTime}</span>
                    <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
