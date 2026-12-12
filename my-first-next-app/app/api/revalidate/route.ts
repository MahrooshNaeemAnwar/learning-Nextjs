import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";

// Day20: On-demand revalidation — POST se "posts" tag invalidate hota hai
// (v16: revalidateTag ab doosra cacheLife profile argument leta hai)
export async function POST() {
  revalidateTag("posts", "max");
  return NextResponse.json({ revalidated: true, time: Date.now() });
}
