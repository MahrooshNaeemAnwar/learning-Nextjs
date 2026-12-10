import { prisma } from '@/lib/prisma';
import Link from 'next/link';

export default async function PostsPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams;
  
  const posts = await prisma.post.findMany({
    where: {
      published: true,
      ...(q ? {
        OR: [
          { title: { contains: q, mode: 'insensitive' } },
          { content: { contains: q, mode: 'insensitive' } },
        ],
      } : {}),
    },
    orderBy: { createdAt: 'desc' },
  });
  
  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">Posts</h1>
      <form className="mb-6">
        <input
          type="text"
          name="q"
          defaultValue={q || ''}
          placeholder="Search posts..."
          className="w-full border rounded-lg px-4 py-2"
        />
      </form>
      <div className="space-y-6">
        {posts.map(post => (
          <article key={post.id} className="bg-white p-6 rounded-lg shadow">
            <Link href={`/posts/${post.slug}`}>
              <h2 className="text-2xl font-bold hover:text-blue-500">{post.title}</h2>
            </Link>
            <p className="text-gray-600 mt-2">{post.content.substring(0, 150)}...</p>
          </article>
        ))}
      </div>
    </div>
  );
}
