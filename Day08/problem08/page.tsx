export default function HolyGrail() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-gray-800 text-white p-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold">MySite</h1>
          <nav className="flex gap-4">
            <a href="#" className="hover:text-gray-300">Home</a>
            <a href="#" className="hover:text-gray-300">About</a>
          </nav>
        </div>
      </header>
      
      {/* Main Content */}
      <div className="flex flex-1">
        <aside className="w-64 bg-gray-200 p-4">
          <h2 className="font-bold mb-4">Sidebar</h2>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-blue-600">Link 1</a></li>
            <li><a href="#" className="hover:text-blue-600">Link 2</a></li>
            <li><a href="#" className="hover:text-blue-600">Link 3</a></li>
          </ul>
        </aside>
        
        <main className="flex-1 p-8">
          <h2 className="text-2xl font-bold mb-4">Main Content</h2>
          <p className="text-gray-600">
            This is the holy grail layout with sidebar, main content, and footer.
          </p>
        </main>
      </div>
      
      {/* Footer */}
      <footer className="bg-gray-800 text-white p-4 text-center">
        <p>&copy; 2026 MySite. All rights reserved.</p>
      </footer>
    </div>
  );
}
