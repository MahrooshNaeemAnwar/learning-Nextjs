# Day 26: Performance Optimization

## 📚 Aaj Kya Seekhoge?
- Image optimization
- Font optimization
- Bundle analysis
- Lazy loading

---

## ⚡ Performance Overview

```mermaid
graph TD
    A[Performance] --> B[Images]
    A --> C[Fonts]
    A --> D[Code Splitting]
    A --> E[Caching]
    B --> F[next/image]
    C --> G[next/font]
    D --> H[Dynamic Import]
    E --> I[ISR/SSG]
```

---

## 🖼️ Image Optimization

```tsx
// app/page.tsx
import Image from 'next/image';

export default function HomePage() {
  return (
    <Image
      src="/hero.jpg"
      alt="Hero"
      width={1200}
      height={600}
      priority
      className="rounded-lg"
    />
  );
}
```

---

## 🔤 Font Optimization

```tsx
// app/layout.tsx
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.className}>
      <body>{children}</body>
    </html>
  );
}
```

---

## 📦 Dynamic Imports

```tsx
// app/dashboard/page.tsx
import dynamic from 'next/dynamic';

const HeavyChart = dynamic(() => import('./components/HeavyChart'), {
  loading: () => <div className="animate-pulse">Loading chart...</div>,
  ssr: false,
});

export default function DashboardPage() {
  return (
    <div>
      <h1>Dashboard</h1>
      <HeavyChart />
    </div>
  );
}
```

---

## 🎯 Aaj Ka Summary

| Concept | Code | Benefit |
|---------|------|---------|
| Image | `next/image` | Auto optimization |
| Font | `next/font` | Zero layout shift |
| Dynamic | `dynamic()` | Code splitting |

---

## ✅ Next Steps
- Kal hum **Security** seekhenge
- Aaj ke practice problems solve karo
