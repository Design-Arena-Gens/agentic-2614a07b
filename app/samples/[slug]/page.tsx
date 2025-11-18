import { notFound } from "next/navigation";
import Player from "@/components/Player";
import { samples } from "@/data/samples";

export default function SampleDetail({ params }: { params: { slug: string } }) {
  const sample = samples.find((s) => s.slug === params.slug);
  if (!sample) return notFound();
  return (
    <main className="mx-auto max-w-5xl px-4 pb-16 pt-24">
      <h1 className="text-2xl font-bold text-white">{sample.title}</h1>
      <p className="mt-1 text-neutral-300">{sample.description}</p>
      <div className="mt-4">
        <Player src={sample.hls} poster={sample.poster} />
      </div>
    </main>
  );
}
