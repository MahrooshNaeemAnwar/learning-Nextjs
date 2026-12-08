 import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="text-center py-16">
      <h1 className="text-5xl font-bold mb-6">Welcome to My Blog</h1>
      <p className="text-xl text-gray-600 mb-8">
        Share your thoughts with the world
      </p>
      <Link 
        href="/posts" 
        className="bg-blue-500 text-white px-8 py-3 rounded-lg text-lg hover:bg-blue-600"
      >
        Read Posts
      </Link>
    </div>
  );
}
