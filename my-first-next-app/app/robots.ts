import type { MetadataRoute } from "next";

// Day12: robots.txt — (pehle galti se robot.ts naam se bani thi, ab sahi convention)
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: "/dashboard",
      },
      {
        userAgent: "Googlebot",
        allow: "/",
      },
    ],
    sitemap: "https://mysite.com/sitemap.xml",
  };
}
