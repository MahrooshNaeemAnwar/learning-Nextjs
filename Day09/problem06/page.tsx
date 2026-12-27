export default function HideShow() {
  return (
    <div className="p-4 md:p-8">
      <h1 className="text-2xl font-bold mb-4">Hide/Show Elements</h1>
      
      {/* Mobile only */}
      <div className="block md:hidden bg-blue-500 text-white p-4 rounded mb-4">
        📱 This is mobile only content
      </div>
      
      {/* Desktop only */}
      <div className="hidden md:block bg-green-500 text-white p-4 rounded mb-4">
        🖥️ This is desktop only content
      </div>
      
      {/* Always visible */}
      <div className="bg-gray-500 text-white p-4 rounded">
        ✅ This is always visible
      </div>
    </div>
  );
}
