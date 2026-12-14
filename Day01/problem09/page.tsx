export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-sm mx-auto bg-white rounded-lg shadow-md overflow-hidden">
        {/* Image Area */}
        <div className="bg-gradient-to-r from-blue-400 to-purple-500 h-48">
          {/* Image placeholder */}
        </div>
        
        {/* Content */}
        <div className="p-6">
          <h2 className="text-xl font-bold mb-2">Card Title</h2>
          <p className="text-gray-600 mb-4">
            Ye mera pehla card hai jo Next.js aur Tailwind se bana hai.
          </p>
          <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
            Read More
          </button>
        </div>
      </div>
    </div>
  );
}
