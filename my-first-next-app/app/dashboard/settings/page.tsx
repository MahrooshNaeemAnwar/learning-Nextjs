import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Dashboard Settings",
  description: "Site settings update karo",
};

// Day13/Day16: Settings form (server component form)
function SettingsForm() {
  return (
    <form className="space-y-4">
      <div>
        <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2">
          Site Name
        </label>
        <input
          type="text"
          defaultValue="MySite"
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
      </div>
      <div>
        <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2">
          Email
        </label>
        <input
          type="email"
          defaultValue="admin@mysite.com"
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
      </div>
      <div>
        <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2">
          Description
        </label>
        <textarea
          rows={4}
          defaultValue="Learn Next.js with practice problems"
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:outline-none"
        ></textarea>
      </div>
      <button
        type="submit"
        className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors"
      >
        Save Settings
      </button>
    </form>
  );
}

export default function SettingsPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Settings</h1>
      <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-md border border-gray-100 dark:border-gray-800 max-w-2xl mb-6">
        <Suspense fallback={<div className="h-64 bg-gray-200 dark:bg-gray-800 rounded animate-pulse"></div>}>
          <SettingsForm />
        </Suspense>
      </div>

      <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-md border border-gray-100 dark:border-gray-800 max-w-2xl">
        <h2 className="font-bold mb-2">Quick Links</h2>
        <ul className="space-y-2 text-blue-500">
          <li>
            <Link href="/cached-posts" className="hover:underline">
              → Cached Posts (ISR demo)
            </Link>
          </li>
          <li>
            <Link href="/register" className="hover:underline">
              → Registration Form (Day16)
            </Link>
          </li>
          <li>
            <Link href="/counter" className="hover:underline">
              → Counter (Client Component)
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}
