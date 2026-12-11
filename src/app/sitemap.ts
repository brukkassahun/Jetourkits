// Next.js sitemap — auto-generates /sitemap.xml
import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog-posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://jetourkits.com";
  const lastModified = new Date();

  const staticPages = [
    {
      url: base,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 1.0,
    },
    {
      url: `${base}/products`,
      lastModified,
      changeFrequency: "daily" as const,
      priority: 0.9,
    },
    {
      url: `${base}/blog`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      url: `${base}/wholesale`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      url: `${base}/about`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    },
    {
      url: `${base}/contact`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    },
    {
      url: `${base}/faq`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    },
    {
      url: `${base}/legal/shipping`,
      lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    },
    {
      url: `${base}/legal/returns`,
      lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    },
    {
      url: `${base}/legal/privacy`,
      lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    },
    {
      url: `${base}/legal/terms`,
      lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    },
  ];

  // Blog article URLs
  const blogPages = blogPosts.map((post) => ({
    url: `${base}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  // Product-specific URLs (dynamic from Supabase in production)
  const productSlugs = [
    "t2-front-grille-black",
    "t2-rear-bumper-diffuser",
    "t2-roof-rack-aluminum",
    "t2-side-steps-aluminum",
    "t2-hood-vents-carbon",
    "t2-mirror-caps-black",
    "t2-spoiler-roof",
    "t2-door-guards",
    "t2-tail-light-smoked",
    "t2-fog-light-bezel",
    "t2-wheel-arch-trim",
    "t2-rear-spoiler",
  ];

  const productPages = productSlugs.map((slug) => ({
    url: `${base}/products/${slug}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [...staticPages, ...blogPages, ...productPages];
}
