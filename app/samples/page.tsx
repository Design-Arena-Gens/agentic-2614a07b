import Link from "next/link";
import Player from "@/components/Player";
import { samples } from "@/data/samples";

export default function SamplesPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 pb-16 pt-24">
      <h1 className="text-2xl font-bold text-white">Sample Movies (Public Domain / Test Streams)</h1>
      <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
        {samples.map((s) => (
          <div key={s.slug} className="rounded-lg border border-neutral-800 bg-neutral-900 p-4">
            <h2 className="text-lg font-semibold text-white">{s.title}</h2>
            <p className="mt-1 text-sm text-neutral-300">{s.description}</p>
            <div className="mt-3">
              <Player src={s.hls} poster={s.poster} />
            </div>
            <div className="mt-3 text-sm text-neutral-300">
              <Link href={`/samples/${s.slug}`} className="underline">Open full page</Link>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
