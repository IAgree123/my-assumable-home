import { useEffect, useState } from 'react';
import ProcessSection from './ProcessSection';
import StatsSection from './StatsSection';
import TeamSection from './TeamSection';
import TestimonialsSection from './TestimonialsSection';
import sellerHeroImg from '../assets/MoneyinDaBank.jpeg';
import ScrollRevealCard from './ScrollRevealCard';

export default function SellerBenefits() {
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
            src={sellerHeroImg}
            alt="Seller Benefits"
            className="w-full h-full object-cover"
          />
          {/* lighter overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/65 to-black/45" />
        </div>

        {/* Blur orbs */}
        <div className="absolute top-10 left-[-60px] w-72 h-72 bg-emerald-500 opacity-10 rounded-full blur-3xl pointer-events-none z-0" />
        <div className="absolute bottom-10 right-[-60px] w-96 h-96 bg-emerald-400 opacity-10 rounded-full blur-3xl pointer-events-none z-0" />

        <div className="relative z-10 w-full max-w-5xl px-6 pt-20 md:pt-24 pb-12">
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
              SELLER
            </span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-emerald-300 to-emerald-500 tracking-[0.25em]">
              BENEFITS
            </span>
          </h1>

          {/* Tagline under title */}
          <p className="mt-2 text-xs md:text-sm font-semibold tracking-widest uppercase text-slate-100 drop-shadow-md">
            For Home Sellers
          </p>
        </div>
      </div>

{/* 2. STORY / MAIN COPY */}
<ScrollRevealCard className="w-full bg-white">
  <section className="w-full px-6 py-20 flex flex-col items-center">
    <div className="max-w-3xl flex flex-col items-center">
      {/* Separator line */}
      <div className="w-full flex justify-center mb-4">
        <div className="h-[2px] w-3/4 bg-emerald-500 rounded-full" />
      </div>

     <div className="w-full flex justify-center">
  <div className="max-w-2xl text-zinc-900 text-[15px] md:text-base leading-loose font-normal text-left">
    When you sell your home with an assumable mortgage, you aren&apos;t just selling the
    property—you are granting access to a historically low interest rate. In today&apos;s
    market, buyers are desperate for relief from high monthly payments. By marketing your
    assumable FHA or VA loan, your home immediately stands out against every other
    comparable listing. Assumable sellers represent a favorable purchasing environment in
    spite of unprecedented high interest rates. Such an enticing cost-saving legal loophole
    can lead to more showings, multiple/competing offers, and ultimately a faster sale
    often above asking price.
  </div>
</div>

    </div>
  </section>
</ScrollRevealCard>


      {/* 3. CARDS */}
      <section className="w-full px-6 pb-20">
        <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8 pt-4">
          <div className="bg-zinc-50 p-8 border border-zinc-200 rounded-xl">
            <h3 className="text-emerald-600 font-semibold mb-3 uppercase tracking-wider text-sm">
              Why It Matters
            </h3>
            <p className="text-sm text-black leading-relaxed">
            Provide considerable financial savings to buyers,
              making your home more attractive.
            </p>
          </div>

          <div className="bg-zinc-50 p-8 border border-zinc-200 rounded-xl">
            <h3 className="text-emerald-600 font-semibold mb-3 uppercase tracking-wider text-sm">
              Sell Faster
            </h3>
            <p className="text-sm text-black leading-relaxed">
              Properties with advertised assumable rates see drastically more foot traffic
              and spend fewer days on the market.
            </p>
          </div>

          <div className="bg-zinc-50 p-8 border border-zinc-200 rounded-xl">
            <h3 className="text-emerald-600 font-semibold mb-3 uppercase tracking-wider text-sm">
              Command Premium Pricing
            </h3>
            <p className="text-sm text-black leading-relaxed">
              Buyers are willing to pay top dollar when considering the thousands of dollars they will be saving in interest.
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
            Download our free e-book to learn exactly how to price, market, and close a home
            with an assumable mortgage.
          </p>
          <form
            className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="text"
              placeholder="First Name"
              className="flex-1 px-4 py-3 rounded border border-zinc-300 bg-white text-black focus:outline-none focus:ring-2 focus:ring-emerald-400"
              required
            />
            <input
              type="email"
              placeholder="Email Address"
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
        <div className={`transition-all duration-1000 delay-[1600ms] ease-out transform ${fromBottom}`}>
          <ProcessSection />
        </div>
        <div className={`transition-all duration-1000 delay-[1800ms] ease-out transform ${fromBottom}`}>
          <StatsSection />
        </div>
        <div className={`transition-all duration-1000 delay-[2000ms] ease-out transform ${fromBottom}`}>
          <TeamSection />
        </div>
        <div className={`transition-all duration-1000 delay-[2200ms] ease-out transform ${fromBottom}`}>
          <TestimonialsSection />
        </div>
      </div>
    </div>
  );
}