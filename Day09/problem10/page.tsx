export default function CompletePage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-gray-800 text-white p-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="text-xl font-bold">MySite</div>
          <nav className="hidden md:flex gap-6">
            <a href="#" className="hover:text-gray-300">Home</a>
            <a href="#" className="hover:text-gray-300">About</a>
            <a href="#" className="hover:text-gray-300">Contact</a>
          </nav>
          <button className="md:hidden">☰</button>
        </div>
      </header>
      
      {/* Hero */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white py-12 md:py-20">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">Welcome</h1>
          <p className="text-base md:text-lg mb-6">Responsive website</p>
          <button className="bg-white text-blue-500 px-6 py-3 rounded font-bold">
            Learn More
          </button>
        </div>
      </div>
      
      {/* Cards */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-xl font-bold mb-2">Feature {i}</h3>
              <p className="text-gray-600">Description here</p>
            </div>
          ))}
        </div>
      </div>
      
      {/* Footer */}
      <footer className="bg-gray-800 text-white p-4 mt-auto">
        <div className="max-w-6xl mx-auto text-center">
          <p>&copy; 2026 MySite</p>
        </div>
      </footer>
    </div>
  );
}
