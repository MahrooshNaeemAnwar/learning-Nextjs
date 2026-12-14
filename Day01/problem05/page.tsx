export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-6xl font-bold text-blue-600 mb-4">
        Heading 1 (6xl)
      </h1>
      <h2 className="text-5xl font-bold text-green-600 mb-4">
        Heading 2 (5xl)
      </h2>
      <h3 className="text-4xl font-bold text-red-600 mb-4">
        Heading 3 (4xl)
      </h3>
      <h4 className="text-3xl font-bold text-purple-600 mb-4">
        Heading 4 (3xl)
      </h4>
      <p className="text-xl text-gray-700">
        Normal paragraph text (xl)
      </p>
      <p className="text-sm text-gray-500">
        Small text (sm)
      </p>
    </div>
  );
}
