import Image from 'next/image';

export default function HeroPage() {
  return (
    <div className="relative h-screen">
      <Image
        src="/hero.jpg"
        alt="Hero"
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <h1 className="text-6xl font-bold text-white">Hero Section</h1>
      </div>
    </div>
  );
}
