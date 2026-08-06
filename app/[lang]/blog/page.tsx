import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { PageHeader } from "@/components/sections/PageHeader";
import { CTASection } from "@/components/sections/CTASection";
import { getBlogPosts } from "@/data/blog";
import { getDictionary } from "@/dictionaries";
import { localizeHref, getAlternates, resolveLocale } from "@/lib/i18n";
import { SITE } from "@/lib/constants";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = resolveLocale((await params).lang);
  const dict = getDictionary(lang);
  return {
    title: dict.pages.blog.metaTitle,
    description: dict.pages.blog.metaDescription,
    alternates: getAlternates("/blog", SITE.url),
  };
}

export default async function BlogPage({ params }: Props) {
  const lang = resolveLocale((await params).lang);
  const dict = getDictionary(lang);
  const posts = getBlogPosts(lang);
  const t = dict.pages.blog;
  const dateFormatter = new Intl.DateTimeFormat(t.dateLocale, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <>
      <PageHeader eyebrow={t.eyebrow} title={t.title} description={t.description} />

      <section className="bg-bg-deep py-24">
        <Container>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, index) => (
              <Reveal key={post.slug} delay={index * 0.05}>
                <Link
                  href={localizeHref(lang, `/blog/${post.slug}`)}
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

      <CTASection lang={lang} dict={dict} />
    </>
  );
}
