import { useEffect, useState } from 'react';
import ProcessSection from './ProcessSection';
import StatsSection from './StatsSection';
import TeamSection from './TeamSection';
import TestimonialsSection from './TestimonialsSection';
import buyerHeroImg from '../assets/handkeybuyer.jpg';
import ScrollRevealCard from './ScrollRevealCard';

export default function BuyerBenefits() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const timer = setTimeout(() => setIsMounted(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const fadeInHero = isMounted ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0';
  const fromLeft = isMounted ? 'translate-x-0 opacity-100 blur-0' : '-translate-x-16 opacity-0 blur-sm';
  const fromRight = isMounted ? 'translate-x-0 opacity-100 blur-0' : 'translate-x-16 opacity-0 blur-sm';
  const fromBottom = isMounted ? 'translate-y-0 opacity-100 blur-0' : 'translate-y-16 opacity-0 blur-sm';

  return (
    <div className="min-h-screen bg-white text-zinc-900 font-sans flex flex-col items-center overflow-hidden">
      {/* 1. HERO / TITLE SECTION */}
      <div
        className={`relative w-full min-h-[45vh] md:min-h-[50vh] flex flex-col items-center justify-center text-center transition-all duration-1000 ease-out transform ${fadeInHero}`}
      >
        <div className="absolute inset-0 w-full h-full bg-zinc-950">
          <img
            src={buyerHeroImg}
            alt="Buyer Benefits"
            className="w-full h-full object-cover"
          />
          {/* lighter overlay to match seller */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/65 to-black/45" />
        </div>

        <div className="absolute top-10 left-[-60px] w-72 h-72 bg-emerald-500 opacity-10 rounded-full blur-3xl pointer-events-none z-0" />
        <div className="absolute bottom-10 right-[-60px] w-96 h-96 bg-emerald-400 opacity-10 rounded-full blur-3xl pointer-events-none z-0" />

        <div className="relative z-10 w-full max-w-5xl px-6 pt-20 md:pt-24 pb-12">
          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-semibold leading-tight text-white mb-1 drop-shadow-lg">
            <span
              className={`
                block
                transition-all
                duration-700
                ease-out
                ${isMounted
                  ? 'tracking-[0.25em] drop-shadow-[0_0_18px_rgba(16,185,129,0.55)]'
                  : 'tracking-[0.15em]'}
              `}
            >
              BUYER
            </span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-emerald-300 to-emerald-500 tracking-[0.25em]">
              BENEFITS
            </span>
          </h1>

          {/* Tagline under title, like seller */}
          <p className="mt-2 text-xs md:text-sm font-semibold tracking-widest uppercase text-slate-100 drop-shadow-md">
            For Home Buyers
          </p>
        </div>
      </div>

      {/* 2. STORY / MAIN COPY */}
      <ScrollRevealCard className="w-full bg-white">
        <section className="w-full px-6 py-20 flex flex-col items-center">
          <div className="max-w-3xl flex flex-col items-center">
            {/* Separator line only, matching seller */}
            <div className="w-full flex justify-center mb-4">
              <div className="h-[2px] w-3/4 bg-emerald-500 rounded-full" />
            </div>

            {/* Narrower text block for wider margins */}
            <div className="w-full flex justify-center">
              <div className="max-w-2xl text-zinc-900 text-[15px] md:text-base leading-loose font-normal text-left">
                In a high-interest rate environment, assuming a seller&apos;s existing FHA or VA loan
                is the ultimate financial cheat code. By taking over a mortgage locked in at 2%, 3%,
                or 4%, you bypass current market rates entirely, saving you thousands of dollars in
                interest over the life of the loan.
              </div>
            </div>
          </div>
        </section>
      </ScrollRevealCard>

      {/* 3. FEATURE CARDS */}
      <section className="w-full px-6 pb-20">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8 pt-4">
          <div
            className={`bg-zinc-50 p-8 border border-zinc-200 rounded-xl transition-all duration-1000 delay-300 ease-out transform ${fromLeft}`}
          >
            <h3 className="text-emerald-600 font-semibold mb-3 uppercase tracking-wider text-sm">
              Lower Monthly Payments
            </h3>
            <p className="text-sm text-black leading-relaxed">
              A lower interest rate means a drastically reduced monthly payment, making homes that
              were previously out of budget suddenly affordable.
            </p>
          </div>

          <div
            className={`bg-zinc-50 p-8 border border-zinc-200 rounded-xl transition-all duration-1000 delay-500 ease-out transform ${fromRight}`}
          >
            <h3 className="text-emerald-600 font-semibold mb-3 uppercase tracking-wider text-sm">
              Skip The Appraisal Trap
            </h3>
            <p className="text-sm text-black leading-relaxed">
              Assumable loans often require less closing hassle, and the lower rate provides
              long-term financial stability regardless of current market volatility.
            </p>
          </div>
        </div>
      </section>

      {/* 4. E-BOOK SIGNUP BANNER */}
      <section className="w-full bg-zinc-50 py-24 px-6 flex justify-center border-t border-b border-zinc-200 overflow-hidden">
        <div className="max-w-4xl w-full text-center">
          <h2 className="text-3xl md:text-4xl font-semibold mb-4 tracking-wide text-black">
            Get the Complete Guide
          </h2>
          <p className="text-zinc-700 mb-10 max-w-2xl mx-auto text-lg">
            Download our free e-book to learn exactly how to find, negotiate, and close on a home
            with an assumable mortgage.
          </p>
          <form
            className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="text"
              placeholder="First Name"
              aria-label="First Name"
              className="flex-1 px-4 py-3 rounded border border-zinc-300 bg-white text-black focus:outline-none focus:ring-2 focus:ring-emerald-400"
              required
            />
            <input
              type="email"
              placeholder="Email Address"
              aria-label="Email Address"
              className="flex-1 px-4 py-3 rounded border border-zinc-300 bg-white text-black focus:outline-none focus:ring-2 focus:ring-emerald-400"
              required
            />
            <button
              type="submit"
              className="px-8 py-3 bg-emerald-500 hover:bg-emerald-400 text-white font-semibold tracking-wider uppercase rounded transition-colors"
            >
              Download
            </button>
          </form>
        </div>
      </section>

      {/* 5. RECYCLED HOMEPAGE SECTIONS */}
      <div className="w-full bg-zinc-950 overflow-hidden">
        <div className={`transition-all duration-1000 delay-[1300ms] ease-out transform ${fromBottom}`}>
          <ProcessSection />
        </div>
        <div className={`transition-all duration-1000 delay-[1500ms] ease-out transform ${fromBottom}`}>
          <StatsSection />
        </div>
        <div className={`transition-all duration-1000 delay-[1700ms] ease-out transform ${fromBottom}`}>
          <TeamSection />
        </div>
        <div className={`transition-all duration-1000 delay-[1900ms] ease-out transform ${fromBottom}`}>
          <TestimonialsSection />
        </div>
      </div>
    </div>
  );
}
