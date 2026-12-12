import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getSession } from "@/app/lib/session";
import SignOutButton from "@/app/components/SignOutButton";

// Day10: Data fetching — multiple sources Suspense ke saath
async function Stats() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const users = await res.json();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
      <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow">
        <p className="text-gray-500 dark:text-gray-400 text-sm">Total Users</p>
        <p className="text-3xl font-bold">{users.length}</p>
      </div>
      <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow">
        <p className="text-gray-500 dark:text-gray-400 text-sm">Active Users</p>
        <p className="text-3xl font-bold text-green-600">
          {Math.floor(users.length * 0.7)}
        </p>
      </div>
      <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow">
        <p className="text-gray-500 dark:text-gray-400 text-sm">New Users</p>
        <p className="text-3xl font-bold text-blue-600">
          {Math.floor(users.length * 0.3)}
        </p>
      </div>
    </div>
  );
}

async function RecentActivity() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  const posts = await res.json();

  return (
    <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow">
      <h2 className="font-bold text-lg mb-4">Recent Posts</h2>
      <div className="space-y-3">
        {posts.slice(0, 5).map((post: { id: number; title: string }) => (
          <div
            key={post.id}
            className="flex items-center gap-3 pb-3 border-b border-gray-100 dark:border-gray-800 last:border-0"
          >
            <div className="w-2 h-2 bg-blue-500 rounded-full shrink-0"></div>
            <p className="text-gray-700 dark:text-gray-300 text-sm">
              {post.title}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function StatsSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="bg-gray-200 dark:bg-gray-800 h-24 rounded-lg animate-pulse"
        ></div>
      ))}
    </div>
  );
}

// Day08: Complex dashboard — header + profile + stats + activity
// Day22: Protected page — session check (proxy ke upar defense-in-depth)
export default async function DashboardPage() {
  const session = await getSession();
  if (!session) {
    redirect("/login?from=/dashboard");
  }

  return (
    <div>
      {/* Header with user (Day08) + session display (Day22) */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-8">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white text-xl font-bold">
            {session.name.charAt(0)}
          </div>
          <div>
            <h1 className="text-2xl font-bold">Welcome, {session.name}!</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {session.email} • Role: {session.role}
            </p>
          </div>
        </div>
        <SignOutButton />
      </div>

      {/* Stats + Recent Activity (Day10 + Day18 streaming) */}
      <Suspense fallback={<StatsSkeleton />}>
        <Stats />
      </Suspense>
      <Suspense
        fallback={
          <div className="bg-gray-200 dark:bg-gray-800 h-64 rounded-lg animate-pulse"></div>
        }
      >
        <RecentActivity />
      </Suspense>
    </div>
  );
}
