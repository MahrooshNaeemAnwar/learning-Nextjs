export default function Buttons() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Button Hover Effects</h1>
      
      <div className="flex flex-wrap gap-4">
        {/* Basic Hover */}
        <button className="bg-blue-500 hover:bg-blue-700 text-white px-6 py-3 rounded font-medium transition-colors">
          Hover Dark
        </button>
        
        {/* Scale Hover */}
        <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded font-medium hover:scale-105 transition-all">
          Hover Scale
        </button>
        
        {/* Shadow Hover */}
        <button className="bg-purple-500 hover:bg-purple-600 text-white px-6 py-3 rounded font-medium hover:shadow-lg transition-all">
          Hover Shadow
        </button>
        
        {/* Border Hover */}
        <button className="bg-white text-red-500 border-2 border-red-500 hover:bg-red-500 hover:text-white px-6 py-3 rounded font-medium transition-all">
          Hover Fill
        </button>
      </div>
    </div>
  );
}
