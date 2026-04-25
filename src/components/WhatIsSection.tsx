import useInView from "../hooks/useInView";

export default function WhatIsSection() {
  const [ref, inView] = useInView({ threshold: 0.4, once: false });

  return (
    <section className="bg-white py-24 px-6 overflow-hidden">
      <div
        ref={ref}
        className={`max-w-3xl mx-auto text-center transform transition-all duration-1000 ease-out ${
          inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
        }`}
      >
        <p
          className="text-[#4a7c59] uppercase tracking-[0.3em] text-xs font-semibold mb-4"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          WHAT IS
        </p>
        <h2
          className="text-4xl md:text-6xl font-light text-[#1a1a1a] leading-tight mb-10"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          An Assumable Home?
        </h2>
        <p
          className="text-[#555] text-base md:text-lg leading-relaxed mb-10"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          An assumable home references a home with an assumable mortgage — a
          type of home financing arrangement where an outstanding mortgage and
          its terms are transferred from the current owner to the buyer —
          including a potentially low interest rate. Many government-backed
          loans, such as FHA and VA loans, are eligible for assumption, and
          millions of these mortgages are available. But there are a few
          catches.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <a
            href="https://myassumablehome.com"
            target="_blank"
            rel="noreferrer"
            className="bg-[#4a7c59] hover:bg-[#3a6347] text-white uppercase tracking-widest text-xs font-semibold px-8 py-4 transition-colors duration-300"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            LEARN MORE
          </a>
          <a
            href="#team"
            className="border border-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-white text-[#1a1a1a] uppercase tracking-widest text-xs font-semibold px-8 py-4 transition-colors duration-300"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            OUR AGENTS
          </a>
        </div>
      </div>
    </section>
  );
}
