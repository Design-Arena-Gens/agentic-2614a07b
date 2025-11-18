import { NextRequest, NextResponse } from "next/server";

export async function GET(_: NextRequest, context: { params: Promise<{ user: string }> }) {
  try {
    const { user } = await context.params;
    const { sql } = await import("@vercel/postgres");
    await sql`CREATE TABLE IF NOT EXISTS watchlist (user_id text NOT NULL, movie_id int NOT NULL, title text, poster text, PRIMARY KEY (user_id, movie_id));`;
    const { rows } = await sql<{ movie_id: number; title: string | null; poster: string | null }>`SELECT movie_id, title, poster FROM watchlist WHERE user_id = ${user}`;
    return NextResponse.json({ items: rows });
  } catch (e) {
    return NextResponse.json({ items: [] }, { headers: { "x-db": "disabled" } });
  }
}

export async function POST(request: NextRequest, context: { params: Promise<{ user: string }> }) {
  try {
    const { user } = await context.params;
    const body = await request.json();
    const { movie_id, title, poster } = body as { movie_id: number; title?: string; poster?: string };
    const { sql } = await import("@vercel/postgres");
    await sql`CREATE TABLE IF NOT EXISTS watchlist (user_id text NOT NULL, movie_id int NOT NULL, title text, poster text, PRIMARY KEY (user_id, movie_id));`;
    await sql`INSERT INTO watchlist (user_id, movie_id, title, poster) VALUES (${user}, ${movie_id}, ${title ?? null}, ${poster ?? null}) ON CONFLICT (user_id, movie_id) DO NOTHING;`;
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ ok: false, error: "db_disabled" }, { status: 200, headers: { "x-db": "disabled" } });
  }
}

export async function DELETE(request: NextRequest, context: { params: Promise<{ user: string }> }) {
  try {
    const { user } = await context.params;
    const { searchParams } = new URL(request.url);
    const movie_id = Number(searchParams.get("movie_id"));
    const { sql } = await import("@vercel/postgres");
    await sql`DELETE FROM watchlist WHERE user_id = ${user} AND movie_id = ${movie_id}`;
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ ok: false, error: "db_disabled" }, { status: 200, headers: { "x-db": "disabled" } });
  }
}
