import Image from 'next/image';

export default function DynamicBgPage() {
  return (
    <div className="relative min-h-screen">
      <Image
        src="/background.jpg"
        alt="Background"
        fill
        className="object-cover -z-10"
      />
      <div className="relative z-10 p-4">
        <h1 className="text-4xl font-bold">Content over background</h1>
      </div>
    </div>
  );
}
