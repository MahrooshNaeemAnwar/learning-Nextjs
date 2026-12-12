"use client";

import { useActionState } from "react";
import Link from "next/link";
import { signIn, type AuthState } from "@/app/lib/auth-actions";

const initialState: AuthState = {};

// Day16/Day22: Login form — useActionState + server action validation
export default function LoginForm({ from }: { from?: string }) {
  const [state, formAction, pending] = useActionState(
    signIn,
    initialState
  );

  return (
    <div>
      <h1 className="font-display text-3xl font-bold mb-2 text-center">
        Sign In
      </h1>
      <p className="text-gray-600 dark:text-gray-400 text-center mb-6 text-sm">
        Protected dashboard ke liye login karo
      </p>

      <form action={formAction} className="space-y-4">
        {from && <input type="hidden" name="from" value={from} />}

        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            type="email"
            name="email"
            defaultValue="demo@mysite.com"
            className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 bg-white dark:bg-gray-900 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Password</label>
          <input
            type="password"
            name="password"
            defaultValue="demo123"
            className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 bg-white dark:bg-gray-900 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        {state.error && (
          <p className="text-red-500 text-sm bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-900 px-3 py-2 rounded">
            {state.error}
          </p>
        )}

        <button
          type="submit"
          disabled={pending}
          className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50"
        >
          {pending ? "Signing in..." : "Sign In"}
        </button>
      </form>

      <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-900 rounded-lg text-sm text-blue-800 dark:text-blue-300">
        <strong>Demo credentials:</strong>
        <br />
        demo@mysite.com / demo123
      </div>

      <p className="text-center text-sm text-gray-600 dark:text-gray-400 mt-4">
        Account nahi hai?{" "}
        <Link href="/register" className="text-blue-500 hover:underline">
          Register
        </Link>
      </p>
    </div>
  );
}
