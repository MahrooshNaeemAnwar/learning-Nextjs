import type { Metadata } from "next";
import ContactForm from "../components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Humse rabta karo — address, phone aur contact form.",
};

// Day04/Day13: Contact page — info + server action form
export default function ContactPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <h1 className="font-display text-4xl font-bold mb-8">Contact Us</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Contact Info */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Get in Touch</h2>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="text-2xl">📍</div>
              <div>
                <div className="font-bold">Address</div>
                <div className="text-gray-600 dark:text-gray-400">
                  Karachi, Pakistan
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-2xl">📧</div>
              <div>
                <div className="font-bold">Email</div>
                <div className="text-gray-600 dark:text-gray-400">
                  info@mysite.com
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-2xl">📞</div>
              <div>
                <div className="font-bold">Phone</div>
                <div className="text-gray-600 dark:text-gray-400">
                  +92 300 1234567
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form (Day13: Server Action + validation) */}
        <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-md border border-gray-100 dark:border-gray-800">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
