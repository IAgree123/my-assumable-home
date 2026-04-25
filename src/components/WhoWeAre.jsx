import useInView from "../hooks/useInView";

function WhoWeAre() {
  const [ref, inView] = useInView({ threshold: 0.4, once: false });

  return (
    <section ref={ref} className="max-w-5xl mx-auto px-6 py-20 overflow-hidden">
      <div 
        className={`transform transition-all duration-1000 ${
          inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
        }`}
      >
        <h2
          className="text-sm font-semibold tracking-[0.35em] text-emerald-600 uppercase mb-4"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Who We Are
        </h2>
        <h3
          className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 leading-tight"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          A smarter way to match low-rate loans with ready buyers
        </h3>
        <p
          className="text-base md:text-lg text-slate-600 leading-relaxed mb-4"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          My Assumable Home exists to help sellers unlock the full value of
          their low-rate mortgages and help buyers step into payments that
          actually feel manageable again. We sit at the intersection of real
          estate, lending, and technology to make assumable loans simple instead
          of scary.
        </p>
        <p
          className="text-base md:text-lg text-slate-600 leading-relaxed mb-4"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Whether you are listing a home with an attractive existing rate or
          trying to escape today's high interest environment, our platform,
          training, and tools give you a clear step-by-step path. We work
          alongside agents, lenders, and consumers so everyone understands the
          process and gets to the closing table with confidence.
        </p>
        <p
          className="text-sm text-slate-500 mt-6"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Built in Austin, serving homeowners and buyers across the U.S.
        </p>
      </div>
    </section>
  );
}

export default WhoWeAre;
