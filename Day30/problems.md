# Day 30: Practice Problems

## 🎯 Instructions
Blog app complete karo. Final features aur deployment karo.

---

## Problem 1: Add Comments
**Comments system implement karo:**

```tsx
// app/actions.ts
'use server';
import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function addComment(formData: FormData) {
  const content = formData.get('content') as string;
  const postId = formData.get('postId') as string;
  
  if (!content || content.length < 3) {
    return { error: 'Comment too short' };
  }
  
  await prisma.comment.create({ data: { content, postId } });
  revalidatePath('/posts');
  return { success: true };
}

// app/posts/[slug]/page.tsx (update)
import { addComment } from '../../actions';

// Add form to post page
<form action={addComment} className="mt-6">
  <input type="hidden" name="postId" value={post.id} />
  <textarea name="content" rows={3} className="w-full border rounded-lg px-4 py-2 mb-2" placeholder="Add a comment..." required />
  <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">Add Comment</button>
</form>
```

✅ **Check:** Comments add ho rahe hain?

---

## Problem 2: Search Functionality
**Search implement karo:**

```tsx
// app/posts/page.tsx
import { prisma } from '@/lib/prisma';

export default async function PostsPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams;
  
  const posts = await prisma.post.findMany({
    where: {
      published: true,
      ...(q ? {
        OR: [
          { title: { contains: q, mode: 'insensitive' } },
          { content: { contains: q, mode: 'insensitive' } },
        ],
      } : {}),
    },
    orderBy: { createdAt: 'desc' },
  });
  
  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">Posts</h1>
      <form className="mb-6">
        <input type="text" name="q" defaultValue={q || ''} placeholder="Search posts..." className="w-full border rounded-lg px-4 py-2" />
      </form>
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

✅ **Check:** Search kaam kar raha hai?

---

## Problem 3: Pagination
**Pagination implement karo:**

```tsx
// app/posts/page.tsx
import { prisma } from '@/lib/prisma';
import Link from 'next/link';

export default async function PostsPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const { page } = await searchParams;
  const currentPage = Number(page) || 1;
  const pageSize = 5;
  
  const [posts, total] = await Promise.all([
    prisma.post.findMany({
      where: { published: true },
      skip: (currentPage - 1) * pageSize,
      take: pageSize,
      orderBy: { createdAt: 'desc' },
    }),
    prisma.post.count({ where: { published: true } }),
  ]);
  
  const totalPages = Math.ceil(total / pageSize);
  
  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">Posts</h1>
      <div className="space-y-6 mb-6">
        {posts.map(post => (
          <article key={post.id} className="bg-white p-6 rounded-lg shadow">
            <Link href={`/posts/${post.slug}`}>
              <h2 className="text-2xl font-bold hover:text-blue-500">{post.title}</h2>
            </Link>
          </article>
        ))}
      </div>
      <div className="flex gap-2">
        {currentPage > 1 && (
          <Link href={`/posts?page=${currentPage - 1}`} className="bg-gray-200 px-4 py-2 rounded">Previous</Link>
        )}
        <span className="px-4 py-2">Page {currentPage} of {totalPages}</span>
        {currentPage < totalPages && (
          <Link href={`/posts?page=${currentPage + 1}`} className="bg-gray-200 px-4 py-2 rounded">Next</Link>
        )}
      </div>
    </div>
  );
}
```

✅ **Check:** Pagination kaam kar rahi hai?

---

## Problem 4: Dark Mode
**Dark mode implement karo:**

```tsx
// app/components/ThemeProvider.tsx
"use client";
import { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext<{
  theme: string;
  toggle: () => void;
}>({ theme: 'light', toggle: () => {} });

export function useTheme() {
  return useContext(ThemeContext);
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState('light');
  
  useEffect(() => {
    const saved = localStorage.getItem('theme');
    if (saved) setTheme(saved);
  }, []);
  
  useEffect(() => {
    localStorage.setItem('theme', theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);
  
  return (
    <ThemeContext.Provider value={{ theme, toggle: () => setTheme(t => t === 'light' ? 'dark' : 'light') }}>
      {children}
    </ThemeContext.Provider>
  );
}

// app/layout.tsx
import { ThemeProvider } from './components/ThemeProvider';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
```

✅ **Check:** Dark mode kaam kar raha hai?

---

## Problem 5: About Page
**About page banao:**

```tsx
// app/about/page.tsx
export default function AboutPage() {
  return (
    <div className="prose max-w-none">
      <h1 className="text-4xl font-bold mb-6">About This Blog</h1>
      <p className="text-lg text-gray-600 mb-4">
        Welcome to my blog! This is a Next.js application built with:
      </p>
      <ul className="list-disc list-inside text-gray-600 mb-4">
        <li>Next.js 15 with App Router</li>
        <li>Tailwind CSS</li>
        <li>Prisma ORM</li>
        <li>PostgreSQL</li>
      </ul>
      <p className="text-gray-600">
        Built as a capstone project for the 30-day Next.js course.
      </p>
    </div>
  );
}
```

✅ **Check:** About page dikh raha hai?

---

## Problem 6: 404 Page
**Custom 404 page banao:**

```tsx
// app/not-found.tsx
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="text-center py-16">
      <h1 className="text-6xl font-bold mb-4">404</h1>
      <h2 className="text-2xl mb-8">Page Not Found</h2>
      <Link href="/" className="bg-blue-500 text-white px-6 py-3 rounded-lg">
        Go Home
      </Link>
    </div>
  );
}
```

✅ **Check:** 404 page dikh raha hai?

---

## Problem 7: SEO Metadata
**SEO metadata add karo:**

```tsx
// app/layout.tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    default: 'My Blog',
    template: '%s | My Blog',
  },
  description: 'A Next.js blog application',
  openGraph: {
    title: 'My Blog',
    description: 'A Next.js blog application',
    url: 'https://myblog.vercel.app',
    siteName: 'My Blog',
  },
};

// app/posts/[slug]/page.tsx
import type { Metadata } from 'next';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await prisma.post.findUnique({ where: { slug } });
  
  return {
    title: post?.title || 'Post',
    description: post?.content.substring(0, 160) || '',
  };
}
```

✅ **Check:** SEO metadata sahi hai?

---

## Problem 8: Deploy to Vercel
**App deploy karo:**

```bash
# Build
npm run build

# Login to Vercel
vercel login

# Deploy
vercel

# Production deploy
vercel --prod
```

✅ **Check:** App live hai?

---

## Problem 9: Final Testing
**Final testing karo:**

```
✅ Home page loads
✅ Posts list works
✅ Single post works
✅ Comments work
✅ Search works
✅ Pagination works
✅ Dark mode works
✅ 404 page works
✅ Responsive design
✅ Deployed successfully
```

✅ **Check:** Sab features test ho gaye?

---

## Problem 10: Course Complete!
**Course complete karo:**

### Final Checklist:
- [ ] All 30 days completed
- [ ] All problems solved
- [ ] Capstone project deployed
- [ ] Documentation complete
- [ ] Ready for next journey

✅ **Check:** Course complete hai?

---

## 🎉 Congratulations, Mahroosh!

You have completed the 30-day Next.js + Tailwind CSS course!

### Skills Acquired:
1. ✅ Next.js 15/16
2. ✅ Tailwind CSS v4
3. ✅ App Router
4. ✅ Server Components
5. ✅ Forms & Validation
6. ✅ API Routes
7. ✅ Middleware
8. ✅ Authentication
9. ✅ Database (Prisma)
10. ✅ Testing
11. ✅ Performance
12. ✅ Deployment
13. ✅ Security

### What's Next?
- Build more projects
- Learn advanced patterns
- Contribute to open source
- Share your knowledge with others

**Well done! 🎉**
