
import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Globe2
} from "lucide-react";

function HomePage() {
  return (
    <main className="min-h-screen bg-[#101820] text-[#F2EDE3]">

      <section className="relative flex min-h-[650px] items-center overflow-hidden md:min-h-[760px]">
        
    <img
      src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=75"
      alt="Dramatic mountain landscape representing world exploration"
      fetchPriority="high"
      decoding="async"
      className="absolute inset-0 h-full w-full object-cover"
     />
  
        <div className="absolute inset-0 bg-gradient-to-r from-[#101820] via-[#101820]/85 to-[#101820]/30" />

        <div className="absolute inset-0 bg-gradient-to-t from-[#101820] via-transparent to-[#101820]/30" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-32">

          <div className="max-w-3xl">

            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#D6A85F]/40 bg-[#101820]/50 px-5 py-3 backdrop-blur-sm">
              <Globe2 size={18} className="text-[#D6A85F]" />

              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#F2EDE3]">
                Discover the world differently
              </span>
            </div>

            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.35em] text-[#D6A85F]">
              Welcome to WORLDVERSE
            </p>

            <h1 className="mb-7 font-serif text-5xl font-bold leading-tight md:text-7xl lg:text-8xl">
              Explore Beyond
              <span className="block text-[#D6A85F]">
                Borders.
              </span>
            </h1>

            <p className="mb-10 max-w-2xl text-base leading-8 text-[#F2EDE3]/80 md:text-lg">
              Discover the countries, people, cultures and stories
              that shape our world. Begin a journey of geographical
              exploration and global learning.
            </p>

            <div className="flex flex-wrap gap-4">

              <Link
                to="/explore"
                className="inline-flex items-center gap-3 rounded-full bg-[#D6A85F] px-8 py-4 text-sm font-bold text-[#101820] transition hover:-translate-y-1 hover:bg-[#E6BE80]"
              >
                Start Exploring
                <ArrowRight size={19} />
              </Link>

              <Link
                to="/about"
                className="inline-flex items-center gap-3 rounded-full border border-white/30 px-8 py-4 text-sm font-semibold text-[#F2EDE3] transition hover:border-[#D6A85F] hover:text-[#D6A85F]"
              >
                Discover WORLDVERSE
                <ArrowUpRight size={18} />
              </Link>

            </div>
          </div>
        </div>

        <div className="absolute bottom-8 right-8 hidden items-center gap-3 text-xs uppercase tracking-[0.2em] text-[#F2EDE3]/60 md:flex">
          <span className="h-px w-12 bg-[#D6A85F]" />
          A world of discovery
        </div>

      </section>
    </main>
  );
}

export default HomePage;
