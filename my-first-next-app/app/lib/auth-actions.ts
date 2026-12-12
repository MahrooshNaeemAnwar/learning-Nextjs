"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

// Day22: Sign In / Sign Out server actions (demo credentials based auth)
export type AuthState = {
  error?: string;
};

export async function signIn(
  prevState: AuthState | undefined,
  formData: FormData
): Promise<AuthState> {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const from = formData.get("from") as string | null;

  // Demo credentials — NextAuth ki jagah simple cookie auth
  if (email !== "demo@mysite.com" || password !== "demo123") {
    return {
      error: "Invalid credentials. Demo: demo@mysite.com / demo123",
    };
  }

  const cookieStore = await cookies();
  cookieStore.set(
    "session",
    JSON.stringify({
      name: "Mahroosh",
      email: "demo@mysite.com",
      role: "admin",
    }),
    {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24, // 1 din
    }
  );

  revalidatePath("/", "layout");

  // Open redirect se bachne ke liye sirf internal dashboard paths allow karo
  const destination =
    from && from.startsWith("/dashboard") && !from.startsWith("//")
      ? from
      : "/dashboard";
  redirect(destination);
}

export async function signOut() {
  const cookieStore = await cookies();
  cookieStore.delete("session");

  revalidatePath("/", "layout");
  redirect("/");
}
