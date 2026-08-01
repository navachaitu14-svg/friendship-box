"use client";
import Image from "next/image";
import Comparision from "./comparision";
export default function FutureVision() {
  return ( <> 
  
   {/* HERO */}

<section className="min-h-screen flex items-center justify-center px-8 bg-[#f8f4ec]">

  <div className="max-w-4xl text-center">

    <p className="uppercase tracking-[8px] text-[#9c8b6a] text-sm mb-6">
      CHAPTER 01
    </p>

    <h1 className="text-7xl font-bold text-[#2f2a24] leading-tight">
      The Most
      <br />
      Random Decision
    </h1>

    <p className="mt-10 text-2xl italic text-[#6b6256] leading-10">
      Some decisions don't look important while you're making them.
      <br />
      Then one random click quietly changes a small part of your life.
    </p>

    <div className="mt-24 animate-bounce text-4xl text-[#9c8b6a]">
      ↓
    </div>

  </div>

</section>

      {/* TIMELINE */}

<section className="min-h-screen py-40">

  <p className="uppercase tracking-[6px] text-gray-500 text-center">
  CHAPTER 01
</p>

<h2 className="text-6xl text-center mt-4 font-bold">
  The Most Random Decision
</h2>

<p className="text-center mt-8 italic text-gray-600 max-w-xl mx-auto leading-8">
  Some decisions don't look important while you're making them.
</p>

  <div className="relative max-w-5xl mx-auto">

    {/* Center Line */}

    <div className="absolute left-1/2 top-0 bottom-0 w-[4px] bg-yellow-700 -translate-x-1/2 rounded-full"></div>

    {[
      {
        title: "Joined Stu-dying",
        text: "Always greatful for how randomly i joined the room with STU-DYING."
      },
      {
        title: "Met a Stranger",
        text: "with all the ups and downs somehow managed not to die yet still be in touch."
      },
      {
        title: "Coffee Breaks",
        text: "it always about study buddy with random upadtes ."
      },
      {
        title: "Exam Stress",
        text: "but cosmos has another plans skipped RANDOM."
      },
      {
        title: "Random Conversations",
        text: "Random became ADMIRATION."
      },
      {
        title: "Comfort",
        text: "as days passed admiration turend into comfort, Trust,mutual respect and understanding."
      },
      {
        title: "Trust",
        text: "finally it ended up, immature  ,supporting eachother,shareing insecurites is the biggest flex ."
      },
      {
        title: "Today",
        text: "Hope there won't be any unexpected plot twists."
      }
    ].map((item, index) => (

      <div
        key={index}
        className={`relative flex items-center mb-28 ${
          index % 2 === 0
            ? "justify-start"
            : "justify-end"
        }`}
      >

        <div className="w-[42%]">

          <div className="relative bg-[#fffdf8] border border-[#e8dcc7] rounded-3xl shadow-2xl p-8 rotate-[-2deg] hover:rotate-0 hover:scale-105 transition-all duration-500">
<div className="absolute -top-3 left-8 w-20 h-4 bg-[#e7d4aa] rotate-[-8deg] rounded opacity-80"></div>
            <h3 className="text-2xl font-bold mb-3">

              {item.title}

            </h3>

 <p className="leading-8 text-gray-600">
  {item.text}
</p>

<div className="mt-6 text-2xl opacity-60">
  ☕
</div>

          </div>

        </div>

        <div className="absolute left-1/2 w-7 h-7 bg-[#c9b07d] rounded-full border-4 border-[#f6f1e7] -translate-x-1/2"></div>

      </div>

    ))}

  </div>
</section>
{/* MOUNTAINS & BEACHES */}

<section className="relative min-h-screen overflow-hidden">

  <Image
    src="/images/hero.jpg"
    alt="Mountains and Beaches"
    fill
    className="object-cover"
    priority
  />

  <div className="absolute inset-0 bg-black/35"></div>

  <div className="relative z-10 flex h-screen items-center justify-center">

    <div className="max-w-5xl text-center px-8">

      <h2 className="text-7xl font-bold text-white">
        Mountains
        <br />
        &
        <br />
        Beaches
      </h2>

      <p className="mt-12 text-2xl italic leading-10 text-white/90">

        Mountains and beaches never compete.

        <br /><br />

        They simply exist beautifully in their own ways.

        <br /><br />

        One is calm.
        One is restless.

        <br />

        One waits.
        One moves.

        <br /><br />

        Different doesn't always mean distant.

      </p>

    </div>

  </div>

</section> <Comparision />

<section className="relative min-h-screen overflow-hidden">

  <Image
    src="/images/geography.jpg"
    alt="Unexpected Geography"
    fill
    className="object-cover"
  />

  <div className="absolute inset-0 bg-black/35"></div>

  <div className="relative z-10 flex h-screen items-center justify-center">

    <div className="max-w-5xl text-center px-8">

      <p className="uppercase tracking-[8px] text-white/70">
        CHAPTER 03
      </p>

      <h2 className="mt-6 text-7xl font-bold text-white">
        Unexpected
        <br />
        Geography
      </h2>

      <p className="mt-12 text-2xl italic leading-10 text-white/90">

        Science is still investigating

        <br />

        how mountains and beaches

        <br />

        somehow became neighbours.

      </p>

    </div>

  </div>

</section><section className="min-h-screen bg-[#F8F5EF] flex items-center justify-center px-10">

<div className="max-w-5xl text-center">

<p className="uppercase tracking-[8px] text-[#9c8b6a] mb-6">
CHAPTER 04
</p>

<h1 className="text-7xl font-bold text-[#2f2a24] leading-tight">
Maybe...
<br/>
We Were Never
<br/>
That Different.
</h1>

<p className="mt-14 text-2xl leading-10 italic text-[#6b6256]">

You looked like mountains.

I looked like beaches.

But maybe...

we were just two people

trying to find peace

in different ways.

</p>

</div>

</section>

      
{/* FINAL CHAPTER */}

<section className="relative min-h-screen overflow-hidden">

  <Image
    src="/images/final-bg.jpg"
    alt="Final Chapter"
    fill
    className="object-cover"
  />

  {/* dark overlay */}
  <div className="absolute inset-0 bg-black/35"></div>

  {/* Your text */}
  <div className="relative z-10 flex min-h-screen items-center justify-center px-10">

    <div className="max-w-4xl text-center text-white">

      <p className="uppercase tracking-[8px] text-white/70 mb-6">
        FINAL CHAPTER
      </p>

      <h2 className="text-4xl font-bold leading-tight">
        To Future
        <br />
        Versions of Us
      </h2>

      <p className="mt-14 text-2xl leading-10 italic text-white/90">

        

      </p>

    </div>

  </div>

</section>
  
    </>
  );
}