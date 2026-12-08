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
