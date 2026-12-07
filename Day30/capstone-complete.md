# Day 30: Capstone Project - Blog App (Part 2) - FINAL DAY!

## 🎉 Congratulations! Last Day!

## 📚 Aaj Kya Karoge?
- Blog app complete karo
- Authentication add karo
- Comments implement karo
- Deploy karo

---

## 🔐 Add Authentication

```tsx
// auth.ts
import NextAuth from "next-auth"
import GitHub from "next-auth/providers/github"
import Credentials from "next-auth/providers/credentials"

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    GitHub,
    Credentials({
      credentials: {
        email: {},
        password: {},
      },
      authorize: async (credentials) => {
        // Verify user from database
        const user = { id: "1", name: "Mahroosh", email: credentials.email };
        return user;
      },
    }),
  ],
})
```

---

## 💬 Comments System

```tsx
// app/actions.ts
'use server';
import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function addComment(formData: FormData) {
  const content = formData.get('content') as string;
  const postId = formData.get('postId') as string;
  
  if (!content || content.length < 3) {
    return { error: 'Comment must be at least 3 characters' };
  }
  
  await prisma.comment.create({
    data: { content, postId },
  });
  
  revalidatePath(`/posts`);
  return { success: true };
}
```

---

## 🚀 Deploy to Vercel

```bash
# Build
npm run build

# Deploy
vercel --prod
```

---

## ✅ Final Checklist

- [ ] All features work
- [ ] Tests pass
- [ ] Build successful
- [ ] Deployed to Vercel
- [ ] Documentation complete

---

## 🎉 Course Complete!

### Aapne Seekha:
1. ✅ Next.js Basics
2. ✅ Tailwind CSS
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

### Next Steps:
- Build more projects
- Learn advanced patterns
- Contribute to open source
- Share your knowledge

**Well done, Mahroosh! 🎉**
