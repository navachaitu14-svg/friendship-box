"use client";

import { useState } from "react";

import IntroBox from "./components/introBox";
import FloatingObjects from "./components/floatingObjects";
import Popup from "./components/popup";
import Letter from "./components/letter";
import Music from "./components/music";
import Album from "../public/assets/album";
import Future from "./components/futurepage";
import FutureVision from "./components/futurepage";

export default function Home() {
  const [opened, setOpened] = useState(false);
  const [selected, setSelected] = useState("");

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-black text-white overflow-hidden">

      {!opened ? (

        <IntroBox
          onOpen={() => setOpened(true)}
        />

      ) : (

        <>

          {/* Header */}

          <div className="absolute top-10 left-0 right-0 text-center z-10">

            <h1 className="text-5xl font-bold">
              A Little Box of Memories
            </h1>

            <p className="text-gray-400 mt-3">
              Open anything ❤️
            </p>

          </div>

          {/* Floating Items */}

          <FloatingObjects
            onSelect={setSelected}
          />
{selected !== "" && (

  <Popup
    isOpen={true}
    onClose={() => setSelected("")}
    title={
      selected === "note"
        ? "💌 Happy Friendship Day"
        : selected === "music"
        ? "🎵 Our Playlist"
        : selected === "album"
        ? "😂 Memes We Lived"
        : selected === "polaroid"
        ? "📸 Drawing"
        : "🔒 Chaos Files"
    }
  >

    {selected === "note" && <Letter />}

    {selected === "music" && <Music />}

    {selected === "album" && <Album />}

    {selected === "polaroid" && (
      <div className="text-center">
        <p>Drawing coming soon...</p>
      </div>
    )}

    {selected === "chaos" && <FutureVision />}

  </Popup>

)}

                   

                      </>

      )}

    </main>

  );
}