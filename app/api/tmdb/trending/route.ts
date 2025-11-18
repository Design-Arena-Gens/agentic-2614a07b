import { NextResponse } from "next/server";
import { getTrending, hasApiKey } from "@/lib/tmdb";
import mock from "@/data/mock.json";

export async function GET() {
  if (!hasApiKey()) {
    return NextResponse.json(mock, { headers: { "x-mock": "1" } });
  }
  const data = await getTrending(1);
  return NextResponse.json(data);
}
