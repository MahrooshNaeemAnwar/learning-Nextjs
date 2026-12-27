export default function Dashboard() {
  return (
    <div className="flex flex-col md:flex-row min-h-screen">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-gray-800 text-white p-4">
        <h2 className="font-bold mb-4">Menu</h2>
        <nav className="space-y-2">
          <a href="#" className="block py-2 px-4 bg-gray-700 rounded">Dashboard</a>
          <a href="#" className="block py-2 px-4 hover:bg-gray-700 rounded">Settings</a>
        </nav>
      </aside>
      
      {/* Content */}
      <main className="flex-1 bg-gray-100 p-4 md:p-8">
        <h1 className="text-2xl font-bold">Dashboard</h1>
      </main>
    </div>
  );
}
