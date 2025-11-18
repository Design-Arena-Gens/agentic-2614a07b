export const dynamic = 'force-dynamic';
import { getYoutubeTrailerKeyFromDetails, imageUrl } from "@/lib/tmdb";
import WatchlistButton from "@/components/WatchlistButton";

async function getDetails(id: string) {
  const res = await fetch(`/api/tmdb/movie/${id}`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to load movie");
  return res.json();
}

export default async function MovieDetail({ params }: { params: { id: string } }) {
  const details = await getDetails(params.id);
  const title = details.title || details.name || "Untitled";
  const poster = imageUrl(details.poster_path, "w342");
  const backdrop = imageUrl(details.backdrop_path, "w780");
  const ytKey = details.youtubeTrailerKey ?? getYoutubeTrailerKeyFromDetails(details);

  return (
    <main className="pb-16 pt-24">
      <div className="relative overflow-hidden rounded-xl">
        {backdrop ? (
          <img src={backdrop} alt={title} className="h-[40vh] w-full object-cover" />
        ) : (
          <div className="h-[40vh] w-full bg-gradient-to-b from-neutral-800 to-black" />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black" />
        <div className="absolute bottom-4 left-4 right-4 md:left-8 md:right-8">
          <h1 className="text-3xl font-extrabold">{title}</h1>
        </div>
      </div>
      <div className="mt-6 grid grid-cols-1 items-start gap-6 md:grid-cols-3">
        <div className="md:col-span-2">
          {ytKey ? (
            <div className="aspect-video overflow-hidden rounded-lg">
              <iframe
                src={`https://www.youtube.com/embed/${ytKey}`}
                title="Trailer"
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          ) : (
            <div className="rounded-lg border border-neutral-800 p-4 text-neutral-300">No trailer available.</div>
          )}
        </div>
        <div className="md:col-span-1">
          <h2 className="text-lg font-semibold">Overview</h2>
          <p className="mt-2 text-neutral-300">{details.overview || "No overview available."}</p>
          <div className="mt-4">
            <WatchlistButton movieId={Number(params.id)} title={title} poster={poster ?? undefined} />
          </div>
        </div>
      </div>
    </main>
  );
}
