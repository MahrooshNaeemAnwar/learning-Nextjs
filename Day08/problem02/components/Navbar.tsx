export default function Navbar() {
  return (
    <nav className="flex items-center justify-between bg-gray-800 text-white p-4">
      {/* Logo */}
      <div className="text-xl font-bold">MySite</div>
      
      {/* Links */}
      <div className="flex gap-6">
        <a href="#" className="hover:text-gray-300">Home</a>
        <a href="#" className="hover:text-gray-300">About</a>
        <a href="#" className="hover:text-gray-300">Contact</a>
      </div>
      
      {/* Button */}
      <button className="bg-blue-500 px-4 py-2 rounded hover:bg-blue-600">
        Login
      </button>
    </nav>
  );
}
