import Image from "next/image";

export default function Home() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8">Image Practice</h1>
      
      {/* Basic Image */}
      <div className="mb-8">
        <h2 className="text-xl font-bold mb-4">Basic Image</h2>
        <Image
          src="/next.svg"
          alt="Next.js logo"
          width={200}
          height={100}
          className="border p-4"
        />
      </div>
    </div>
  );
}
