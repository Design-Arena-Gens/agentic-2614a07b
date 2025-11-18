import PosterCard from "./PosterCard";
import { TmdbMovie } from "@/lib/tmdb";

export default function Row({ title, items }: { title: string; items: TmdbMovie[] }) {
  return (
    <section className="mt-6">
      <h2 className="mb-3 px-1 text-lg font-semibold text-white">{title}</h2>
      <div className="flex gap-3 overflow-x-auto pb-2 [scrollbar-width:none] [-ms-overflow-style:none]">
        {items.map((m) => (
          <PosterCard key={m.id} movie={m} />
        ))}
      </div>
    </section>
  );
}
