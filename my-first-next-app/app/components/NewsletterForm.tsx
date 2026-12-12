"use client";

import { useActionState } from "react";
import { subscribeNewsletter, type FormState } from "@/app/actions";

const initialState: FormState = {};

// Day13: Newsletter form — useActionState ke saath server action
export default function NewsletterForm() {
  const [state, formAction, pending] = useActionState(
    subscribeNewsletter,
    initialState
  );

  if (state.success) {
    return (
      <div className="bg-green-100 dark:bg-green-900 border border-green-400 text-green-700 dark:text-green-300 px-4 py-3 rounded-lg text-center">
        ✅ {state.message}
      </div>
    );
  }

  return (
    <form action={formAction} className="flex flex-col sm:flex-row gap-3">
      <input
        type="email"
        name="email"
        placeholder="your@email.com"
        required
        className="flex-1 px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:outline-none"
      />
      <button
        type="submit"
        disabled={pending}
        className="bg-blue-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-600 transition-colors disabled:opacity-50"
      >
        {pending ? "Subscribing..." : "Subscribe"}
      </button>
      {state.errors?.email && (
        <p className="text-red-500 text-sm w-full">{state.errors.email}</p>
      )}
    </form>
  );
}
