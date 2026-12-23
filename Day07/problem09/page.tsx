export default function Home() {
  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-8">Typography</h1>
      
      <div className="space-y-4">
        <p className="text-xs bg-gray-100 p-2">text-xs - Extra small</p>
        <p className="text-sm bg-gray-200 p-2">text-sm - Small</p>
        <p className="text-base bg-gray-300 p-2">text-base - Normal</p>
        <p className="text-lg bg-gray-400 p-2">text-lg - Large</p>
        <p className="text-xl bg-gray-500 text-white p-2">text-xl - Extra large</p>
        <p className="text-2xl bg-gray-600 text-white p-2">text-2xl - 2X large</p>
        <p className="text-3xl bg-gray-700 text-white p-2">text-3xl - 3X large</p>
        <p className="text-4xl bg-gray-800 text-white p-2">text-4xl - 4X large</p>
        <p className="text-5xl bg-gray-900 text-white p-2">text-5xl - 5X large</p>
      </div>
    </div>
  );
}
