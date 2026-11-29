import Image from 'next/image';

export default function HomePage() {
  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold mb-6">Image Optimization</h1>
      <div className="grid grid-cols-2 gap-4">
        <div className="relative h-64">
          <Image
            src="/placeholder.jpg"
            alt="Placeholder"
            fill
            className="object-cover rounded-lg"
          />
        </div>
        <div className="relative h-64">
          <Image
            src="/placeholder2.jpg"
            alt="Placeholder 2"
            width={400}
            height={300}
            className="rounded-lg"
          />
        </div>
      </div>
    </div>
  );
}
