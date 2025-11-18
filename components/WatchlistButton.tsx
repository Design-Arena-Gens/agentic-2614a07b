"use client";
import { useState } from "react";

export default function WatchlistButton({ movieId, title, poster }: { movieId: number; title?: string; poster?: string }) {
  const [saved, setSaved] = useState(false);
  const user = "guest";
  async function add() {
    await fetch(`/api/watchlist/${user}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ movie_id: movieId, title, poster }),
    });
    setSaved(true);
  }
  async function remove() {
    await fetch(`/api/watchlist/${user}?movie_id=${movieId}`, { method: "DELETE" });
    setSaved(false);
  }
  return (
    <button
      onClick={() => (saved ? remove() : add())}
      className={`inline-flex items-center rounded px-3 py-2 text-sm font-semibold ${saved ? "bg-green-600" : "bg-red-600"}`}
    >
      {saved ? "Saved" : "+ My List"}
    </button>
  );
}
