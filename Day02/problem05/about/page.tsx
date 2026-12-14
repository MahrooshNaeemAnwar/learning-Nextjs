import Link from "next/link";

export default function About() {
  return (
    <div className="min-h-screen bg-blue-50 p-8">
      <h1 className="text-4xl font-bold text-blue-600 mb-4">
        About Us
      </h1>
      <p className="text-lg text-gray-700 mb-6">
        Hum Next.js seekh rahe hain aur websites bana rahe hain.
      </p>
      
      {/* Back to Home Link */}
      <Link 
        href="/" 
        className="text-blue-500 hover:underline text-lg"
      >
        ← Back to Home
      </Link>
    </div>
  );
}
