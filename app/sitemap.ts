import type { MetadataRoute } from "next";
import { SITE } from "@/lib/constants";
import { BLOG_POSTS } from "@/data/blog";
import { JOBS } from "@/data/jobs";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE.url, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE.url}/leistungen`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE.url}/loesungen`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/referenzen`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/ueber-uns`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE.url}/karriere`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE.url}/blog`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE.url}/kontakt`, changeFrequency: "yearly", priority: 0.6 },
  ];

  const blogRoutes: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${SITE.url}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "yearly",
    priority: 0.5,
  }));

  const jobRoutes: MetadataRoute.Sitemap = JOBS.map((job) => ({
    url: `${SITE.url}/karriere/${job.slug}`,
    changeFrequency: "weekly",
    priority: 0.5,
  }));

  return [...staticRoutes, ...blogRoutes, ...jobRoutes];
}
