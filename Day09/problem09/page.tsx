export default function ResponsiveGridSpan() {
  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8">
      <h1 className="text-2xl font-bold mb-6">Responsive Grid with Span</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="md:col-span-2 bg-blue-500 text-white p-6 rounded">
          Spans 2 columns on desktop
        </div>
        <div className="bg-green-500 text-white p-6 rounded">1</div>
        <div className="bg-yellow-500 text-white p-6 rounded">1</div>
        
        <div className="bg-purple-500 text-white p-6 rounded">1</div>
        <div className="md:col-span-2 bg-red-500 text-white p-6 rounded">
          Spans 2 columns on desktop
        </div>
        <div className="bg-pink-500 text-white p-6 rounded">1</div>
      </div>
    </div>
  );
}
