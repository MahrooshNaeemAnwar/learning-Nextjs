import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ThemeProvider from "./components/ThemeProvider";

// Day07: next/font se fonts optimize + self-host hote hain
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

// Day12: Complete SEO setup — title template, openGraph, twitter, robots
export const metadata: Metadata = {
  metadataBase: new URL("https://mysite.com"),
  title: {
    default: "MySite - Learn Next.js",
    template: "%s | MySite",
  },
  description:
    "Complete Next.js 16 app — routing, data fetching, forms, API routes, caching, auth aur dark mode, sab kuch ek hi modern application mein.",
  keywords: ["nextjs", "react", "tailwind", "tutorial", "web development"],
  authors: [{ name: "Mahroosh" }],
  creator: "Mahroosh",
  applicationName: "MySite",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://mysite.com",
    siteName: "MySite",
    title: "MySite - Learn Next.js",
    description:
      "Complete Next.js 16 app with routing, data fetching, forms, API routes, caching and auth.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "MySite",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MySite - Learn Next.js",
    description: "Complete Next.js 16 app with all core concepts.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${playfair.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-white text-gray-900 dark:bg-gray-950 dark:text-gray-100 font-sans antialiased">
        {/* Hydration se pehle theme apply — dark mode flash nahi hota */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&window.matchMedia("(prefers-color-scheme: dark)").matches)){document.documentElement.classList.add("dark")}}catch(e){}`,
          }}
        />
        <ThemeProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
