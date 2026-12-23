export default function Home() {
  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-4 font-[family-name:var(--font-playfair)]">
        Playfair Display Heading
      </h1>
      <p className="text-lg font-sans mb-8">
        Inter font paragraph text.
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="p-6 bg-white rounded-lg shadow">
          <h2 className="text-2xl font-bold mb-2 font-[family-name:var(--font-playfair)]">
            Elegant Heading
          </h2>
          <p className="font-sans text-gray-600">
            Clean body text with Inter font.
          </p>
        </div>
        <div className="p-6 bg-white rounded-lg shadow">
          <h2 className="text-2xl font-bold mb-2 font-[family-name:var(--font-playfair)]">
            Another Heading
          </h2>
          <p className="font-sans text-gray-600">
            Both fonts working together.
          </p>
        </div>
      </div>
    </div>
  );
}
