import { NextResponse } from "next/server";
import { searchMovies, hasApiKey } from "@/lib/tmdb";
import mock from "@/data/mock.json";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q") || "";
  if (!hasApiKey()) {
    const filtered = q ? { results: (mock as any).results.filter((m: any) => (m.title||"").toLowerCase().includes(q.toLowerCase())) } : mock;
    return NextResponse.json(filtered, { headers: { "x-mock": "1" } });
  }
  const data = await searchMovies(q, 1);
  return NextResponse.json(data);
}
