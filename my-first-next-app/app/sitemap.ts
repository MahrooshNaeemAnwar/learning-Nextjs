import type { MetadataRoute } from "next";

// Day12: Sitemap — sab public routes list karo
export default function sitemap(): MetadataRoute.Sitemap {
  const posts = [
    { slug: "hello-world", date: "2026-01-15" },
    { slug: "tailwind-css-tips", date: "2026-01-20" },
    { slug: "nextjs-basics", date: "2026-01-25" },
  ];

  const postUrls = posts.map((post) => ({
    url: `https://mysite.com/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const staticPages = [
    { url: "https://mysite.com", priority: 1, changeFrequency: "yearly" as const },
    { url: "https://mysite.com/about", priority: 0.8, changeFrequency: "monthly" as const },
    { url: "https://mysite.com/services", priority: 0.8, changeFrequency: "monthly" as const },
    { url: "https://mysite.com/blog", priority: 0.9, changeFrequency: "weekly" as const },
    { url: "https://mysite.com/contact", priority: 0.6, changeFrequency: "yearly" as const },
  ];

  return [
    ...staticPages.map((page) => ({
      url: page.url,
      lastModified: new Date(),
      changeFrequency: page.changeFrequency,
      priority: page.priority,
    })),
    ...postUrls,
  ];
}
