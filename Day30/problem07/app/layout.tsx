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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
