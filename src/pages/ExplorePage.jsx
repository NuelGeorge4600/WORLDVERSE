import React from "react";
import { Compass, Globe2, ArrowRight } from "lucide-react";

import { continents } from "../data/continents.js";
import ContinentCard from "../components/ContinentCard.jsx";

function ExplorePage() {
  return (
    <main className="min-h-screen bg-[#101820] text-[#F2EDE3]">
      <section className="relative overflow-hidden border-b border-white/10 bg-[#14212B]">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#D6A85F]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 py-24 md:py-32">
          <p className="mb-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#D6A85F]">
            <Compass size={17} />
            Your journey begins here
          </p>

          <h1 className="mb-6 max-w-4xl font-serif text-5xl font-bold leading-tight md:text-7xl">
            Explore the
            <span className="block text-[#D6A85F]">
              World Beyond Borders.
            </span>
          </h1>

          <p className="mb-10 max-w-2xl text-base leading-8 text-[#A6B4BD] md:text-lg">
            Discover the world's continents, countries, cultures,
            people and geographical stories. Begin with a continent
            and explore its history, institutions and communities.
          </p>

          <a
            href="#continents"
            className="inline-flex items-center gap-3 rounded-full bg-[#D6A85F] px-7 py-4 text-sm font-bold text-[#101820] transition hover:bg-[#E6BE80]"
          >
            Explore the continents
            <ArrowRight size={18} />
          </a>
        </div>
      </section>

      <section
        id="continents"
        className="border-y border-white/10 bg-[#14212B] scroll-mt-24"
      >
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#D6A85F]">
                Explore by continent
              </p>

              <h2 className="font-serif text-3xl md:text-5xl">
                Five regions. One world.
              </h2>

              <p className="mt-5 max-w-2xl text-sm leading-7 text-[#A6B4BD]">
                Choose a continent to explore its geography, history,
                people, languages, religions, governments, education,
                healthcare, technology and economic activities.
              </p>
            </div>

            <span className="flex items-center gap-2 text-sm text-[#A6B4BD]">
              <Globe2 size={18} className="text-[#D6A85F]" />
              Five continents
            </span>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {continents.map((continent) => (
              <ContinentCard
                key={continent.id}
                continent={continent}
                countryCount={continent.countryCount}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default ExplorePage;
