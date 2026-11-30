import Image from 'next/image';

export default function ResponsiveImagesPage() {
  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold mb-6">Responsive Images</h1>
      <div className="relative w-full h-64 md:h-96">
        <Image
          src="/hero.jpg"
          alt="Hero"
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover rounded-lg"
        />
      </div>
    </div>
  );
}
