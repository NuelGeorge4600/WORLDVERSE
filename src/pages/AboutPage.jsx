
import React from "react";
import { BookOpen, Globe2 } from "lucide-react";

function AboutPage() {
  return (
    <main className="min-h-screen bg-[#101820] text-[#F2EDE3]">

      <section className="border-b border-white/10 bg-[#14212B]">
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">

          <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#D6A85F]">
            <Globe2 size={18} />
            About WORLDVERSE
          </p>

          <h1 className="max-w-4xl font-serif text-5xl font-bold leading-tight md:text-7xl">
            More than a
            <span className="block text-[#D6A85F]">
              country directory.
            </span>
          </h1>

          <p className="mt-8 max-w-3xl text-base leading-8 text-[#A6B4BD] md:text-lg">
            WORLDVERSE is an educational country exploration
            platform designed to make geographical and national
            information easier to discover. Explore countries
            through their locations, populations, languages,
            cultures and connections with other parts of the world.
          </p>

        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">

        <div className="max-w-3xl rounded-2xl border border-white/10 bg-[#172633] p-8 md:p-10">

          <BookOpen
            size={32}
            className="mb-6 text-[#D6A85F]"
          />

          <h2 className="mb-5 font-serif text-3xl font-bold md:text-4xl">
            Learn as you explore
          </h2>

          <p className="text-sm leading-8 text-[#A6B4BD]">
            Every continent provides an educational introduction,
            while individual country profiles present available
            national information and geographical details.
          </p>

        </div>

      </section>

    </main>
  );
}

export default AboutPage;
