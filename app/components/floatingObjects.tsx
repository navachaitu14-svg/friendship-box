"use client";

type Props = {
  onSelect: (item: string) => void;
};

export default function FloatingObjects({ onSelect }: Props) {
  return (
    <div className="absolute inset-0">

      {/* Envelope */}
      <button
        onClick={() => onSelect("note")}
        className="absolute left-[18%] top-[18%]
        hover:scale-110 hover:-rotate-6
        transition duration-300"
      >
        <img
          src="/assets/objects/envelope.png"
          className="w-52 drop-shadow-2xl"
        />
      </button>

      {/* CD */}
      <button
        onClick={() => onSelect("music")}
        className="absolute right-[18%] top-[20%]
        hover:scale-110 hover:rotate-12
        transition duration-300"
      >
        <img
          src="/assets/objects/cd.png"
          className="w-44 drop-shadow-2xl"
        />
      </button>

      {/* Album */}
      <button
        onClick={() => onSelect("album")}
        className="absolute left-[16%] bottom-[12%]
        hover:scale-110 hover:-rotate-3
        transition duration-300"
      >
        <img
          src="/assets/objects/album.png"
          className="w-60 drop-shadow-2xl"
        />
      </button>

      {/* Chaos Folder */}
      <button
        onClick={() => onSelect("chaos")}
        className="absolute right-[14%] bottom-[10%]
        hover:scale-110 hover:rotate-3
        transition duration-300"
      >
        <img
          src="/assets/objects/chaos.png"
          className="w-56 drop-shadow-2xl"
        />
      </button>

      {/* Polaroid */}
      <button
        onClick={() => onSelect("polaroid")}
        className="absolute left-1/2 top-1/2
        -translate-x-1/2 -translate-y-1/2
        hover:scale-110 hover:-rotate-2
        transition duration-300"
      >
        <img
          src="/assets/objects/polaroid.png"
          className="w-44 drop-shadow-2xl"
        />
      </button>

    </div>
  );
}