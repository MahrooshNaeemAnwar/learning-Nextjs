import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, posts } from "@/app/lib/data";

type Props = {
  params: Promise<{ slug: string }>;
};

// Day05/Day12: Dynamic route + generateMetadata (async params)
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    return { title: "Post not found" };
  }

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
    },
  };
}

// Day05: Static params pre-generate karo
export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

// Day19: Missing post pe notFound() → custom 404 page
export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="max-w-3xl mx-auto px-4 py-16">
      <Link
        href="/blog"
        className="text-blue-500 hover:underline inline-block mb-6"
      >
        ← Back to Blog
      </Link>

      <time className="text-sm text-gray-500">{post.date}</time>
      <h1 className="font-display text-3xl md:text-4xl font-bold mt-2 mb-6">
        {post.title}
      </h1>

      <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
        {post.excerpt}
      </p>

      <div className="prose prose-lg max-w-none text-gray-600 dark:text-gray-400 leading-relaxed">
        <p>{post.content}</p>
      </div>

      <div className="border-t border-gray-200 dark:border-gray-700 mt-10 pt-6">
        <Link
          href="/blog"
          className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors"
        >
          More Posts
        </Link>
      </div>
    </article>
  );
}
