"use client";

type Props = {
  onOpen: () => void;
};

export default function IntroBox({ onOpen }: Props) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#07111f] via-[#0b1425] to-black">

      <div className="text-center">

        <img
          src="/assets/objects/box.png"
          alt="Package"
          className="w-80 mx-auto drop-shadow-[0_20px_40px_rgba(0,0,0,0.5)] hover:scale-105 transition duration-500"
        />

        <h1 className="text-5xl font-bold text-white mt-8">
          A Package Has Arrived
        </h1>

        <p className="text-yellow-300 mt-4 text-xl">
          To: PKR DON 🌻
        </p>

        <p className="text-gray-400 mt-1">
          From: chotu indian gunda (subbordinate) 
        </p>

        <button
          onClick={onOpen}
          className="mt-10 bg-yellow-300 text-black font-bold px-8 py-4 rounded-full hover:scale-110 transition duration-300 shadow-xl"
        >
          Open Package 🎁
        </button>

      </div>

    </div>
  );
}