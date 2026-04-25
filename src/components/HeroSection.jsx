    import { useEffect, useState } from 'react'

    export default function HeroSection() {
      const [mounted, setMounted] = useState(false)

      useEffect(() => {
        setMounted(true)
      }, [])

      return (
        <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-32 pb-20 overflow-hidden bg-zinc-950">
          
          {/* 1. BACKGROUND VIDEO (Plugged in exactly to your public/hero.mp4 file) */}
          <video 
            autoPlay 
            loop 
            muted 
            playsInline 
            className="absolute top-0 left-0 w-full h-full object-cover z-0"
          >
            <source src="/hero.mp4" type="video/mp4" />
          </video>

          {/* 2. VIDEO OVERLAY */}
          <div className="absolute top-0 left-0 w-full h-full bg-zinc-950/60 z-0 pointer-events-none" />

          {/* 3. THE V-SHAPED FUNNEL LAYOUT */}
          <div className="relative z-10 flex flex-col items-center justify-center w-full max-w-5xl mx-auto">
            
            {/* Top of Triangle (100ms delay) */}
            <h1 
              className={`text-5xl md:text-7xl lg:text-6xl font-sans font-black tracking-tight text-white mb-2 w-full uppercase transform transition-all duration-1000 delay-100 ${
                mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              Save Money. Sell Faster.
            </h1>
            <br/>
            {/* Bottom of Triangle / Gradient Text (500ms delay) */}
            <h3 
              className={`text-xl md:text-3xl lg:text-4xl font-sans font-semibold tracking-wide mb-10 uppercase bg-gradient-to-r from-emerald-400 to-white bg-clip-text text-transparent transform transition-all duration-1000 delay-500 ${
                mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              Real Estate: The Assumable Way.
            </h3>
    <br/>
            {/* The Buttons (700ms delay) */}
            <div 
              className={`flex flex-col sm:flex-row items-center justify-center gap-4 mb-20 transform transition-all duration-1000 delay-700 ${
                mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <a href="#webinar" className="px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold uppercase tracking-wider rounded transition-colors text-sm">
                JOIN OUR NEXT LIVE WEBINAR
              </a>
              <a href="#ebook" className="px-6 py-3 bg-transparent border border-white/20 hover:border-emerald-400 text-white font-bold uppercase tracking-wider rounded transition-colors text-sm">
                DOWNLOAD FREE E-BOOK
              </a>
            </div>
          </div>

          {/* 4. THE BOUNCING SCROLL ARROW (1000ms delay) */}
          <div 
            className={`absolute bottom-10 z-10 flex flex-col items-center justify-center transition-all duration-1000 delay-1000 ${
              mounted ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <a href="#process" className="flex flex-col items-center text-white/70 hover:text-emerald-400 transition-colors">
              <span className="text-[10px] font-sans font-semibold tracking-[0.3em] uppercase mb-2">
                Scroll to Discover
              </span>
              <svg className="w-6 h-6 animate-bounce mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </a>
          </div>

        </section>
      )
    }
