import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/motion/Reveal";
import { CTASection } from "@/components/sections/CTASection";
import { getBlogPosts } from "@/data/blog";
import { getDictionary } from "@/dictionaries";
import { localizeHref, getAlternates, resolveLocale } from "@/lib/i18n";
import { SITE } from "@/lib/constants";

type Props = {
  params: Promise<{ lang: string; slug: string }>;
};

export function generateStaticParams() {
  return getBlogPosts("en").map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang: rawLang, slug } = await params;
  const lang = resolveLocale(rawLang);
  const post = getBlogPosts(lang).find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt, type: "article" },
    alternates: getAlternates(`/blog/${slug}`, SITE.url),
  };
}

export default async function BlogArticlePage({ params }: Props) {
  const { lang: rawLang, slug } = await params;
  const lang = resolveLocale(rawLang);
  const dict = getDictionary(lang);
  const post = getBlogPosts(lang).find((p) => p.slug === slug);
  if (!post) notFound();
  const t = dict.pages.blog.article;
  const dateFormatter = new Intl.DateTimeFormat(dict.pages.blog.dateLocale, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <>
      <div className="grain-grid relative overflow-hidden border-b border-border-soft bg-bg-deep pt-36 pb-16 sm:pt-44 sm:pb-20">
        <Container className="relative max-w-3xl">
          <Reveal>
            <div>
              <Link
                href={localizeHref(lang, "/blog")}
                className="inline-flex items-center gap-1.5 text-sm text-paper-muted hover:text-paper"
              >
                <ArrowLeft aria-hidden className="size-4" />
                {t.backLink}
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

      <CTASection lang={lang} dict={dict} title={t.ctaTitle} description={t.ctaDescription} />
    </>
  );
}
