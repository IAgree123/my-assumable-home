import { useEffect, useState } from 'react';
import ProcessSection from './ProcessSection';
import StatsSection from './StatsSection';
import TeamSection from './TeamSection';
import TestimonialsSection from './TestimonialsSection';
import aboutHeroImg from '../assets/sunlightbrightroom.jpg';
import ScrollRevealCard from './ScrollRevealCard';


export default function About() {
  const [isMounted, setIsMounted] = useState(false);


  useEffect(() => {
    window.scrollTo(0, 0);
    const timer = setTimeout(() => setIsMounted(true), 100);
    return () => clearTimeout(timer);
  }, []);


  return (
    <div className="min-h-screen bg-white text-zinc-900 font-sans flex flex-col items-center overflow-hidden">
      
      {/* 1. HERO / TITLE SECTION */}
      <div
        className={`relative w-full min-h-[55vh] md:min-h-[65vh] flex flex-col items-center justify-center text-center transition-all duration-1000 ease-out transform ${
          isMounted ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'
        }`}
      >
        <div className="absolute inset-0 w-full h-full bg-zinc-950">
          <img
            src={aboutHeroImg}
            alt="About My Assumable Home"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/80 to-black/60" />
        </div>

        {/* FIX 3: Blur orb — top left */}
        <div className="absolute top-10 left-[-60px] w-72 h-72 bg-emerald-500 opacity-10 rounded-full blur-3xl pointer-events-none z-0" />
        {/* FIX 3: Blur orb — bottom right */}
        <div className="absolute bottom-10 right-[-60px] w-96 h-96 bg-emerald-400 opacity-10 rounded-full blur-3xl pointer-events-none z-0" />

        {/* FIX 1: Widened from max-w-4xl to max-w-5xl so paragraph matches title width */}
        <div className="relative z-10 w-full max-w-5xl px-6 pt-24 md:pt-32 pb-16">
          <p className="text-sm text-emerald-400 font-semibold tracking-widest uppercase mb-4 drop-shadow-md">
            Welcome to
          </p>
          <h1 className="text-5xl md:text-6xl font-semibold leading-tight text-white mb-8 drop-shadow-lg">
            My Assumable Home
          </h1>
          <p className="text-white text-center max-w-full mx-auto font-sm drop-shadow-md">
            We created My Assumable Home to connect buyers and sellers around one simple idea:
            using assumable mortgages to unlock affordability, speed up sales, simultaneously preserving
            the historically low interest rates not seen in current market conditions.
          </p>
        </div>

        {/* FIX 3: Scroll to discover directional element */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/50 text-[10px] tracking-widest uppercase z-10 pointer-events-none">
          <span>Scroll to Discover</span>
          <span className="text-base animate-bounce">↓</span>
        </div>
      </div>


      {/* 2. STORY / MISSION SECTION */}
      <ScrollRevealCard className="w-full bg-white">
        <section className="w-full px-6 py-20 flex flex-col items-center">
          <div className="max-w-3xl flex flex-col items-center">
            
            {/* STORY HEADING */}
            {/* FIX 2: Changed mb-8 → mb-3 so green underline sits tight under heading */}
            <div className="flex flex-col items-center mb-3 w-full">
              <h2 className="text-3xl md:text-4xl font-bold tracking-wide uppercase text-transparent bg-clip-text bg-gradient-to-r from-zinc-900 to-zinc-600 pb-2">
                Why we exist
              </h2>
              {/* Green underline spanning 75% of title */}
              <div className="w-2/4 h-1 bg-emerald-500 mt-0 rounded-full"></div>
            </div>
            
            <div className="w-full text-zinc-900 text-[15px] md:text-base leading-loose font-normal text-left mt-4">
              In a span of just a few years, interest rates jumped from historic lows to highs not seen in decades. Causing monthly payments to skyrocket, and the dream of
              homeownership  less of a tanglible reality to familiies who could have easily qualified
              in a post covid environment. All the while millions of homeowners are still sitting on ultra-low FHA and VA
              mortgages. Those loans are assumable—meaning a new buyer can step into that existing
              mortgage (low interest included)) as opposed to taking out a new mortgage at current rates. The problem?
              Most people have never even heard of an assumable mortgage, let alone know how to find
              or structure one. My Assumable Home exists to bridge that gap. We help sellers showcase the power of
              their assumable loan, and we help buyers understand exactly how much they can save
              by assuming rather than starting from scratch.
            </div>


          </div>
        </section>
      </ScrollRevealCard>


      {/* 3. COMPONENT SECTIONS */}
      <div className="w-full bg-zinc-950 text-white">
        <ScrollRevealCard delay={100}>
          <StatsSection />
        </ScrollRevealCard>


        <ScrollRevealCard delay={100}>
          <TeamSection />
        </ScrollRevealCard>


        <ScrollRevealCard delay={100}>
          <ProcessSection />
        </ScrollRevealCard>


        <ScrollRevealCard delay={100}>
          <TestimonialsSection />
        </ScrollRevealCard>
      </div>
    </div>
  );
}
