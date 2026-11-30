import Image from 'next/image';
import { Suspense } from 'react';

async function Stats() {
  await new Promise(resolve => setTimeout(resolve, 1000));
  return (
    <div className="grid grid-cols-3 gap-4 mb-8">
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-gray-500">Users</h3>
        <p className="text-3xl font-bold">1,234</p>
      </div>
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-gray-500">Posts</h3>
        <p className="text-3xl font-bold">567</p>
      </div>
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-gray-500">Revenue</h3>
        <p className="text-3xl font-bold">$12k</p>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="relative h-96">
        <Image src="/hero.jpg" alt="Hero" fill priority className="object-cover" />
        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="text-6xl font-bold text-white">Performance Demo</h1>
        </div>
      </div>
      <div className="max-w-6xl mx-auto p-4">
        <Suspense fallback={<div className="grid grid-cols-3 gap-4 mb-8">
          {[1, 2, 3].map(i => <div key={i} className="bg-gray-200 h-24 animate-pulse rounded"></div>)}
        </div>}>
          <Stats />
        </Suspense>
      </div>
    </div>
  );
}
