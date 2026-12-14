export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-center mb-8">My Cards</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1 */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="text-4xl mb-4">🚀</div>
          <h3 className="text-xl font-bold mb-2">Fast</h3>
          <p className="text-gray-600">Lightning fast performance</p>
        </div>
        
        {/* Card 2 */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="text-4xl mb-4">🔒</div>
          <h3 className="text-xl font-bold mb-2">Secure</h3>
          <p className="text-gray-600">Enterprise level security</p>
        </div>
        
        {/* Card 3 */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="text-4xl mb-4">📱</div>
          <h3 className="text-xl font-bold mb-2">Responsive</h3>
          <p className="text-gray-600">Works on all devices</p>
        </div>
      </div>
    </div>
  );
}
