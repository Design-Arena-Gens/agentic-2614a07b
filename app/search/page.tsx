"use client";
import { useEffect, useState } from "react";
import PosterCard from "@/components/PosterCard";
import { TmdbMovie } from "@/lib/tmdb";

export default function SearchPage() {
  const [q, setQ] = useState("");
  const [results, setResults] = useState<TmdbMovie[]>([]);
  useEffect(() => {
    const t = setTimeout(async () => {
      const res = await fetch(`/api/tmdb/search?q=${encodeURIComponent(q)}`);
      if (res.ok) {
        const data = await res.json();
        setResults(data.results || []);
      }
    }, 300);
    return () => clearTimeout(t);
  }, [q]);
  return (
    <main className="mx-auto max-w-7xl px-1 pb-16 pt-24">
      <div className="flex items-center gap-3">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search movies..."
          className="w-full rounded-md border border-neutral-800 bg-neutral-900 px-3 py-2 text-white placeholder-neutral-400"
        />
      </div>
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6">
        {results.map((m) => (
          <PosterCard key={m.id} movie={m} />
        ))}
      </div>
    </main>
  );
}
