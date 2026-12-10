export default function AboutPage() {
  return (
    <div className="prose max-w-none">
      <h1 className="text-4xl font-bold mb-6">About This Blog</h1>
      <p className="text-lg text-gray-600 mb-4">
        Welcome to my blog! This is a Next.js application built with:
      </p>
      <ul className="list-disc list-inside text-gray-600 mb-4">
        <li>Next.js 15 with App Router</li>
        <li>Tailwind CSS</li>
        <li>Prisma ORM</li>
        <li>PostgreSQL</li>
      </ul>
      <p className="text-gray-600">
        Built as a capstone project for the 30-day Next.js course.
      </p>
    </div>
  );
}
