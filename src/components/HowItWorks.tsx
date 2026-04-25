// src/pages/HowItWorks.tsx
import { useEffect, useState } from 'react';
import ProcessSection from './ProcessSection';
import StatsSection from './StatsSection';
import TeamSection from './TeamSection';
import TestimonialsSection from './TestimonialsSection';
import ScrollRevealCard from './ScrollRevealCard';

export default function HowItWorks() {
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
            src="/src/assets/TwoPeopleMap.jpg"
            alt="How My Assumable Home Works"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/80 to-black/60" />
        </div>

        <div className="relative z-10 w-full max-w-4xl px-6 pt-16 md:pt-24 pb-8">
          <p className="text-sm text-emerald-400 font-semibold tracking-widest uppercase mb-4 drop-shadow-md">
            The Process
          </p>
          <h1 className="text-5xl md:text-6xl font-semibold leading-tight text-white tracking-tight drop-shadow-xl mb-0">
            How It Works
          </h1>
        </div> 
      </div>

      {/* 2. EXPLANATION SECTION */}
      <ScrollRevealCard className="w-full bg-white">
        <section className="w-full px-6 py-20 flex flex-col items-center">
          <div className="max-w-3xl flex flex-col items-center">
            
            {/* SECTION HEADING */}
            {/* Wrapped in inline-block to shrink to text size, then underline takes w-full */}
            <div className="flex flex-col items-center mb-8">
              <div className="inline-block text-center">
                <h2 className="text-3xl md:text-4xl font-bold tracking-wide uppercase text-transparent bg-clip-text bg-gradient-to-r from-zinc-900 to-zinc-600 pb-2">
                  Our National Network
                </h2>
                {/* Underline spans the exact width of the inline-block container */}
                <div className="w-full h-1 bg-emerald-500 rounded-full"></div>
              </div>
            </div>
            
            {/* BODY TEXT */}
            <div className="w-full text-zinc-900 text-[15px] md:text-base leading-loose font-normal text-left mt-4">
              We have partnered with realtors in major markets across the country. If you came across us in an advertisement, that probably means we have a team in your area. We have an agent trained in assumable loans that can list your home with us, and we have an agent trained that can represent a buyer if needed as well. Don't worry – we're a part of the whole transaction, from the moment we connect with you to the moment you close on your home. But we rely on our national realtor partners to be the experts in pricing your home based on current localized market insights and handling transactional paperwork, since it varies from state to state.
            </div>

          </div>
        </section>
      </ScrollRevealCard>

      {/* 3. REORDERED COMPONENT SECTIONS */}
      <div className="w-full bg-zinc-950 text-white pb-12">
        <ScrollRevealCard delay={100}>
          <ProcessSection />
        </ScrollRevealCard>

        <ScrollRevealCard delay={100}>
          <StatsSection />
        </ScrollRevealCard>

        <ScrollRevealCard delay={100}>
          <TeamSection />
        </ScrollRevealCard>

        <ScrollRevealCard delay={100}>
          <TestimonialsSection />
        </ScrollRevealCard>
      </div>
    </div>
  );
}
