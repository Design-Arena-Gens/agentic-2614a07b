export type TmdbMovie = {
  id: number;
  title?: string;
  name?: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date?: string;
  first_air_date?: string;
  vote_average: number;
};

const TMDB_BASE = "https://api.themoviedb.org/3";

function getApiKey(): string | null {
  if (process.env.TMDB_API_KEY && process.env.TMDB_API_KEY.trim().length > 0) return process.env.TMDB_API_KEY;
  return null;
}

export function imageUrl(path: string | null, size: "w92"|"w154"|"w185"|"w342"|"w500"|"w780"|"original" = "w500") {
  if (!path) return null;
  return `https://image.tmdb.org/t/p/${size}${path}`;
}

async function tmdbFetch<T>(endpoint: string, query?: Record<string, string | number | undefined>): Promise<T> {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error("TMDB_API_KEY not set");
  }
  const url = new URL(`${TMDB_BASE}${endpoint}`);
  url.searchParams.set("language", "en-US");
  if (query) {
    Object.entries(query).forEach(([k, v]) => {
      if (v !== undefined) url.searchParams.set(k, String(v));
    });
  }
  const res = await fetch(url.toString(), {
    headers: { Authorization: `Bearer ${apiKey}` },
    // Next.js fetch options for caching on server
    next: { revalidate: 60 },
  });
  if (!res.ok) {
    throw new Error(`TMDB error ${res.status}`);
  }
  return (await res.json()) as T;
}

export async function getTrending(page = 1) {
  return tmdbFetch<{ results: TmdbMovie[] }>(`/trending/movie/week`, { page });
}

export async function getNowPlaying(page = 1) {
  return tmdbFetch<{ results: TmdbMovie[] }>(`/movie/now_playing`, { page, region: "US" });
}

export async function getTopRated(page = 1) {
  return tmdbFetch<{ results: TmdbMovie[] }>(`/movie/top_rated`, { page });
}

export async function searchMovies(query: string, page = 1) {
  return tmdbFetch<{ results: TmdbMovie[] }>(`/search/movie`, { query, page, include_adult: 0 });
}

export async function getMovieDetails(movieId: string | number) {
  return tmdbFetch<any>(`/movie/${movieId}`, { append_to_response: "videos,images" });
}

export function getYoutubeTrailerKeyFromDetails(details: any): string | null {
  const videos = details?.videos?.results as Array<{ key: string; site: string; type: string }> | undefined;
  const trailer = videos?.find(v => v.site === "YouTube" && (v.type === "Trailer" || v.type === "Teaser"));
  return trailer?.key ?? null;
}

export function hasApiKey() {
  return !!getApiKey();
}
