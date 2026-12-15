export default function Colors() {
  return (
    <div className="p-8 space-y-4">
      <h1 className="text-3xl font-bold mb-6">Color Practice</h1>
      
      {/* Text Colors */}
      <div className="space-y-2">
        <p className="text-red-500 text-xl">Red text</p>
        <p className="text-blue-600 text-xl">Blue text</p>
        <p className="text-green-700 text-xl">Green text</p>
        <p className="text-purple-500 text-xl">Purple text</p>
        <p className="text-yellow-600 text-xl">Yellow text</p>
      </div>
      
      {/* Background Colors */}
      <div className="flex flex-wrap gap-4 mt-8">
        <div className="bg-red-500 text-white p-6 rounded">Red BG</div>
        <div className="bg-blue-500 text-white p-6 rounded">Blue BG</div>
        <div className="bg-green-500 text-white p-6 rounded">Green BG</div>
        <div className="bg-purple-500 text-white p-6 rounded">Purple BG</div>
        <div className="bg-yellow-400 text-black p-6 rounded">Yellow BG</div>
      </div>
    </div>
  );
}
