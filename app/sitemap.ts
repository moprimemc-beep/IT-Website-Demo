import type { MetadataRoute } from "next";
import { SITE } from "@/lib/constants";
import { getBlogPosts } from "@/data/blog";
import { getJobs } from "@/data/jobs";
import { LOCALES, localizeHref } from "@/lib/i18n";

const STATIC_PATHS: { path: string; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"]; priority: number }[] = [
  { path: "/", changeFrequency: "monthly", priority: 1 },
  { path: "/leistungen", changeFrequency: "monthly", priority: 0.9 },
  { path: "/loesungen", changeFrequency: "monthly", priority: 0.8 },
  { path: "/referenzen", changeFrequency: "monthly", priority: 0.8 },
  { path: "/ueber-uns", changeFrequency: "monthly", priority: 0.7 },
  { path: "/karriere", changeFrequency: "weekly", priority: 0.7 },
  { path: "/blog", changeFrequency: "weekly", priority: 0.7 },
  { path: "/kontakt", changeFrequency: "yearly", priority: 0.6 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of LOCALES) {
    for (const { path, changeFrequency, priority } of STATIC_PATHS) {
      entries.push({
        url: `${SITE.url}${localizeHref(locale, path)}`,
        changeFrequency,
        priority,
      });
    }

    for (const post of getBlogPosts(locale)) {
      entries.push({
        url: `${SITE.url}${localizeHref(locale, `/blog/${post.slug}`)}`,
        lastModified: new Date(post.date),
        changeFrequency: "yearly",
        priority: 0.5,
      });
    }

    for (const job of getJobs(locale)) {
      entries.push({
        url: `${SITE.url}${localizeHref(locale, `/karriere/${job.slug}`)}`,
        changeFrequency: "weekly",
        priority: 0.5,
      });
    }
  }

  return entries;
}
