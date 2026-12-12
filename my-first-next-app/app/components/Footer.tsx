import Link from "next/link";

// Day04: Footer component — 3 column grid + copyright
export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-display text-xl font-bold mb-4">About</h3>
            <p className="text-gray-400">
              Hum modern web technologies se fast aur beautiful websites banate
              hain.
            </p>
          </div>
          <div>
            <h3 className="font-display text-xl font-bold mb-4">Links</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-white transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="hover:text-white transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="hover:text-white transition-colors"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-white transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-display text-xl font-bold mb-4">Contact</h3>
            <p className="text-gray-400">info@mysite.com</p>
            <p className="text-gray-400">+92 300 1234567</p>
            <p className="text-gray-400">Karachi, Pakistan</p>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2026 MySite. Built with Next.js 16 + Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
}
