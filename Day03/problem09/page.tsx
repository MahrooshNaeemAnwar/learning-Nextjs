export default function ColorShades() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Blue Color Shades</h1>
      
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="bg-blue-50 p-4 rounded text-center">50</div>
        <div className="bg-blue-100 p-4 rounded text-center">100</div>
        <div className="bg-blue-200 p-4 rounded text-center">200</div>
        <div className="bg-blue-300 p-4 rounded text-center">300</div>
        <div className="bg-blue-400 p-4 rounded text-center">400</div>
        <div className="bg-blue-500 text-white p-4 rounded text-center">500</div>
        <div className="bg-blue-600 text-white p-4 rounded text-center">600</div>
        <div className="bg-blue-700 text-white p-4 rounded text-center">700</div>
        <div className="bg-blue-800 text-white p-4 rounded text-center">800</div>
        <div className="bg-blue-900 text-white p-4 rounded text-center">900</div>
      </div>
    </div>
  );
}
