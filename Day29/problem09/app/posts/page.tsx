import Link from 'next/link';
import { prisma } from '@/lib/prisma';

export default async function PostsPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  
  const posts = await prisma.post.findMany({
    where: {
      published: true,
      ...(category ? { category } : {}),
    },
    orderBy: { createdAt: 'desc' },
  });
  
  const categories = await prisma.post.findMany({
    where: { published: true },
    select: { category: true },
    distinct: ['category'],
  });
  
  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Posts</h1>
      
      <div className="flex gap-2 mb-6">
        <Link href="/posts" className={`px-4 py-2 rounded ${!category ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}>
          All
        </Link>
        {categories.map(cat => (
          <Link 
            key={cat.category} 
            href={`/posts?category=${cat.category}`}
            className={`px-4 py-2 rounded ${category === cat.category ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
          >
            {cat.category}
          </Link>
        ))}
      </div>
      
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
