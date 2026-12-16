export default function ResponsiveTailwind() {
  return (
    <div className="p-4 md:p-8 lg:p-12">
      <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-6">
        Responsive Tailwind
      </h1>
      
      {/* Responsive Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="bg-blue-500 text-white p-6 rounded">1</div>
        <div className="bg-green-500 text-white p-6 rounded">2</div>
        <div className="bg-purple-500 text-white p-6 rounded">3</div>
      </div>
      
      {/* Responsive Text */}
      <p className="mt-6 text-sm md:text-base lg:text-lg text-gray-600">
        This text changes size based on screen width.
      </p>
    </div>
  );
}
