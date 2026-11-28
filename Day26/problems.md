# Day 26: Practice Problems

## 🎯 Instructions
Performance optimization practice karo. Images, fonts, aur code splitting implement karo.

---

## Problem 1: Image Optimization
**next/image use karo:**

```tsx
// app/page.tsx
import Image from 'next/image';

export default function HomePage() {
  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold mb-6">Image Optimization</h1>
      <div className="grid grid-cols-2 gap-4">
        <div className="relative h-64">
          <Image
            src="/placeholder.jpg"
            alt="Placeholder"
            fill
            className="object-cover rounded-lg"
          />
        </div>
        <div className="relative h-64">
          <Image
            src="/placeholder2.jpg"
            alt="Placeholder 2"
            width={400}
            height={300}
            className="rounded-lg"
          />
        </div>
      </div>
    </div>
  );
}
```

✅ **Check:** Images optimize ho rahe hain?

---

## Problem 2: Font Optimization
**next/font use karo:**

```tsx
// app/layout.tsx
import { Inter, Roboto } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });
const roboto = Roboto({ weight: '400', subsets: ['latin'] });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.className}>
      <body>
        <h1 className={roboto.className}>Optimized Fonts</h1>
        {children}
      </body>
    </html>
  );
}
```

✅ **Check:** Fonts optimize ho rahe hain?

---

## Problem 3: Dynamic Import
**Dynamic import use karo:**

```tsx
// app/components/HeavyComponent.tsx
"use client";
import { useState } from 'react';

export default function HeavyComponent() {
  const [count, setCount] = useState(0);
  return (
    <div className="bg-blue-100 p-4 rounded">
      <p>Count: {count}</p>
      <button onClick={() => setCount(c => c + 1)} className="bg-blue-500 text-white px-4 py-2 rounded">
        Increment
      </button>
    </div>
  );
}

// app/dashboard/page.tsx
import dynamic from 'next/dynamic';

const HeavyComponent = dynamic(() => import('../components/HeavyComponent'), {
  loading: () => <div className="bg-gray-200 h-24 animate-pulse rounded"></div>,
  ssr: false,
});

export default function DashboardPage() {
  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      <HeavyComponent />
    </div>
  );
}
```

✅ **Check:** Component lazy load ho raha hai?

---

## Problem 4: Image Gallery
**Image gallery with optimization:**

```tsx
// app/gallery/page.tsx
import Image from 'next/image';

const images = [
  { id: 1, src: '/img1.jpg', alt: 'Image 1' },
  { id: 2, src: '/img2.jpg', alt: 'Image 2' },
  { id: 3, src: '/img3.jpg', alt: 'Image 3' },
  { id: 4, src: '/img4.jpg', alt: 'Image 4' },
];

export default function GalleryPage() {
  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold mb-6">Gallery</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {images.map(img => (
          <div key={img.id} className="relative h-48">
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover rounded-lg"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
```

✅ **Check:** Gallery images optimize ho rahe hain?

---

## Problem 5: Lazy Load Below Fold
**Below fold content lazy load karo:**

```tsx
// app/long-page/page.tsx
import { Suspense } from 'react';

async function AboveFold() {
  return (
    <div className="bg-blue-100 p-6 rounded mb-4">
      <h2 className="text-2xl font-bold">Above Fold Content</h2>
      <p>This loads immediately.</p>
    </div>
  );
}

async function BelowFold() {
  await new Promise(resolve => setTimeout(resolve, 1000));
  return (
    <div className="bg-green-100 p-6 rounded">
      <h2 className="text-2xl font-bold">Below Fold Content</h2>
      <p>This loads after a delay.</p>
    </div>
  );
}

export default function LongPage() {
  return (
    <div className="p-4 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Long Page</h1>
      <Suspense fallback={<div className="bg-gray-200 h-32 animate-pulse rounded"></div>}>
        <AboveFold />
      </Suspense>
      <Suspense fallback={<div className="bg-gray-200 h-32 animate-pulse rounded"></div>}>
        <BelowFold />
      </Suspense>
    </div>
  );
}
```

✅ **Check:** Above fold pehle load ho raha hai?

---

## Problem 6: Responsive Images
**Responsive images with breakpoints:**

```tsx
// app/responsive-images/page.tsx
import Image from 'next/image';

export default function ResponsiveImagesPage() {
  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold mb-6">Responsive Images</h1>
      <div className="relative w-full h-64 md:h-96">
        <Image
          src="/hero.jpg"
          alt="Hero"
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover rounded-lg"
        />
      </div>
    </div>
  );
}
```

✅ **Check:** Images responsive hain?

---

## Problem 7: Priority Loading
**Priority images load karo:**

```tsx
// app/hero/page.tsx
import Image from 'next/image';

export default function HeroPage() {
  return (
    <div className="relative h-screen">
      <Image
        src="/hero.jpg"
        alt="Hero"
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <h1 className="text-6xl font-bold text-white">Hero Section</h1>
      </div>
    </div>
  );
}
```

✅ **Check:** Hero image priority load ho raha hai?

---

## Problem 8: Dynamic Background
**Dynamic background image:**

```tsx
// app/dynamic-bg/page.tsx
import Image from 'next/image';

export default function DynamicBgPage() {
  return (
    <div className="relative min-h-screen">
      <Image
        src="/background.jpg"
        alt="Background"
        fill
        className="object-cover -z-10"
      />
      <div className="relative z-10 p-4">
        <h1 className="text-4xl font-bold">Content over background</h1>
      </div>
    </div>
  );
}
```

✅ **Check:** Background image optimize ho raha hai?

---

## Problem 9: Multiple Font Weights
**Multiple font weights use karo:**

```tsx
// app/multi-font/page.tsx
import { Roboto } from 'next/font/google';

const robotoLight = Roboto({ weight: '300', subsets: ['latin'] });
const robotoRegular = Roboto({ weight: '400', subsets: ['latin'] });
const robotoBold = Roboto({ weight: '700', subsets: ['latin'] });

export default function MultiFontPage() {
  return (
    <div className="p-4">
      <h1 className={`text-4xl mb-4 ${robotoBold.className}`}>Bold Heading</h1>
      <p className={`text-lg mb-4 ${robotoRegular.className}`}>Regular text</p>
      <p className={`${robotoLight.className}`}>Light text</p>
    </div>
  );
}
```

✅ **Check:** Multiple fonts load ho rahe hain?

---

## Problem 10: Complete Performance App
**Complete performance optimized app:**

```tsx
// app/layout.tsx
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Performance Demo',
  description: 'Optimized Next.js app',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.className}>
      <body>{children}</body>
    </html>
  );
}

// app/page.tsx
import Image from 'next/image';
import { Suspense } from 'react';

async function Stats() {
  await new Promise(resolve => setTimeout(resolve, 1000));
  return (
    <div className="grid grid-cols-3 gap-4 mb-8">
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-gray-500">Users</h3>
        <p className="text-3xl font-bold">1,234</p>
      </div>
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-gray-500">Posts</h3>
        <p className="text-3xl font-bold">567</p>
      </div>
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-gray-500">Revenue</h3>
        <p className="text-3xl font-bold">$12k</p>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="relative h-96">
        <Image src="/hero.jpg" alt="Hero" fill priority className="object-cover" />
        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="text-6xl font-bold text-white">Performance Demo</h1>
        </div>
      </div>
      <div className="max-w-6xl mx-auto p-4">
        <Suspense fallback={<div className="grid grid-cols-3 gap-4 mb-8">
          {[1, 2, 3].map(i => <div key={i} className="bg-gray-200 h-24 animate-pulse rounded"></div>)}
        </div>}>
          <Stats />
        </Suspense>
      </div>
    </div>
  );
}
```

✅ **Check:** App optimized hai?

---

## ✅ Checklist
- [ ] Problem 1: Image optimization
- [ ] Problem 2: Font optimization
- [ ] Problem 3: Dynamic import
- [ ] Problem 4: Image gallery
- [ ] Problem 5: Lazy load below fold
- [ ] Problem 6: Responsive images
- [ ] Problem 7: Priority loading
- [ ] Problem 8: Dynamic background
- [ ] Problem 9: Multiple font weights
- [ ] Problem 10: Complete performance app
