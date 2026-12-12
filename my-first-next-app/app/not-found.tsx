import Link from "next/link";

// Day02/Day11/Day19: Custom 404 page
export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4 py-16">
      <div className="text-center">
        <p className="text-7xl font-bold text-blue-600 dark:text-blue-400 mb-4">
          404
        </p>
        <h1 className="text-2xl font-bold mb-2">Page not found</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          Jo page aap dhoondh rahe ho wo exist nahi karta.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors"
          >
            Go Home
          </Link>
          <Link
            href="/blog"
            className="border-2 border-blue-500 text-blue-500 px-6 py-3 rounded-lg hover:bg-blue-500 hover:text-white transition-colors"
          >
            Read Blog
          </Link>
        </div>
      </div>
    </div>
  );
}
