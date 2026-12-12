import { NextRequest, NextResponse } from "next/server";
import { createItem, listItems } from "@/app/lib/items";

// Day14: Items API — GET (list) aur POST (create)
export async function GET() {
  return NextResponse.json(listItems());
}

export async function POST(request: NextRequest) {
  const body = await request.json();

  if (!body.name || typeof body.price !== "number") {
    return NextResponse.json(
      { error: "name (string) aur price (number) required hain" },
      { status: 400 }
    );
  }

  const item = createItem({ name: body.name, price: body.price });
  return NextResponse.json(item, { status: 201 });
}
