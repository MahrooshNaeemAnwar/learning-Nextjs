"use client";

// Day19: Global error boundary — root layout tak ka error catch karta hai
// (isliye ye apna <html> aur <body> render karta hai)
export default function GlobalError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen items-center justify-center bg-white font-sans">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-4">
            Critical Error!
          </h2>
          <p className="text-gray-600 mb-6">
            {error.message || "Kuch galat ho gaya hai."}
          </p>
          <button
            onClick={() => retry()}
            className="bg-red-500 text-white px-6 py-3 rounded-lg hover:bg-red-600 transition-colors"
          >
            Restart
          </button>
        </div>
      </body>
    </html>
  );
}
