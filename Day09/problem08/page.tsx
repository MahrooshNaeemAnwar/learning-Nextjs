export default function ResponsiveCard() {
  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8">
      <h1 className="text-2xl font-bold mb-6">Responsive Card</h1>
      
      <div className="flex flex-col md:flex-row bg-white rounded-lg shadow overflow-hidden">
        {/* Image */}
        <div className="w-full md:w-1/2 bg-gradient-to-r from-blue-400 to-purple-500 h-48 md:h-auto">
        </div>
        
        {/* Content */}
        <div className="w-full md:w-1/2 p-6">
          <h2 className="text-xl font-bold mb-2">Card Title</h2>
          <p className="text-gray-600 mb-4">
            This card changes layout based on screen size.
          </p>
          <button className="bg-blue-500 text-white px-4 py-2 rounded">
            Read More
          </button>
        </div>
      </div>
    </div>
  );
}
