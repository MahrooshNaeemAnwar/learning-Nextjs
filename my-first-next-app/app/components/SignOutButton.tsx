"use client";

import { signOut } from "@/app/lib/auth-actions";

// Day22: Sign Out button — server action ko form se call karta hai
export default function SignOutButton() {
  return (
    <form action={signOut}>
      <button
        type="submit"
        className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-600 transition-colors"
      >
        Sign Out
      </button>
    </form>
  );
}
