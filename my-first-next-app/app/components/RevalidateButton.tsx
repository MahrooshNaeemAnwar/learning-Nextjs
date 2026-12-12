"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

// Day20: Revalidation button — API route ko POST karke tag revalidate
export default function RevalidateButton() {
  const [status, setStatus] = useState<string | null>(null);
  const router = useRouter();

  async function handleRevalidate() {
    setStatus("Revalidating...");
    try {
      const res = await fetch("/api/revalidate", { method: "POST" });
      const data = await res.json();

      if (data.revalidated) {
        setStatus("✅ Revalidated! Page refresh ho raha hai...");
        router.refresh();
      } else {
        setStatus("❌ Revalidation failed");
      }
    } catch {
      setStatus("❌ Network error");
    }
  }

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={handleRevalidate}
        disabled={status === "Revalidating..."}
        className="bg-purple-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-purple-600 transition-colors disabled:opacity-50"
      >
        {status === "Revalidating..." ? "Revalidating..." : "Revalidate Now"}
      </button>
      {status && <span className="text-sm text-gray-500">{status}</span>}
    </div>
  );
}
