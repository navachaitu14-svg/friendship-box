"use client";

export default function Album() {
  return (
    <div className="bg-[#f8f3ea] text-[#3a2c22] rounded-3xl p-8 max-h-[80vh] overflow-y-auto">

      <h2 className="text-5xl font-bold text-center">
        😂 Memes We Lived
      </h2>

      <p className="text-center italic text-gray-500 mt-2 mb-10">
        Because every friendship deserves its own meme collection.
      </p>

      {/* Meme 1 */}

      <div className="mb-14">

        <img
          src="/assets/memes/meme1.jpg"
          className="rounded-2xl shadow-xl mx-auto"
        />

        <p className="text-center italic mt-4">
          "Average study room conversation. 😭"
        </p>

      </div>

      {/* Meme 2 */}

      <div className="mb-14">

        <img
          src="/assets/memes/meme2.jpg"
          className="rounded-2xl shadow-xl mx-auto"
        />

        <p className="text-center italic mt-4">
          "One coffee... then we'll definitely start studying. (Biggest lie ever ☕)"
        </p>

      </div>

      {/* Meme 3 */}

      <div className="mb-14">

        <img
          src="/assets/memes/meme3.jpg"
          className="rounded-2xl shadow-xl mx-auto"
        />

        <p className="text-center italic mt-4">
          "Morning session 🤝 Night session. Both blaming each other for being sleepy."
        </p>

      </div>

      {/* Meme 4 */}

      <div className="mb-10">

        <img
          src="/assets/memes/meme4.jpg"
          className="rounded-2xl shadow-xl mx-auto"
        />

        <p className="text-center italic mt-4">
          "Reserved for our next legendary moment 😂"
        </p>

      </div>

      <div className="mt-12 text-center">

        <p className="italic text-gray-500">
          End of today's happiness package 🌻
        </p>

      </div>

    </div>
  );
}