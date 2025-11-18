import { NextResponse } from "next/server";
import { getMovieDetails, hasApiKey, getYoutubeTrailerKeyFromDetails } from "@/lib/tmdb";

export async function GET(_: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  if (!hasApiKey()) {
    return NextResponse.json({
      id: Number(id),
      title: "Sample Movie",
      overview: "TMDB_API_KEY not set. Showing placeholder.",
      videos: { results: [] },
    }, { headers: { "x-mock": "1" } });
  }
  const details = await getMovieDetails(id);
  const ytKey = getYoutubeTrailerKeyFromDetails(details);
  return NextResponse.json({ ...details, youtubeTrailerKey: ytKey });
}
