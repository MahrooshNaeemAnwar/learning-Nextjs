
"use client";

import { useActionState } from "react";
import Link from "next/link";
import { userRegister } from "./actions";

type RegisterState = {
  errors?: {
    name?: string;
    email?: string;
    password?: string;
  };
  success?: boolean;
};

const initialState: RegisterState = {};

export default function Register() {
  const [state, formAction, pending] = useActionState(
    userRegister,
    initialState
  );

  return (
    <div className="max-w-md bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 mx-auto my-12 p-8 rounded-xl shadow-lg">
      <h1 className="text-2xl text-center font-bold mb-6">Register</h1>
      <form action={formAction} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Name</label>
          <input type="text" name="name" className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 bg-white dark:bg-gray-900 focus:ring-2 focus:ring-blue-500 focus:outline-none" required />
          {state?.errors?.name && <p className="text-red-600 text-sm mt-1">{state.errors.name}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input type="email" name="email" className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 bg-white dark:bg-gray-900 focus:ring-2 focus:ring-blue-500 focus:outline-none" />
          {state?.errors?.email && <p className="text-red-600 text-sm mt-1">{state.errors.email}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Password</label>
          <input type="password" name="password" className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 bg-white dark:bg-gray-900 focus:ring-2 focus:ring-blue-500 focus:outline-none" />
          {state?.errors?.password && <p className="text-red-600 text-sm mt-1">{state.errors.password}</p>}
        </div>
        <button type="submit" disabled={pending} className="text-white w-full rounded-lg bg-blue-500 hover:bg-blue-600 px-4 py-2 disabled:opacity-50 transition-colors">
          {pending ? "Submitting..." : "Register"}
        </button>
        {state?.success && <p className="text-green-600 mt-3 font-medium">✅ Registration successful!</p>}
      </form>
      <p className="text-center text-sm text-gray-600 dark:text-gray-400 mt-4">
        Account hai?{" "}
        <Link href="/login" className="text-blue-500 hover:underline">
          Sign In
        </Link>
      </p>
    </div>
  );
}