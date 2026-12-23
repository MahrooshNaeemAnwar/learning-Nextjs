import Image from "next/image";

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <div className="relative h-[400px] bg-gradient-to-r from-blue-500 to-purple-600">
        <div className="absolute inset-0 flex items-center justify-center text-white">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-4">
              Image & Font Demo
            </h1>
            <p className="text-xl">
              next/image aur next/font use kar rahe hain
            </p>
          </div>
        </div>
      </div>
      
      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        {/* Image Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8">Image Optimization</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="relative h-48 mb-4">
                <Image
                  src="/next.svg"
                  alt="Next.js"
                  fill
                  className="object-contain"
                />
              </div>
              <h3 className="text-xl font-bold">Automatic Optimization</h3>
              <p className="text-gray-600">
                Images automatically optimize ho jati hain.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="relative h-48 mb-4">
                <Image
                  src="/vercel.svg"
                  alt="Vercel"
                  fill
                  className="object-contain"
                />
              </div>
              <h3 className="text-xl font-bold">Lazy Loading</h3>
              <p className="text-gray-600">
                Images sirf tab load hoti hain jab dikhti hain.
              </p>
            </div>
          </div>
        </section>
        
        {/* Font Section */}
        <section>
          <h2 className="text-3xl font-bold mb-8">Font Optimization</h2>
          <div className="bg-white p-8 rounded-lg shadow">
            <p className="text-xl mb-4 font-sans">
              Inter font - Clean aur modern sans-serif
            </p>
            <p className="text-xl font-[family-name:var(--font-playfair)]">
              Playfair Display - Elegant serif font
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
