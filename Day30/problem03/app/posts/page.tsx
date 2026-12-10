import { prisma } from '@/lib/prisma';
import Link from 'next/link';

export default async function PostsPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const { page } = await searchParams;
  const currentPage = Number(page) || 1;
  const pageSize = 5;
  
  const [posts, total] = await Promise.all([
    prisma.post.findMany({
      where: { published: true },
      skip: (currentPage - 1) * pageSize,
      take: pageSize,
      orderBy: { createdAt: 'desc' },
    }),
    prisma.post.count({ where: { published: true } }),
  ]);
  
  const totalPages = Math.ceil(total / pageSize);
  
  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">Posts</h1>
      <div className="space-y-6 mb-6">
        {posts.map(post => (
          <article key={post.id} className="bg-white p-6 rounded-lg shadow">
            <Link href={`/posts/${post.slug}`}>
              <h2 className="text-2xl font-bold hover:text-blue-500">{post.title}</h2>
            </Link>
          </article>
        ))}
      </div>
      <div className="flex gap-2">
        {currentPage > 1 && (
          <Link href={`/posts?page=${currentPage - 1}`} className="bg-gray-200 px-4 py-2 rounded">
            Previous
          </Link>
        )}
        <span className="px-4 py-2">Page {currentPage} of {totalPages}</span>
        {currentPage < totalPages && (
          <Link href={`/posts?page=${currentPage + 1}`} className="bg-gray-200 px-4 py-2 rounded">
            Next
          </Link>
        )}
      </div>
    </div>
  );
}
