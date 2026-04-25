import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import heroBg from '../assets/CarouselFunFacts.jpg';

// ── useCountUp ─────────────────────────────────────────────────────────────────
function useCountUp(target: number, duration = 1400, started = false) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!started) return;

    setValue(0);
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      setValue(Math.round(target * eased));
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }, [target, duration, started]);

  return value;
}

// ── AnimatedNumber ─────────────────────────────────────────────────────────────
function AnimatedNumber({
  value,
  prefix = '',
  suffix = '',
  decimals = 0,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}) {
  const [display, setDisplay] = useState(value);
  const prevRef = useRef(value);

  useEffect(() => {
    const start = prevRef.current;
    const end = value;
    prevRef.current = value;

    if (start === end) return;

    const duration = 600;
    const startTime = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      setDisplay(start + (end - start) * eased);

      if (progress < 1) requestAnimationFrame(tick);
      else setDisplay(end);
    };

    requestAnimationFrame(tick);
  }, [value]);

  const fmt =
    decimals > 0
      ? display.toFixed(decimals)
      : Math.round(display).toLocaleString();

  return (
    <>
      {prefix}
      {fmt}
      {suffix}
    </>
  );
}

// ── Reveal ─────────────────────────────────────────────────────────────────────
function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(32px)',
        transition: `opacity 0.65s ease ${delay}ms, transform 0.65s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

// ── StatCard ───────────────────────────────────────────────────────────────────
function StatCard({
  emoji,
  stat,
  label,
  description,
  delay = 0,
}: {
  emoji: string;
  stat: string;
  label: string;
  description: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const match = stat.match(/^([~$]?)(\d[\d.,]*)([kM+%x-]*)$/);
  const pfx = match?.[1] ?? '';
  const rawNum = match ? parseFloat(match[2].replace(/,/g, '')) : null;
  const sfx = match?.[3] ?? '';
  const counted = useCountUp(rawNum ?? 0, 1400, started && rawNum !== null);

  const displayStat =
    rawNum !== null
      ? `${pfx}${rawNum >= 1000 ? counted.toLocaleString() : counted}${sfx}`
      : stat;

  return (
    <div
      ref={ref}
      style={{
        opacity: started ? 1 : 0,
        transform: started
          ? 'translateY(0) scale(1)'
          : 'translateY(28px) scale(0.97)',
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
      }}
      className="flex flex-col items-center text-center p-8 rounded-2xl bg-[#0d1f35] border border-white/10 hover:border-teal-400/40 hover:shadow-[0_0_32px_rgba(45,212,191,0.12)] transition-all duration-300"
    >
      <span className="text-4xl mb-4 select-none">{emoji}</span>

      <div className="text-4xl font-bold text-teal-400 mb-2 font-serif tracking-tight">
        {displayStat}
      </div>

      <div className="text-xs font-bold tracking-widest text-white/50 uppercase mb-3">
        {label}
      </div>

      <p className="text-sm text-white/70 leading-relaxed">{description}</p>
    </div>
  );
}

// ── SliderRow ──────────────────────────────────────────────────────────────────
function SliderRow({
  label,
  value,
  display,
  min,
  max,
  step = 1,
  onChange,
  isRed = false,
}: {
  label: string;
  value: number;
  display: string;
  min: number;
  max: number;
  step?: number;
  onChange: (v: number) => void;
  isRed?: boolean;
}) {
  const fmtMin =
    min >= 1000000
      ? `$${(min / 1e6).toFixed(1)}M`
      : min >= 1000
      ? `$${(min / 1000).toFixed(0)}k`
      : `${min}%`;

  const fmtMax =
    max >= 1000000
      ? `$${(max / 1e6).toFixed(1)}M`
      : max >= 1000
      ? `$${(max / 1000).toFixed(0)}k`
      : `${max}%`;

  return (
    <div className="flex flex-col gap-2">
      <div className="flex justify-between items-center">
        <span className="text-xs font-bold tracking-widest text-white/50 uppercase">
          {label}
        </span>
        <span
          className={`text-sm font-bold ${
            isRed ? 'text-rose-400' : 'text-teal-400'
          }`}
        >
          {display}
        </span>
      </div>

      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className={`w-full h-1.5 rounded-full outline-none cursor-pointer ${
          isRed ? 'accent-rose-400' : 'accent-teal-400'
        }`}
      />

      <div className="flex justify-between text-xs text-white/30">
        <span>{fmtMin}</span>
        <span>{fmtMax}</span>
      </div>
    </div>
  );
}

// ── Facts data ─────────────────────────────────────────────────────────────────
const facts = [
  {
    emoji: '🏦',
    stat: '30%',
    label: 'Of U.S. Mortgages Are Assumable',
    description:
      'Roughly 1 in 3 active mortgages in the U.S. is an FHA or VA loan — fully eligible for assumption by a qualified buyer.',
  },
  {
    emoji: '📉',
    stat: '~3%',
    label: 'Typical Assumable Rate',
    description:
      "Millions of homeowners locked in rates between 2–4% during 2020–2022. Less than half of today's market rate.",
  },
  {
    emoji: '💰',
    stat: '$40k+',
    label: 'Average Lifetime Buyer Savings',
    description:
      'Buyers who assume a low-rate loan rather than financing at current rates save tens of thousands over the life of the loan.',
  },
  {
    emoji: '📅',
    stat: '45-90',
    label: 'Days to Close (Typical)',
    description:
      'Assumable loan closings take slightly longer than a standard purchase — but the long-term savings make it well worth the wait.',
  },
  {
    emoji: '🏠',
    stat: '7M+',
    label: 'Assumable Loans Outstanding',
    description:
      'There are an estimated 7+ million assumable FHA and VA mortgages currently outstanding in the U.S. The inventory is massive.',
  },
  {
    emoji: '⚡',
    stat: '0.5%',
    label: 'Max VA Assumption Fee',
    description:
      'VA loans cap the assumption processing fee at just 0.5% of the loan balance — far less than origination costs on a new mortgage.',
  },
  {
    emoji: '📈',
    stat: '7%+',
    label: "Today's 30-Yr Fixed Rate",
    description:
      'As of 2025–2026, a conventional 30-year mortgage runs 7%+ — making a 3% assumable loan worth hundreds less per month.',
  },
  {
    emoji: '🤝',
    stat: '2x',
    label: 'More Showings for Assumable Listings',
    description:
      'Homes marketed with their assumable low rate attract significantly more buyer interest and spend fewer days on the market.',
  },
  {
    emoji: '🎯',
    stat: '~$500',
    label: 'Typical Monthly Payment Difference',
    description:
      "On a $400k loan, the gap between 3% and 7% is roughly $500/month — that's $6,000 a year back in a buyer's pocket.",
  },
];

// ── Main Component ─────────────────────────────────────────────────────────────
export default function FunFacts() {
  const [homePrice, setHomePrice] = useState(400000);
  const [downPct, setDownPct] = useState(10);
  const [assumedRate, setAssumedRate] = useState(3.0);
  const [marketRate, setMarketRate] = useState(7.0);
  const [slide, setSlide] = useState(0);

  const perSlide = 2;
  const totalSlides = Math.ceil(facts.length / perSlide);

  const loanAmount = homePrice * (1 - downPct / 100);

  const mp = (rate: number) => {
    const r = rate / 100 / 12;
    const n = 360;
    return (loanAmount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  };

  const assumedMo = mp(assumedRate);
  const marketMo = mp(marketRate);
  const savedMo = Math.max(0, marketMo - assumedMo);
  const lifetimeSavings = savedMo * 360;
  const savingsPct = marketMo > 0 ? Math.round((savedMo / marketMo) * 100) : 0;
  const barWidth = Math.max(0, Math.min(100, savingsPct));
  const visibleFacts = facts.slice(slide * perSlide, slide * perSlide + perSlide);

  return (
    <div className="min-h-screen text-white bg-[#071525] relative overflow-hidden">
      {/* Global background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[#071525]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(45,212,191,0.18),_transparent_30%),radial-gradient(circle_at_82%_18%,_rgba(59,130,246,0.12),_transparent_24%),radial-gradient(circle_at_50%_65%,_rgba(45,212,191,0.08),_transparent_35%),radial-gradient(circle_at_bottom,_rgba(255,255,255,0.05),_transparent_40%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,_rgba(7,21,37,0.18),_rgba(7,21,37,0.58),_rgba(7,21,37,0.96))]" />
      </div>

      {/* Hero */}
<section className="relative min-h-[400px] md:min-h-[500px] flex flex-col items-center justify-center text-center overflow-hidden px-6">


        <img
          src={heroBg}
          alt="Carousel with lights"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Hero overlays */}
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(7,21,37,0.28),rgba(7,21,37,0.5),rgba(7,21,37,0.9))]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(45,212,191,0.22),transparent_32%),radial-gradient(circle_at_85%_20%,rgba(59,130,246,0.16),transparent_24%),radial-gradient(circle_at_15%_25%,rgba(255,255,255,0.08),transparent_22%)]" />
        <div className="absolute inset-0 backdrop-blur-[1px]" />

        <Reveal className="relative z-10 max-w-3xl">
          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="h-px w-10 bg-teal-400/50" />
            <span className="text-teal-300 text-xs font-bold tracking-[0.28em] uppercase">
              Fun Facts
            </span>
            <span className="h-px w-10 bg-teal-400/50" />
          </div>

          <h1 className="font-serif text-5xl md:text-7xl font-bold text-white mb-5 tracking-tight">
            The Numbers
          </h1>

          <p className="text-white/75 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Assumable mortgages are the secret cheat code in real estate - unknown to
            many but a short cut that can save buyers and sellers time and money. A
            true game changer, returning the value and fun to buying and selling a home.
          </p>
        </Reveal>
      </section>

      {/* Calculator + Facts side by side */}
      <section className="pt-6 pb-20 px-6 max-w-7xl mx-auto relative">

        <div className="absolute inset-0 -z-10 pointer-events-none">
          <div className="absolute left-[8%] top-[12%] h-72 w-72 rounded-full bg-teal-400/10 blur-3xl" />
          <div className="absolute right-[6%] top-[20%] h-80 w-80 rounded-full bg-sky-400/10 blur-3xl" />
          <div className="absolute left-1/2 bottom-[8%] h-72 w-72 -translate-x-1/2 rounded-full bg-white/5 blur-3xl" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Calculator */}
          <Reveal className="bg-[#0d1f35]/80 backdrop-blur-sm border border-white/10 rounded-3xl p-8 md:p-10">
            <div className="mb-10 text-center">
              <div className="flex items-center justify-center gap-3 mb-4">
                <span className="h-px w-10 bg-teal-400/50" />
                <span className="text-teal-400 text-xs font-bold tracking-widest uppercase">
                  Interactive Tool
                </span>
                <span className="h-px w-10 bg-teal-400/50" />
              </div>

              <h2 className="font-serif text-4xl md:text-5xl text-white mb-3">
                Buyer Savings Calculator
              </h2>

              <p className="text-white/60 max-w-lg mx-auto leading-relaxed">
                Move the sliders to see how a lower rate turns &ldquo;maybe
                someday&rdquo; into &ldquo;we can actually afford this.&rdquo;
              </p>
            </div>

            <div className="grid xl:grid-cols-[1.15fr,0.95fr] gap-8 items-start">
              <div className="space-y-6">
                <SliderRow
                  label="Home price"
                  value={homePrice}
                  display={`$${homePrice.toLocaleString()}`}
                  min={200000}
                  max={900000}
                  step={10000}
                  onChange={setHomePrice}
                />

                <SliderRow
                  label="Down payment"
                  value={downPct}
                  display={`${downPct}%`}
                  min={5}
                  max={30}
                  step={1}
                  onChange={setDownPct}
                />

                <SliderRow
                  label="Assumable rate"
                  value={assumedRate}
                  display={`${assumedRate.toFixed(2)}%`}
                  min={1.5}
                  max={5}
                  step={0.125}
                  onChange={setAssumedRate}
                />

                <SliderRow
                  label="Market rate"
                  value={marketRate}
                  display={`${marketRate.toFixed(2)}%`}
                  min={5}
                  max={7.5}
                  step={0.125}
                  onChange={setMarketRate}
                  isRed
                />
              </div>

              <div className="p-6 rounded-2xl bg-[#071525]/80 border border-white/10 space-y-4">
                <div className="text-xs font-bold tracking-widest text-white/50 uppercase mb-1">
                  Monthly payments
                </div>

                <div className="flex justify-between items-baseline gap-4">
                  <div>
                    <div className="text-xs text-white/50 uppercase mb-1">
                      Assumable
                    </div>
                    <div className="text-2xl font-semibold text-teal-400">
                      <AnimatedNumber value={Math.round(assumedMo)} prefix="$" />
                    </div>
                  </div>

                  <div>
                    <div className="text-xs text-white/50 uppercase mb-1">
                      Market
                    </div>
                    <div className="text-2xl font-semibold text-rose-400">
                      <AnimatedNumber value={Math.round(marketMo)} prefix="$" />
                    </div>
                  </div>
                </div>

                <div className="mt-4">
                  <div className="flex justify-between text-xs text-white/60 mb-1">
                    <span>Monthly savings</span>
                    <span className="font-semibold text-teal-300">
                      <AnimatedNumber value={Math.round(savedMo)} prefix="$" />
                      /mo
                    </span>
                  </div>

                  <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-teal-400"
                      style={{ width: `${barWidth}%` }}
                    />
                  </div>

                  <div className="mt-3 text-xs text-white/50">
                    Over 30 years, that&rsquo;s roughly{' '}
                    <span className="font-semibold text-teal-300">
                      <AnimatedNumber
                        value={Math.round(lifetimeSavings)}
                        prefix="$"
                      />
                    </span>{' '}
                    in total interest savings.
                  </div>
                </div>

                <div className="mt-4 text-xs text-white/40">
                  Estimates only, assumes 30-year fixed term and excludes taxes,
                  insurance, and HOA dues. Always verify actual terms with your lender.
                </div>

                {/* buttons removed per final design
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-teal-500 text-sm font-semibold text-[#071525] hover:bg-teal-400 transition-colors"
                  >
                    Run my scenario
                  </Link>

                  <button
                    type="button"
                    className="inline-flex items-center justify-center px-4 py-2 rounded-full border border-white/20 text-sm font-semibold text-white/80 hover:bg-white/5 transition-colors"
                  >
                    Share this
                  </button>
                </div>
                */}
              </div>
            </div>
          </Reveal>

          {/* Right: Fun facts carousel */}
          <Reveal
            delay={100}
            className="bg-[#0d1f35]/80 backdrop-blur-sm border border-white/10 rounded-3xl p-8 md:p-10"
          >
            <div className="mb-10 text-center">
              <div className="flex items-center justify-center gap-3 mb-4">
                <span className="h-px w-10 bg-teal-400/50" />
                <span className="text-teal-400 text-xs font-bold tracking-widest uppercase">
                  Fast Facts
                </span>
                <span className="h-px w-10 bg-teal-400/50" />
              </div>

              <h2 className="font-serif text-3xl md:text-5xl text-white mb-3">
                Cracking the Code
              </h2>

              <p className="text-white/60 max-w-2xl mx-auto leading-relaxed">
                A low-rate assumable mortgage can reshape affordability, shift
                negotiating power, and create meaningful long-term savings for both
                buyers and sellers.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {visibleFacts.map((fact, idx) => (
                <StatCard
                  key={fact.label}
                  emoji={fact.emoji}
                  stat={fact.stat}
                  label={fact.label}
                  description={fact.description}
                  delay={idx * 80}
                />
              ))}
            </div>

            {totalSlides > 1 && (
              <div className="flex justify-center items-center gap-3 mt-8">
                <button
                  type="button"
                  onClick={() => setSlide((s) => Math.max(0, s - 1))}
                  disabled={slide === 0}
                  className="px-3 py-1.5 rounded-full text-xs font-semibold border border-white/20 text-white/70 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/5 transition-colors"
                >
                  Prev
                </button>

                <div className="flex gap-1.5">
                  {Array.from({ length: totalSlides }).map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setSlide(i)}
                      className={`w-2 h-2 rounded-full ${
                        i === slide ? 'bg-teal-400' : 'bg-white/20'
                      }`}
                      aria-label={`Go to slide ${i + 1}`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setSlide((s) => Math.min(totalSlides - 1, s + 1))
                  }
                  disabled={slide === totalSlides - 1}
                  className="px-3 py-1.5 rounded-full text-xs font-semibold border border-white/20 text-white/70 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/5 transition-colors"
                >
                  Next
                </button>
              </div>
            )}
          </Reveal>
        </div>
      </section>
    </div>
  );
}
