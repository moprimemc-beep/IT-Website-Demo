import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/motion/Reveal";
import { CTASection } from "@/components/sections/CTASection";
import { BLOG_POSTS } from "@/data/blog";

type Props = {
  params: Promise<{ slug: string }>;
};

const dateFormatter = new Intl.DateTimeFormat("de-DE", { year: "numeric", month: "long", day: "numeric" });

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt, type: "article" },
  };
}

export default async function BlogArticlePage({ params }: Props) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <>
      <div className="grain-grid relative overflow-hidden border-b border-border-soft bg-bg-deep pt-36 pb-16 sm:pt-44 sm:pb-20">
        <Container className="relative max-w-3xl">
          <Reveal>
            <div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 text-sm text-paper-muted hover:text-paper"
              >
                <ArrowLeft aria-hidden className="size-4" />
                Zurück zu Insights
              </Link>
            </div>
            <SectionLabel className="mt-6">{post.category}</SectionLabel>
            <h1 className="mt-4 font-heading text-3xl font-semibold leading-tight text-paper sm:text-4xl">
              {post.title}
            </h1>
            <p className="mt-5 text-sm text-paper-muted">
              {post.author} · {dateFormatter.format(new Date(post.date))} · {post.readingTime}
            </p>
          </Reveal>
        </Container>
      </div>

      <article className="bg-bg-deep py-16">
        <Container className="max-w-3xl">
          <Reveal>
            <div className="space-y-6 text-lg leading-relaxed text-paper-muted">
              {post.content.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
        </Container>
      </article>

      <CTASection
        title="Fragen zu diesem Thema?"
        description="Wir sprechen gerne unverbindlich über Ihre konkrete Ausgangslage."
      />
    </>
  );
}
