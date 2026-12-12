// Day05: Blog data — listing, dynamic route aur sitemap sab isi se share karte hain
export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  content: string;
};

export const posts: Post[] = [
  {
    slug: "hello-world",
    title: "Hello World",
    excerpt: "Ye mera pehla blog post hai Next.js ke saath.",
    date: "2026-01-15",
    content:
      "Next.js seekhna shuru karne ka pehla kadam hota hai ek simple page banana. Is post mein maine project setup, Tailwind CSS integration aur pehla page banaya. App Router mein har folder ek route segment hai — app/page.tsx hi home page hai.",
  },
  {
    slug: "tailwind-css-tips",
    title: "Tailwind CSS Tips",
    excerpt: "Tailwind CSS use karne ke practical tips aur tricks.",
    date: "2026-01-20",
    content:
      "Tailwind utility-first CSS deta hai. Responsive design ke liye sm:, md:, lg: prefixes use karo. Hover states, shadows aur gradients sab kuch classes mein mil jate hain. Sabse zaroori tip: consistent spacing scale (p-4, p-6, p-8) use karo taaki design clean rahe.",
  },
  {
    slug: "nextjs-basics",
    title: "Next.js Basics",
    excerpt: "Next.js seekhne ki shuruaat — routing aur components.",
    date: "2026-01-25",
    content:
      "Next.js App Router mein file-system routing milti hai. pages (page.tsx) routes banate hain, layouts share UI provide karte hain, aur loading/error/not-found special files se UX improve hoti hai. Server Components default hote hain — interactivity ke liye 'use client' lagao.",
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}
