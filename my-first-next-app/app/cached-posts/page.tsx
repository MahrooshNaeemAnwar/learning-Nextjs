import { Suspense } from "react";
import type { Metadata } from "next";
import RevalidateButton from "../components/RevalidateButton";

export const metadata: Metadata = {
  title: "Cached Posts",
  description: "ISR aur tag-based revalidation ka demo",
};

// Day20: fetch with revalidate (60s) + tags — ISR + on-demand revalidation
async function PostList() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
    next: { revalidate: 60, tags: ["posts"] },
  });
  const posts = await res.json();

  return (
    <div className="space-y-4">
      {posts
        .slice(0, 6)
        .map((post: { id: number; title: string; body: string }) => (
          <div
            key={post.id}
            className="bg-white dark:bg-gray-900 p-4 rounded-lg shadow border border-gray-100 dark:border-gray-800"
          >
            <h2 className="font-bold mb-1">{post.title}</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
              {post.body}
            </p>
          </div>
        ))}
    </div>
  );
}

function ListSkeleton() {
  return (
    <div className="space-y-4">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="bg-gray-200 dark:bg-gray-800 h-24 rounded-lg animate-pulse"
        ></div>
      ))}
    </div>
  );
}

// Day20: Complete caching setup — time-based ISR + tag revalidation
export default function CachedPostsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-2">
        <h1 className="font-display text-3xl font-bold">
          Cached Posts (60s + Tag)
        </h1>
        <RevalidateButton />
      </div>

      <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">
        Ye page 60 seconds ke liye cache hota hai. Tag <code>posts</code> se
        on-demand revalidation bhi ho sakti hai.
      </p>

      <Suspense fallback={<ListSkeleton />}>
        <PostList />
      </Suspense>
    </div>
  );
}
