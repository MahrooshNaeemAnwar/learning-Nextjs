# Day 27: Practice Problems

## 🎯 Instructions
Deployment aur DevOps practices karo. Vercel deploy aur environment variables setup karo.

---

## Problem 1: Vercel Setup
**Vercel CLI install karo:**

```bash
npm i -g vercel
vercel login
vercel init
```

✅ **Check:** Vercel CLI ready hai?

---

## Problem 2: Environment Variables
**Environment variables setup karo:**

```bash
# .env.local
DATABASE_URL="postgresql://localhost:5432/mydb"
NEXTAUTH_SECRET="super-secret-key"
NEXTAUTH_URL="http://localhost:3000"
API_KEY="your-api-key"
```

```tsx
// app/api/config/route.ts
import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    hasDatabase: !!process.env.DATABASE_URL,
    hasSecret: !!process.env.NEXTAUTH_SECRET,
    nodeEnv: process.env.NODE_ENV,
  });
}
```

✅ **Check:** Environment variables accessible hain?

---

## Problem 3: Build Optimization
**Build optimize karo:**

```json
// package.json
{
  "scripts": {
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  }
}
```

```bash
# Run build
npm run build

# Check for errors
npm run lint
```

✅ **Check:** Build successful hai?

---

## Problem 4: Git Setup
**Git setup karo:**

```bash
# Initialize git
git init
git add .
git commit -m "Initial commit"

# Create GitHub repo
gh repo create my-next-app --public
git remote add origin https://github.com/username/my-next-app.git
git push -u origin main
```

✅ **Check:** Code GitHub pe push ho gaya?

---

## Problem 5: Vercel Deploy
**Deploy to Vercel:**

```bash
# Deploy
vercel

# Production deploy
vercel --prod

# Check deployment
vercel ls
```

✅ **Check:** App live hai?

---

## Problem 6: Custom Domain
**Custom domain setup karo:**

```bash
# Add domain
vercel domains add mydomain.com

# Verify DNS
vercel dns ls mydomain.com
```

✅ **Check:** Custom domain kaam kar raha hai?

---

## Problem 7: Environment Variables on Vercel
**Vercel pe env vars set karo:**

```bash
# Add env var
vercel env add DATABASE_URL

# Or use dashboard
# vercel.com → Project → Settings → Environment Variables
```

✅ **Check:** Vercel pe env vars set hain?

---

## Problem 8: GitHub Actions
**Basic CI/CD setup karo:**

```yaml
# .github/workflows/ci.yml
name: CI

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Run linter
        run: npm run lint
        
      - name: Run tests
        run: npm test
        
      - name: Build
        run: npm run build
```

✅ **Check:** GitHub Actions workflow set hai?

---

## Problem 9: Preview Deployments
**Preview deployments test karo:**

```bash
# Deploy preview
vercel

# Each git branch gets unique URL
# PR gets automatic preview
```

✅ **Check:** Preview deployments kaam kar rahe hain?

---

## Problem 10: Complete Deployment Setup
**Complete deployment setup karo:**

```bash
# 1. Initialize project
git init
npm init -y

# 2. Setup Vercel
vercel init

# 3. Add scripts
# package.json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "deploy": "vercel --prod"
  }
}

# 4. Push to GitHub
git add .
git commit -m "Ready for deployment"
git push origin main

# 5. Deploy
vercel --prod
```

✅ **Check:** Complete deployment pipeline kaam kar raha hai?

---

## ✅ Checklist
- [ ] Problem 1: Vercel setup
- [ ] Problem 2: Environment variables
- [ ] Problem 3: Build optimization
- [ ] Problem 4: Git setup
- [ ] Problem 5: Vercel deploy
- [ ] Problem 6: Custom domain
- [ ] Problem 7: Env vars on Vercel
- [ ] Problem 8: GitHub Actions
- [ ] Problem 9: Preview deployments
- [ ] Problem 10: Complete deployment setup
