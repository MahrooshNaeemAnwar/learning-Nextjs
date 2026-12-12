import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

// Day12: Page-specific metadata
export const metadata: Metadata = {
  title: "About",
  description: "Humara mission, stats aur team — My ke baare mein jaano.",
};

// Day04: About page — content + stats + image placeholder
export default function AboutPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <h1 className="font-display text-4xl font-bold mb-8">About Us</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left - Content */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Humara Mission</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Hum modern web technologies use karke fast aur beautiful websites
            banate hain.
          </p>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Humara goal hai har client ko best quality dena — performance,
            accessibility aur design, teeno mein.
          </p>

          {/* Stats (Day04) */}
          <div className="flex gap-8 mb-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">50+</div>
              <div className="text-gray-600 dark:text-gray-400 text-sm">
                Projects
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">30+</div>
              <div className="text-gray-600 dark:text-gray-400 text-sm">
                Clients
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600">5+</div>
              <div className="text-gray-600 dark:text-gray-400 text-sm">
                Years
              </div>
            </div>
          </div>

          <Link
            href="/contact"
            className="inline-block bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors"
          >
            Contact Us
          </Link>
        </div>

        {/* Right - Image (Day07: next/image fill) */}
        <div className="relative bg-gradient-to-r from-blue-400 to-purple-500 rounded-lg min-h-[280px]">
          <Image
            src="/globe.svg"
            alt="Our global reach"
            fill
            className="object-contain p-8"
          />
        </div>
      </div>
    </div>
  );
}
