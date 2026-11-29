import dynamic from 'next/dynamic';

const HeavyComponent = dynamic(() => import('../components/HeavyComponent'), {
  loading: () => <div className="bg-gray-200 h-24 animate-pulse rounded"></div>,
  ssr: false,
});

export default function DashboardPage() {
  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      <HeavyComponent />
    </div>
  );
}
