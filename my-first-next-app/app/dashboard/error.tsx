"use client";

// Day11/Day19: Dashboard error boundary — retry() se dobara load
export default function DashboardError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <div className="text-center py-16">
      <div className="text-6xl mb-4">⚠️</div>
      <h2 className="text-2xl font-bold text-red-600 mb-2">
        Dashboard Error!
      </h2>
      <p className="text-gray-600 dark:text-gray-400 mb-6">
        {error.message || "Kuch galat ho gaya hai."}
      </p>
      <button
        onClick={() => retry()}
        className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors"
      >
        Try Again
      </button>
    </div>
  );
}
