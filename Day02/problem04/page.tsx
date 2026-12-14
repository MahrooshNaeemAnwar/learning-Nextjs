import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">
        Welcome to MySite
      </h1>
      
      {/* Navigation Links */}
      <div className="flex flex-col md:flex-row gap-4 justify-center">
        <Link 
          href="/about" 
          className="bg-blue-500 text-white px-6 py-3 rounded-lg text-center hover:bg-blue-600"
        >
          About Us
        </Link>
        <Link 
          href="/contact" 
          className="bg-green-500 text-white px-6 py-3 rounded-lg text-center hover:bg-green-600"
        >
          Contact Us
        </Link>
        <Link 
          href="/services" 
          className="bg-purple-500 text-white px-6 py-3 rounded-lg text-center hover:bg-purple-600"
        >
          Our Services
        </Link>
      </div>
    </div>
  );
}
