import Image from "next/image";
import Link from "next/link";
import NewsletterForm from "./components/NewsletterForm";

// Day01/Day04/Day09: Home page — hero + features + responsive layout
const features = [
  {
    icon: "🚀",
    title: "Fast",
    description: "Next.js App Router aur Turbopack se lightning fast performance.",
  },
  {
    icon: "🔒",
    title: "Secure",
    description: "Proxy middleware aur httpOnly cookies se protected routes.",
  },
  {
    icon: "📱",
    title: "Responsive",
    description: "Tailwind breakpoints se har device pe perfect layout.",
  },
];

export default function Home() {
  return (
    <div>
      {/* Hero Section (Day04 + Day09 responsive) */}
      <section className="bg-gradient-to-r from-blue-500 to-purple-600 text-white py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold mb-4">
            Welcome to MySite
          </h1>
          <p className="text-base md:text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Fast, modern aur responsive websites banane ka complete package 
            
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/about"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors"
            >
              About Us
            </Link>
            <Link
              href="/services"
              className="border-2 border-white px-8 py-3 rounded-lg font-bold hover:bg-white/10 transition-colors"
            >
              Our Services
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid (Day01/Day03 cards) */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="font-display text-3xl font-bold text-center mb-12">
          Our Features
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow text-center"
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-gray-600 dark:text-gray-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Images & Fonts (Day07: next/image + next/font) */}
      <section className="bg-gray-50 dark:bg-gray-900 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="font-display text-3xl font-bold mb-8 text-center">
            Optimized Images & Fonts
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
              <div className="relative h-40 mb-4 bg-gray-50 dark:bg-gray-900 rounded">
                <Image
                  src="/next.svg"
                  alt="Next.js logo"
                  fill
                  className="object-contain p-4"
                />
              </div>
              <h3 className="text-xl font-bold mb-2">next/image</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Images automatically optimize hoti hain aur lazy load hoti hain.
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
              <div className="relative h-40 mb-4 bg-gray-50 dark:bg-gray-900 rounded">
                <Image
                  src="/vercel.svg"
                  alt="Vercel logo"
                  fill
                  className="object-contain p-4"
                />
              </div>
              <h3 className="text-xl font-bold mb-2">next/font</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Inter aur Playfair Display self-host hoti hain — zero layout
                shift.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter (Day13: Server Action form) */}
      <section className="max-w-6xl mx-auto px-4 py-16 text-center">
        <h2 className="font-display text-3xl font-bold mb-4">Stay Updated</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Weekly Next.js tips aur updates seedha aapke inbox mein.
        </p>
        <div className="max-w-md mx-auto">
          <NewsletterForm />
        </div>
      </section>
    </div>
  );
}
