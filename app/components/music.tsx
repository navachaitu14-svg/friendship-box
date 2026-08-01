"use client";

export default function Music() {
  return (
    <div className="space-y-8">

      <p className="text-gray-300 leading-8 text-lg">
        Play these songs while exploring this package 
      </p>

      <a
        href="https://open.spotify.com/track/3B5UbSndRz907IZhhmUfLi?si=cd2d46aec2cb48c7"
        target="_blank"
        rel="noopener noreferrer"
        className="block rounded-2xl bg-green-600 hover:bg-green-500 transition p-6"
      >
        <h3 className="text-2xl font-bold">
          🎵 just remember
        </h3>

        <p className="text-green-100 mt-2">
          SONG 1
        </p>
      </a>

      <a
        href="https://open.spotify.com/track/7eQl3Yqv35ioqUfveKHitE?si=629ef3a9ff344c90"
        target="_blank"
        rel="noopener noreferrer"
        className="block rounded-2xl bg-green-600 hover:bg-green-500 transition p-6"
      >
        <h3 className="text-2xl font-bold">
          🎵 SONG 2
        </h3>

        <p className="text-green-100 mt-2">
          Open in Spotify
        </p>
      </a>

    </div>
  );
}