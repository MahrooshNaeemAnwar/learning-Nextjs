export default function Hero() {
  return (
    <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white py-12 md:py-20">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4">
          Hero Title
        </h1>
        <p className="text-base md:text-lg lg:text-xl mb-6">
          Responsive hero section with different text sizes
        </p>
        <button className="bg-white text-blue-500 px-4 py-2 md:px-8 md:py-3 rounded font-bold">
          Get Started
        </button>
      </div>
    </div>
  );
}
