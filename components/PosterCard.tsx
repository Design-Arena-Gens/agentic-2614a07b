import { imageUrl, TmdbMovie } from "@/lib/tmdb";
import Link from "next/link";

export default function PosterCard({ movie }: { movie: TmdbMovie }) {
  const title = movie.title || movie.name || "Untitled";
  const poster = imageUrl(movie.poster_path, "w342");
  return (
    <Link href={`/movie/${movie.id}`} className="group relative block w-[150px] shrink-0">
      <div className="aspect-[2/3] overflow-hidden rounded-md bg-neutral-800">
        {poster ? (
          <img src={poster} alt={title} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-neutral-400">No Image</div>
        )}
      </div>
      <div className="mt-2 line-clamp-1 text-sm text-neutral-200">{title}</div>
    </Link>
  );
}
