import { imageUrl, TmdbMovie } from "@/lib/tmdb";
import Link from "next/link";

export default function Hero({ movie }: { movie: TmdbMovie }) {
  const title = movie.title || movie.name || "Untitled";
  const backdrop = imageUrl(movie.backdrop_path, "w780");
  return (
    <section className="relative h-[60vh] md:h-[70vh] w-full overflow-hidden rounded-xl">
      {backdrop ? (
        <img src={backdrop} alt={title} className="absolute inset-0 h-full w-full object-cover" />
      ) : (
        <div className="absolute inset-0 h-full w-full bg-gradient-to-b from-neutral-800 to-black" />
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black" />
      <div className="relative z-10 p-6 md:p-10 max-w-3xl">
        <h1 className="text-3xl md:text-5xl font-extrabold text-white drop-shadow">{title}</h1>
        <p className="mt-3 line-clamp-3 text-sm md:text-base text-neutral-200">{movie.overview}</p>
        <div className="mt-5 flex gap-3">
          <Link href={`/movie/${movie.id}`} className="inline-flex items-center rounded bg-white px-4 py-2 text-black font-semibold">Details</Link>
          <Link href="/samples" className="inline-flex items-center rounded bg-neutral-700/70 px-4 py-2 text-white">Watch Samples</Link>
        </div>
      </div>
    </section>
  );
}
