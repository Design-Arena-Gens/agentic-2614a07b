export type Sample = {
  slug: string;
  title: string;
  description: string;
  poster?: string;
  hls: string;
};

export const samples: Sample[] = [
  {
    slug: "big-buck-bunny",
    title: "Big Buck Bunny",
    description: "A giant rabbit exacts revenge on a gang of rodents.",
    poster: "https://peach.blender.org/wp-content/uploads/bbb-splash.png?x11217",
    hls: "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8"
  },
  {
    slug: "tears-of-steel",
    title: "Tears of Steel",
    description: "A science fiction short film by the Blender Institute.",
    poster: "https://mango.blender.org/wp-content/uploads/2013/05/tears_of_steel.jpg",
    hls: "https://test-streams.mux.dev/tears-of-steel/playlist.m3u8"
  },
  {
    slug: "sintel",
    title: "Sintel",
    description: "An orphan girl who is searching for a baby dragon.",
    poster: "https://durian.blender.org/wp-content/uploads/2010/05/sintel_poster.jpg",
    hls: "https://bitdash-a.akamaihd.net/content/sintel/hls/playlist.m3u8"
  }
];
