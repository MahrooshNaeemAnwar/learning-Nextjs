# Day 29: Practice Problems

## 🎯 Instructions
Blog app ka Part 1 complete karo. Setup aur basic features implement karo.

---

## Problem 1: Project Setup
**Next.js project setup karo:**

```bash
npx create-next-app@latest blog-app --typescript --tailwind --app --src-dir
cd blog-app
npm install prisma @prisma/client
npx prisma init
```

✅ **Check:** Project setup ho gaya?

---

## Problem 2: Database Schema
**Blog schema design karo:**

```tsx
// prisma/schema.prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model Post {
  id        String   @id @default(cuid())
  title     String
  content   String
  slug      String   @unique
  published Boolean  @default(false)
  category  String?
  tags      String[]
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model Comment {
  id        String   @id @default(cuid())
  content   String
  postId    String
  post      Post     @relation(fields: [postId], references: [id], onDelete: Cascade)
  createdAt DateTime @default(now())
}
```

```bash
npx prisma db push
npx prisma generate
```

✅ **Check:** Schema create ho gaya?

---

## Problem 3: Prisma Client
**Prisma client setup karo:**

```tsx
// lib/prisma.ts
import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };

export const prisma = globalForPrisma.prisma || new PrismaClient();

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
```

✅ **Check:** Prisma client ready hai?

---

## Problem 4: Layout
**Root layout banao:**

```tsx
// app/layout.tsx
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'My Blog',
  description: 'A Next.js blog application',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.className}>
      <body className="bg-gray-50 min-h-screen">
        <nav className="bg-white shadow">
          <div className="max-w-4xl mx-auto px-4 py-4 flex justify-between items-center">
            <a href="/" className="text-2xl font-bold">My Blog</a>
            <div className="flex gap-4">
              <a href="/" className="hover:text-blue-500">Home</a>
              <a href="/posts" className="hover:text-blue-500">Posts</a>
              <a href="/about" className="hover:text-blue-500">About</a>
            </div>
          </div>
        </nav>
        <main className="max-w-4xl mx-auto px-4 py-8">{children}</main>
        <footer className="bg-gray-800 text-white text-center py-4">
          <p>&copy; 2026 My Blog</p>
        </footer>
      </body>
    </html>
  );
}
```

✅ **Check:** Layout ready hai?

---

## Problem 5: Home Page
**Home page banao:**

```tsx
// app/page.tsx
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="text-center py-16">
      <h1 className="text-5xl font-bold mb-6">Welcome to My Blog</h1>
      <p className="text-xl text-gray-600 mb-8">
        Share your thoughts with the world
      </p>
      <Link 
        href="/posts" 
        className="bg-blue-500 text-white px-8 py-3 rounded-lg text-lg hover:bg-blue-600"
      >
        Read Posts
      </Link>
    </div>
  );
}
```

✅ **Check:** Home page dikh raha hai?

---

## Problem 6: Seed Data
**Seed data create karo:**

```tsx
// prisma/seed.ts
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.post.createMany({
    data: [
      {
        title: 'Getting Started with Next.js',
        content: 'Next.js is a powerful React framework...',
        slug: 'getting-started-nextjs',
        published: true,
        category: 'Tutorial',
        tags: ['nextjs', 'react'],
      },
      {
        title: 'Tailwind CSS Tips',
        content: 'Tailwind CSS makes styling easy...',
        slug: 'tailwind-css-tips',
        published: true,
        category: 'CSS',
        tags: ['tailwind', 'css'],
      },
      {
        title: 'Database with Prisma',
        content: 'Prisma is a modern ORM...',
        slug: 'database-prisma',
        published: true,
        category: 'Database',
        tags: ['prisma', 'database'],
      },
    ],
  });
  
  console.log('Seed data created!');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
```

```bash
npx tsx prisma/seed.ts
```

✅ **Check:** Seed data create ho gaya?

---

## Problem 7: Posts List Page
**Posts list page banao:**

```tsx
// app/posts/page.tsx
import Link from 'next/link';
import { prisma } from '@/lib/prisma';

export default async function PostsPage() {
  const posts = await prisma.post.findMany({
    where: { published: true },
    orderBy: { createdAt: 'desc' },
  });
  
  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">All Posts</h1>
      <div className="space-y-6">
        {posts.map(post => (
          <article key={post.id} className="bg-white p-6 rounded-lg shadow">
            <Link href={`/posts/${post.slug}`}>
              <h2 className="text-2xl font-bold hover:text-blue-500 mb-2">{post.title}</h2>
            </Link>
            <p className="text-gray-600 mb-4">{post.content.substring(0, 150)}...</p>
            <div className="flex justify-between items-center text-sm text-gray-500">
              <span>{post.category}</span>
              <span>{new Date(post.createdAt).toLocaleDateString()}</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
```

✅ **Check:** Posts list dikh rahi hai?

---

## Problem 8: Single Post Page
**Single post page banao:**

```tsx
// app/posts/[slug]/page.tsx
import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  
  const post = await prisma.post.findUnique({
    where: { slug },
    include: { comments: true },
  });
  
  if (!post) notFound();
  
  return (
    <article className="bg-white p-8 rounded-lg shadow">
      <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
      <div className="flex gap-2 mb-6">
        <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
          {post.category}
        </span>
        {post.tags.map(tag => (
          <span key={tag} className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm">
            {tag}
          </span>
        ))}
      </div>
      <div className="prose max-w-none mb-8">
        <p className="text-gray-700 whitespace-pre-wrap">{post.content}</p>
      </div>
      <div className="border-t pt-6">
        <h3 className="text-xl font-bold mb-4">Comments ({post.comments.length})</h3>
        {post.comments.map(comment => (
          <div key={comment.id} className="bg-gray-50 p-4 rounded mb-2">
            <p className="text-gray-700">{comment.content}</p>
          </div>
        ))}
      </div>
    </article>
  );
}
```

✅ **Check:** Single post dikh raha hai?

---

## Problem 9: Category Filter
**Category filter implement karo:**

```tsx
// app/posts/page.tsx
import Link from 'next/link';
import { prisma } from '@/lib/prisma';

export default async function PostsPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  
  const posts = await prisma.post.findMany({
    where: {
      published: true,
      ...(category ? { category } : {}),
    },
    orderBy: { createdAt: 'desc' },
  });
  
  const categories = await prisma.post.findMany({
    where: { published: true },
    select: { category: true },
    distinct: ['category'],
  });
  
  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Posts</h1>
      
      <div className="flex gap-2 mb-6">
        <Link href="/posts" className={`px-4 py-2 rounded ${!category ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}>
          All
        </Link>
        {categories.map(cat => (
          <Link 
            key={cat.category} 
            href={`/posts?category=${cat.category}`}
            className={`px-4 py-2 rounded ${category === cat.category ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
          >
            {cat.category}
          </Link>
        ))}
      </div>
      
      <div className="space-y-6">
        {posts.map(post => (
          <article key={post.id} className="bg-white p-6 rounded-lg shadow">
            <Link href={`/posts/${post.slug}`}>
              <h2 className="text-2xl font-bold hover:text-blue-500">{post.title}</h2>
            </Link>
            <p className="text-gray-600 mt-2">{post.content.substring(0, 150)}...</p>
          </article>
        ))}
      </div>
    </div>
  );
}
```

✅ **Check:** Category filter kaam kar raha hai?

---

## Problem 10: Complete Day 29
**Day 29 complete karo:**

Checklist:
- [ ] Project setup
- [ ] Schema design
- [ ] Prisma client
- [ ] Layout
- [ ] Home page
- [ ] Seed data
- [ ] Posts list
- [ ] Single post
- [ ] Category filter
- [ ] All features test kiye

✅ **Check:** Day 29 complete hai?

---

## ✅ Checklist
- [ ] Problem 1: Project setup
- [ ] Problem 2: Database schema
- [ ] Problem 3: Prisma client
- [ ] Problem 4: Layout
- [ ] Problem 5: Home page
- [ ] Problem 6: Seed data
- [ ] Problem 7: Posts list
- [ ] Problem 8: Single post
- [ ] Problem 9: Category filter
- [ ] Problem 10: Complete Day 29
