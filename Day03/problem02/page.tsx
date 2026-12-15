export default function Padding() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Padding Practice</h1>
      
      <div className="flex flex-wrap gap-4">
        <div className="bg-blue-200 p-1">p-1 (4px)</div>
        <div className="bg-blue-300 p-2">p-2 (8px)</div>
        <div className="bg-blue-400 p-3">p-3 (12px)</div>
        <div className="bg-blue-500 text-white p-4">p-4 (16px)</div>
        <div className="bg-blue-600 text-white p-6">p-6 (24px)</div>
        <div className="bg-blue-700 text-white p-8">p-8 (32px)</div>
      </div>
      
      <h2 className="text-2xl font-bold mt-8 mb-4">Individual Padding</h2>
      <div className="flex flex-wrap gap-4">
        <div className="bg-green-200 px-6 py-2">px-6 py-2</div>
        <div className="bg-green-300 pt-4 pb-8">pt-4 pb-8</div>
        <div className="bg-green-400 pl-8 pr-4">pl-8 pr-4</div>
      </div>
    </div>
  );
}
