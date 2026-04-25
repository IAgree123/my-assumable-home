// src/Layout.jsx
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Layout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [signUpModalOpen, setSignUpModalOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsMounted(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <div className="relative min-h-screen font-sans">
      {/* HEADER */}
      <header className="absolute top-0 w-full z-[60] px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-x-8">
          <Link
            to="/"
            className={`flex items-center transition-all duration-700 ease-out transform ${
              isMounted ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0'
            }`}
          >
            <img src="/logo.svg" alt="My Assumable Home" className="h-20 md:h-24 w-auto" />
          </Link>

          {/* LEARN DROPDOWN */}
          <div
            className={`hidden md:block relative group transition-all duration-700 delay-150 ease-out transform ${
              isMounted ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0'
            }`}
          >
            <button className="flex items-center gap-1 text-sm font-semibold tracking-wider text-white hover:text-emerald-400 transition-colors uppercase">
              LEARN
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            <div className="absolute top-full left-0 mt-4 w-48 bg-white/90 backdrop-blur-md border border-zinc-200/50 shadow-xl rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
              <Link
                to="/how-it-works"
                className="block px-4 py-3 text-sm text-zinc-700 hover:text-emerald-600 hover:bg-white/50 rounded-t-lg transition-colors"
              >
                HOW IT WORKS
              </Link>
              <Link
                to="/fun-facts"
                className="block px-4 py-3 text-sm text-zinc-700 hover:text-emerald-600 hover:bg-white/50 transition-colors"
              >
                FUN FACTS
              </Link>
              <Link
                to="/faqs"
                className="block px-4 py-3 text-sm text-zinc-700 hover:text-emerald-600 hover:bg-white/50 rounded-b-lg transition-colors"
              >
                FAQ&apos;S
              </Link>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-x-6">
          <a
            href="mailto:hello@myassumablehome.com"
            className={`text-white hover:text-emerald-400 transition-all duration-700 delay-300 ease-out transform ${
              isMounted ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0'
            }`}
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
          </a>

          <button
            onClick={() => setSignUpModalOpen(true)}
            className={`hidden md:block px-6 py-2 text-sm font-semibold tracking-wider text-white border border-white hover:border-emerald-400 hover:text-emerald-400 uppercase rounded transition-all duration-700 delay-500 ease-out transform ${
              isMounted ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0'
            }`}
          >
            SIGN UP
          </button>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`flex items-center gap-2 text-white hover:text-emerald-400 z-[60] transition-all duration-700 delay-700 ease-out transform ${
              isMounted ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0'
            }`}
          >
            <span className="text-sm font-semibold tracking-wider uppercase">
              {menuOpen ? 'CLOSE' : 'MENU'}
            </span>
            {menuOpen ? (
              <svg className="w-8 h-8 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-8 h-8 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </header>

      {/* SIGN UP MODAL */}
      {signUpModalOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-zinc-900/50 backdrop-blur-sm">
          <div className="relative w-full max-w-md bg-white border border-zinc-200 rounded-xl shadow-2xl p-8 animate-fade-in-up">
            <button
              onClick={() => setSignUpModalOpen(false)}
              className="absolute top-4 right-4 text-zinc-400 hover:text-zinc-800 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <h2 className="text-2xl font-bold text-zinc-900 mb-6">Stay Updated</h2>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-medium text-zinc-600 mb-1">Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 bg-white border border-zinc-300 rounded-lg focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 text-zinc-900"
                  placeholder="Your full name"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-600 mb-1">Email</label>
                <input
                  type="email"
                  className="w-full px-4 py-2 bg-white border border-zinc-300 rounded-lg focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 text-zinc-900"
                  placeholder="you@example.com"
                  required
                />
              </div>
              <div className="flex items-start gap-3 mt-6">
                <div className="flex items-center h-5">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-zinc-300 text-emerald-500 focus:ring-emerald-500"
                    required
                  />
                </div>
                <div className="text-xs text-zinc-500 leading-relaxed">
                  <p>
                    I agree to receive marketing communication from My Assumable Home.{' '}
                    <a href="#" className="text-emerald-600 hover:underline">
                      Privacy Policy &amp; Terms
                    </a>{' '}
                    *
                  </p>
                </div>
              </div>
              <button
                type="submit"
                className="w-full mt-6 px-4 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-lg shadow-md transition-all duration-200"
              >
                Sign Up
              </button>
            </form>
          </div>
        </div>
      )}

      {/* HAMBURGER OVERLAY */}
      <div
        className={`fixed top-0 left-0 w-full bg-black/80 backdrop-blur-md rounded-b-3xl z-50 transition-all duration-300 overflow-hidden flex flex-col items-center justify-center ${
          menuOpen ? 'h-[60vh] opacity-100 pt-20' : 'h-0 opacity-0 py-0'
        }`}
      >
        <nav
          className={`flex flex-col items-center justify-center space-y-6 transition-opacity duration-300 delay-100 ${
            menuOpen ? 'opacity-100' : 'opacity-0 hidden'
          }`}
        >
          <Link
            to="/seller-benefits"
            onClick={handleLinkClick}
            className="text-2xl font-sans tracking-[0.2em] uppercase text-white hover:text-emerald-400 transition-colors"
          >
            Seller Benefits
          </Link>
          <Link
            to="/buyer-benefits"
            onClick={handleLinkClick}
            className="text-2xl font-sans tracking-[0.2em] uppercase text-white hover:text-emerald-400 transition-colors"
          >
            Buyer Benefits
          </Link>
          <Link
            to="/about"
            onClick={handleLinkClick}
            className="text-2xl font-sans tracking-[0.2em] uppercase text-white hover:text-emerald-400 transition-colors"
          >
            About Us
          </Link>
          <Link
            to="/e-book"
            onClick={handleLinkClick}
            className="text-2xl font-sans tracking-[0.2em] uppercase text-white hover:text-emerald-400 transition-colors"
          >
            E-Book &amp; Webinar
          </Link>
        </nav>
      </div>

      <main>{children}</main>

     <footer className="relative mt-16 bg-white text-zinc-900 overflow-hidden">
  <div className="max-w-7xl mx-auto px-6 py-10">
    <div className="grid gap-8 md:grid-cols-[1.1fr_0.8fr_0.8fr]">

      <div>
 <Link
  to="/"
  className="inline-flex items-center rounded-md bg-[#0d1f35] px-4 py-2"
>
  <img
    src="/logo.svg"
    alt="My Assumable Home"
    className="h-10 md:h-12 w-auto"
  />
</Link>

<p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-600">

          Helping buyers and sellers better understand assumable mortgages
          through practical education, tools, and strategy.
        </p>
      </div>

      <div>
        <div className="text-xs font-bold tracking-[0.24em] uppercase text-emerald-600">
          Explore
        </div>

        <div className="mt-4 flex flex-col gap-3 text-sm text-zinc-700">
          <Link to="/" className="hover:text-emerald-600 transition-colors">
            Home
          </Link>
          <Link to="/how-it-works" className="hover:text-emerald-600 transition-colors">
            How It Works
          </Link>
          <Link to="/fun-facts" className="hover:text-emerald-600 transition-colors">
            Fun Facts
          </Link>
          <Link to="/faqs" className="hover:text-emerald-600 transition-colors">
            FAQs
          </Link>
        </div>
      </div>

      <div>
        <div className="text-xs font-bold tracking-[0.24em] uppercase text-emerald-600">
          Connect
        </div>

        <div className="mt-4 flex flex-col gap-3 text-sm text-zinc-700">
          <a
            href="mailto:hello@myassumablehome.com"
            className="hover:text-emerald-600 transition-colors"
          >
            hello@myassumablehome.com
          </a>
          <Link to="/seller-benefits" className="hover:text-emerald-600 transition-colors">
            Seller Benefits
          </Link>
          <Link to="/buyer-benefits" className="hover:text-emerald-600 transition-colors">
            Buyer Benefits
          </Link>
          <Link to="/e-book" className="hover:text-emerald-600 transition-colors">
            E-Book &amp; Webinar
          </Link>
        </div>
      </div>
    </div>

    <div className="mt-8 pt-4 flex flex-col gap-1.5 md:flex-row md:items-center md:justify-between">

      <p className="text-xs text-zinc-500">
        © 2026 My Assumable Home. All rights reserved.
      </p>

      <p className="text-xs text-zinc-400">
        Built around clarity, confidence, and low-rate opportunity.
      </p>
    </div>
  </div>
</footer>

    </div>
  );
}
