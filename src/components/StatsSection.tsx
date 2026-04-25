import { useEffect, useState } from "react";
import useInView from "../hooks/useInView";

function useCounter(target: number, inView: boolean, duration: number = 2000) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const steps = 60;
    const increment = target / steps;
    const interval = duration / steps;
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, interval);
    return () => clearInterval(timer);
  }, [inView, target, duration]);

  return count;
}

function StatItem({
  prefix = "",
  value,
  suffix = "",
  label,
  index,
  inView,
}: {
  prefix?: string;
  value: number;
  suffix?: string;
  label: string;
  index: number;
  inView: boolean;
}) {
  const count = useCounter(value, inView);
  const delayClass = `delay-${(index + 1) * 200}`;

  return (
    <div
      className={`text-center transform transition-all duration-1000 ${delayClass} ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
    >
      <p
        className="text-[#777] uppercase tracking-[0.3em] text-xs mb-3"
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        OVER
      </p>
      <p
        className="text-white font-light leading-none mb-3"
        style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "clamp(3rem, 8vw, 6rem)",
        }}
      >
        {prefix}
        {count}
        {suffix}
      </p>
      <p
        className="text-white/70 uppercase tracking-[0.25em] text-xs"
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        {label}
      </p>
    </div>
  );
}

export default function StatsSection() {
  const [headRef, headInView] = useInView({ threshold: 0.4, once: false });

  return (
    <section
      className="relative py-28 px-6 bg-cover bg-center bg-fixed overflow-hidden"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1600&q=80')",
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/70"></div>
      <div className="relative z-10 max-w-5xl mx-auto" ref={headRef}>
        
        {/* Header Section */}
        <div
          className={`text-center mb-16 transform transition-all duration-1000 ease-out ${
            headInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <p
            className="text-[#4a7c59] uppercase tracking-[0.3em] text-xs font-semibold mb-4"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            OUR STATS
          </p>
          <h2
            className="text-4xl md:text-6xl font-light text-white leading-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Experience Matters
          </h2>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-6">
          <StatItem
            prefix="$"
            value={100}
            
            label="Million Sold"
            index={0}
            inView={headInView}
          />
          <StatItem
            value={200}
            suffix="+"
            label="Properties Sold"
            index={1}
            inView={headInView}
          />
          <StatItem
            value={20}
            suffix="+"label="Years of Experience"
            index={2}
            inView={headInView}
          />
        </div>
      </div>
    </section>
  );
}
