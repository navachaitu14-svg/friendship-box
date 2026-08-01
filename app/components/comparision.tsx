"use client";

import Image from "next/image";

export default function Comparision() {
  return (
    <section className="relative min-h-screen overflow-hidden">

      <Image
        src="/assets/objects/comparision.png"
        alt="Comparison"
        fill
        className="object-cover"
      />

      <div className="absolute inset-0 bg-black/25" />

      <div className="absolute top-16 left-1/2 -translate-x-1/2 text-center text-white">

        <p className="tracking-[8px] uppercase text-sm opacity-80">
          Chapter 02
        </p>

        <h1 className="mt-5 text-6xl font-bold">
          Getting To
          <br />
          Know Each Other
        </h1>

      </div>

    </section>
  );
}