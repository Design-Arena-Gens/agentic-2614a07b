export const dynamic = 'force-dynamic';
import Hero from "@/components/Hero";
import Row from "@/components/Row";
import { TmdbMovie } from "@/lib/tmdb";

async function getJson<T>(path: string): Promise<T> {
  const res = await fetch(path, { next: { revalidate: 60 } });
  if (!res.ok) throw new Error("Failed to fetch");
  return res.json();
}

export default async function Home() {
  const [nowPlaying, trending, topRated] = await Promise.all([
    getJson<{ results: TmdbMovie[] }>("/api/tmdb/now-playing"),
    getJson<{ results: TmdbMovie[] }>("/api/tmdb/trending"),
    getJson<{ results: TmdbMovie[] }>("/api/tmdb/top-rated"),
  ]);
  const heroMovie = nowPlaying.results[0] || trending.results[0] || topRated.results[0];
  return (
    <div className="pb-12">
      {heroMovie && <Hero movie={heroMovie} />}
      <Row title="Now Playing" items={nowPlaying.results} />
      <Row title="Trending" items={trending.results} />
      <Row title="Top Rated" items={topRated.results} />
    </div>
  );
}
