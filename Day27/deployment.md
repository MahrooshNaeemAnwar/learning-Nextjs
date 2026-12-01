# Day 27: Deployment & DevOps

## 📚 Aaj Kya Seekhoge?
- Vercel deployment
- Environment variables
- CI/CD basics
- Monitoring

---

## 🚀 Vercel Deployment

```mermaid
graph LR
    A[Git Push] --> B[Vercel]
    B --> C[Build]
    C --> D[Deploy]
    D --> E[Live URL]
```

---

## 📦 Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Production deploy
vercel --prod
```

---

## 🔐 Environment Variables

```bash
# .env.local
DATABASE_URL="postgresql://..."
NEXTAUTH_SECRET="your-secret"
NEXTAUTH_URL="https://your-app.vercel.app"
```

```tsx
// app/api/route.ts
import { NextResponse } from 'next/server';

export async function GET() {
  const dbUrl = process.env.DATABASE_URL;
  return NextResponse.json({ connected: !!dbUrl });
}
```

---

## 🎯 Aaj Ka Summary

| Concept | Tool | Use Case |
|---------|------|----------|
| Deploy | Vercel | Hosting |
| Env Vars | `.env.local` | Secrets |
| CI/CD | GitHub Actions | Automation |

---

## ✅ Next Steps
- Kal hum **Security** seekhenge
- Aaj ke practice problems solve karo
