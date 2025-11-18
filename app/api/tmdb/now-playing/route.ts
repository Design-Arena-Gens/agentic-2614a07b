import { NextResponse } from "next/server";
import { getNowPlaying, hasApiKey } from "@/lib/tmdb";
import mock from "@/data/mock.json";

export async function GET() {
  if (!hasApiKey()) {
    return NextResponse.json(mock, { headers: { "x-mock": "1" } });
  }
  const data = await getNowPlaying(1);
  return NextResponse.json(data);
}
