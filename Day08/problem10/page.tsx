export default function Dashboard() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-gray-800 text-white p-4">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-bold">Dashboard</h1>
          <div className="flex items-center gap-4">
            <span>Welcome, User</span>
            <div className="w-10 h-10 bg-gray-600 rounded-full"></div>
          </div>
        </div>
      </header>
      
      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="w-64 bg-gray-900 text-white p-4">
          <nav className="space-y-2">
            <a href="#" className="block py-2 px-4 bg-gray-700 rounded">📊 Dashboard</a>
            <a href="#" className="block py-2 px-4 hover:bg-gray-700 rounded">👥 Users</a>
            <a href="#" className="block py-2 px-4 hover:bg-gray-700 rounded">📦 Products</a>
            <a href="#" className="block py-2 px-4 hover:bg-gray-700 rounded">⚙️ Settings</a>
          </nav>
        </aside>
        
        {/* Main Content */}
        <main className="flex-1 bg-gray-100 p-8">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white p-4 rounded-lg shadow">
              <p className="text-gray-500">Total Users</p>
              <p className="text-2xl font-bold">1,234</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow">
              <p className="text-gray-500">Revenue</p>
              <p className="text-2xl font-bold">$45,678</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow">
              <p className="text-gray-500">Orders</p>
              <p className="text-2xl font-bold">892</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow">
              <p className="text-gray-500">Conversion</p>
              <p className="text-2xl font-bold">3.2%</p>
            </div>
          </div>
          
          {/* Recent Activity */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold mb-4">Recent Activity</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-4 border-b">
                <span>New user registered</span>
                <span className="text-gray-500">2 min ago</span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b">
                <span>Order #1234 placed</span>
                <span className="text-gray-500">5 min ago</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Payment received</span>
                <span className="text-gray-500">10 min ago</span>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
