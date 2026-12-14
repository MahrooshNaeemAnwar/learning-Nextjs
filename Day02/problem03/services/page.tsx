export default function Services() {
  return (
    <div className="min-h-screen bg-purple-50 p-8">
      <h1 className="text-4xl font-bold text-purple-600 mb-8">
        Our Services
      </h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Service 1 */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="text-4xl mb-4">🎨</div>
          <h3 className="text-xl font-bold mb-2">Web Design</h3>
          <p className="text-gray-600">Beautiful aur responsive websites</p>
        </div>
        
        {/* Service 2 */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="text-4xl mb-4">💻</div>
          <h3 className="text-xl font-bold mb-2">Development</h3>
          <p className="text-gray-600">Next.js aur React apps</p>
        </div>
        
        {/* Service 3 */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="text-4xl mb-4">📱</div>
          <h3 className="text-xl font-bold mb-2">Mobile Apps</h3>
          <p className="text-gray-600">React Native applications</p>
        </div>
      </div>
    </div>
  );
}
