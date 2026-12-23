import Image from "next/image";

export default function Home() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8">Blur Placeholder</h1>
      
      <div className="relative w-full h-64">
        <Image
          src="/next.svg"
          alt="Image with blur"
          fill
          className="object-contain"
          placeholder="blur"
          blurDataURL="/placeholder.png"
        />
      </div>
    </div>
  );
}
