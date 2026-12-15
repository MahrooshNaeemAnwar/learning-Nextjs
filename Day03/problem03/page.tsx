export default function FontSizes() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Font Sizes</h1>
      
      <div className="space-y-2">
        <p className="text-xs bg-gray-100 p-2">text-xs - Extra small (12px)</p>
        <p className="text-sm bg-gray-200 p-2">text-sm - Small (14px)</p>
        <p className="text-base bg-gray-300 p-2">text-base - Normal (16px)</p>
        <p className="text-lg bg-gray-400 p-2">text-lg - Large (18px)</p>
        <p className="text-xl bg-gray-500 p-2">text-xl - Extra large (20px)</p>
        <p className="text-2xl bg-gray-600 text-white p-2">text-2xl - 2X large (24px)</p>
        <p className="text-3xl bg-gray-700 text-white p-2">text-3xl - 3X large (30px)</p>
        <p className="text-4xl bg-gray-800 text-white p-2">text-4xl - 4X large (36px)</p>
        <p className="text-5xl bg-gray-900 text-white p-2">text-5xl - 5X large (48px)</p>
      </div>
    </div>
  );
}
