import type { Metadata } from 'next';
import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await prisma.post.findUnique({ where: { slug } });
  
  return {
    title: post?.title || 'Post',
    description: post?.content.substring(0, 160) || '',
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  
  const post = await prisma.post.findUnique({
    where: { slug },
    include: { comments: true },
  });
  
  if (!post) notFound();
  
  return (
    <article className="bg-white p-8 rounded-lg shadow">
      <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
      <div className="flex gap-2 mb-6">
        <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
          {post.category}
        </span>
        {post.tags.map(tag => (
          <span key={tag} className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm">
            {tag}
          </span>
        ))}
      </div>
      <div className="prose max-w-none mb-8">
        <p className="text-gray-700 whitespace-pre-wrap">{post.content}</p>
      </div>
      <div className="border-t pt-6">
        <h3 className="text-xl font-bold mb-4">Comments ({post.comments.length})</h3>
        {post.comments.map(comment => (
          <div key={comment.id} className="bg-gray-50 p-4 rounded mb-2">
            <p className="text-gray-700">{comment.content}</p>
          </div>
        ))}
      </div>
    </article>
  );
}
