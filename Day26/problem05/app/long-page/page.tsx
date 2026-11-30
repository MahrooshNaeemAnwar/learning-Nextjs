import { Suspense } from 'react';

async function AboveFold() {
  return (
    <div className="bg-blue-100 p-6 rounded mb-4">
      <h2 className="text-2xl font-bold">Above Fold Content</h2>
      <p>This loads immediately.</p>
    </div>
  );
}

async function BelowFold() {
  await new Promise(resolve => setTimeout(resolve, 1000));
  return (
    <div className="bg-green-100 p-6 rounded">
      <h2 className="text-2xl font-bold">Below Fold Content</h2>
      <p>This loads after a delay.</p>
    </div>
  );
}

export default function LongPage() {
  return (
    <div className="p-4 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Long Page</h1>
      <Suspense fallback={<div className="bg-gray-200 h-32 animate-pulse rounded"></div>}>
        <AboveFold />
      </Suspense>
      <Suspense fallback={<div className="bg-gray-200 h-32 animate-pulse rounded"></div>}>
        <BelowFold />
      </Suspense>
    </div>
  );
}
