"use client";

import { useActionState } from "react";
import { submitContact, type FormState } from "@/app/actions";

const initialState: FormState = {};

// Day13/Day16: Contact form — server action + validation errors
export default function ContactForm() {
  const [state, formAction, pending] = useActionState(
    submitContact,
    initialState
  );

  if (state.success) {
    return (
      <div className="bg-green-100 dark:bg-green-900 border border-green-400 text-green-700 dark:text-green-300 px-4 py-3 rounded-lg">
        <p className="font-bold">Success!</p>
        <p>{state.message}</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2">
          Name
        </label>
        <input
          type="text"
          name="name"
          placeholder="Your name"
          className={`w-full px-4 py-2 border rounded-lg bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:outline-none ${
            state.errors?.name ? "border-red-500" : "border-gray-300 dark:border-gray-600"
          }`}
        />
        {state.errors?.name && (
          <p className="text-red-500 text-sm mt-1">{state.errors.name}</p>
        )}
      </div>
      <div>
        <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2">
          Email
        </label>
        <input
          type="email"
          name="email"
          placeholder="your@email.com"
          className={`w-full px-4 py-2 border rounded-lg bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:outline-none ${
            state.errors?.email ? "border-red-500" : "border-gray-300 dark:border-gray-600"
          }`}
        />
        {state.errors?.email && (
          <p className="text-red-500 text-sm mt-1">{state.errors.email}</p>
        )}
      </div>
      <div>
        <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2">
          Message
        </label>
        <textarea
          name="message"
          rows={4}
          placeholder="Your message"
          className={`w-full px-4 py-2 border rounded-lg bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:outline-none ${
            state.errors?.message
              ? "border-red-500"
              : "border-gray-300 dark:border-gray-600"
          }`}
        ></textarea>
        {state.errors?.message && (
          <p className="text-red-500 text-sm mt-1">{state.errors.message}</p>
        )}
      </div>
      <button
        type="submit"
        disabled={pending}
        className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50"
      >
        {pending ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
