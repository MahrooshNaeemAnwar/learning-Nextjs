export default function CenteredCard() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-xl max-w-md w-full">
        <div className="text-center">
          <div className="w-20 h-20 bg-blue-500 rounded-full mx-auto mb-4 flex items-center justify-center">
            <span className="text-3xl text-white">👤</span>
          </div>
          <h2 className="text-2xl font-bold mb-2">John Doe</h2>
          <p className="text-gray-600 mb-4">Web Developer</p>
          <div className="flex justify-center gap-4">
            <button className="bg-blue-500 text-white px-6 py-2 rounded-full hover:bg-blue-600">
              Follow
            </button>
            <button className="border border-gray-300 px-6 py-2 rounded-full hover:bg-gray-50">
              Message
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
