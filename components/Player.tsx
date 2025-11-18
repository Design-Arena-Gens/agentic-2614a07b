"use client";
import Hls from "hls.js";
import { useEffect, useRef, useState } from "react";

export default function Player({ src, poster }: { src: string; poster?: string }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [levels, setLevels] = useState<Array<{ height: number; bitrate: number }>>([]);
  const [currentLevel, setCurrentLevel] = useState<number>(-1);
  const hlsRef = useRef<Hls | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (Hls.isSupported()) {
      const hls = new Hls({ autoStartLoad: true });
      hlsRef.current = hls;
      hls.loadSource(src);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        const ls = hls.levels.map((l) => ({ height: l.height, bitrate: l.bitrate }));
        setLevels(ls);
        setCurrentLevel(hls.currentLevel);
      });
      hls.on(Hls.Events.LEVEL_SWITCHED, (_, data) => setCurrentLevel(data.level));
      return () => {
        hls.destroy();
        hlsRef.current = null;
      };
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = src;
    }
  }, [src]);

  return (
    <div className="w-full">
      <div className="relative aspect-video overflow-hidden rounded-lg bg-black">
        <video ref={videoRef} poster={poster} controls playsInline className="h-full w-full" />
      </div>
      {levels.length > 0 && (
        <div className="mt-2 flex items-center gap-2 text-sm text-neutral-200">
          <span>Quality:</span>
          <select
            className="rounded bg-neutral-800 px-2 py-1"
            value={currentLevel}
            onChange={(e) => {
              const level = Number(e.target.value);
              const hls = hlsRef.current;
              if (hls) hls.currentLevel = level;
            }}
          >
            <option value={-1}>Auto</option>
            {levels.map((l, idx) => (
              <option key={idx} value={idx}>{l.height}p</option>
            ))}
          </select>
        </div>
      )}
    </div>
  );
}
