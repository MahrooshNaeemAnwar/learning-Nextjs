import { cookies } from "next/headers";

// Day22: Session helper — httpOnly cookie se user session padhta hai
export type Session = {
  name: string;
  email: string;
  role: string;
};

export async function getSession(): Promise<Session | null> {
  const cookieStore = await cookies();
  const raw = cookieStore.get("session")?.value;
  if (!raw) return null;

  try {
    return JSON.parse(raw) as Session;
  } catch {
    return null;
  }
}
