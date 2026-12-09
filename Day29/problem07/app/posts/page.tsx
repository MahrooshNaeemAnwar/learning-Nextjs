import Link from 'next/link';
import { prisma } from '@/lib/prisma';

export default async function PostsPage() {
  const posts = await prisma.post.findMany({
    where: { published: true },
    orderBy: { createdAt: 'desc' },
  });
  
  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">All Posts</h1>
      <div className="space-y-6">
        {posts.map(post => (
          <article key={post.id} className="bg-white p-6 rounded-lg shadow">
            <Link href={`/posts/${post.slug}`}>
              <h2 className="text-2xl font-bold hover:text-blue-500 mb-2">{post.title}</h2>
            </Link>
            <p className="text-gray-600 mb-4">{post.content.substring(0, 150)}...</p>
            <div className="flex justify-between items-center text-sm text-gray-500">
              <span>{post.category}</span>
              <span>{new Date(post.createdAt).toLocaleDateString()}</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
