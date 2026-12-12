import Link from "next/link";

// Day04/Day08: Dashboard layout — sidebar + main content (complex dashboard)
const navItems = [
  { href: "/dashboard", label: "Overview", icon: "📊" },
  { href: "/dashboard/settings", label: "Settings", icon: "⚙️" },
  { href: "/cached-posts", label: "Cached Posts", icon: "🗄️" },
  { href: "/api/items", label: "API (JSON)", icon: "🔌" },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-[calc(100vh-8rem)] bg-gray-100 dark:bg-gray-950">
      {/* Sidebar (desktop) — Day08 dark sidebar */}
      <aside className="w-64 bg-gray-900 text-white p-4 hidden md:block">
        <h2 className="font-bold mb-6 px-4 text-lg">Dashboard</h2>
        <nav className="space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block py-2 px-4 rounded hover:bg-gray-700 transition-colors text-gray-200"
            >
              <span className="mr-2">{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>

      {/* Mobile nav — Day09 responsive hide/show */}
      <div className="flex-1 min-w-0">
        <div className="md:hidden bg-gray-900 text-white p-2 flex gap-2 overflow-x-auto">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap px-3 py-2 rounded hover:bg-gray-700 text-sm"
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Main Content */}
        <main className="p-4 md:p-8">{children}</main>
      </div>
    </div>
  );
}
