import Image from "next/image";

export default function Home() {
  return (
    <div>
      {/* Hero - Priority image (loads immediately) */}
      <div className="relative h-[500px]">
        <Image
          src="/vercel.svg"
          alt="Hero"
          fill
          className="object-contain"
          priority
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="text-5xl font-bold">Welcome!</h1>
        </div>
      </div>
      
      {/* Below fold - Lazy loaded */}
      <div className="max-w-6xl mx-auto p-8">
        <div className="grid grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="relative h-48">
              <Image
                src="/next.svg"
                alt={`Image ${i}`}
                fill
                className="object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
