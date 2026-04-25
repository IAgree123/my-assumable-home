import useInView from "../hooks/useInView";
import andrew from "../assets/andrew.jpg";
import candace from "../assets/candace.jpg";
import craig from "../assets/craig.jpg";

const team = [
  {
    name: "ANDREW DOOBAY",
    title: "REALTOR®",
    email: "andrew@myassumablehome.com",
    img: andrew,
  },
  {
    name: "CANDACE COMER",
    title: "REALTOR®",
    email: "info@myassumablehome.com",
    img: candace,
  },
  {
    name: "CRAIG SOUZA",
    title: "REALTOR®",
    email: "info@myassumablehome.com",
    img: craig,
  },
];

function TeamCard({
  member,
  index,
  inView,
}: {
  member: any;
  index: number;
  inView: boolean;
}) {
  const delayClass = `delay-${(index + 1) * 200}`; // delay-200, delay-400, delay-600

  return (
    <div
      className={`text-center transform transition-all duration-1000 ease-out ${delayClass} ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
    >
      <img
        src={member.img}
        alt={member.name}
        className="w-48 md:w-56 aspect-[3/4] object-cover object-top mx-auto mb-4 rounded-2xl"
      />
      {/* Name: still a heading-style element but uses global fonts */}
      <h3 className="text-[#1a1a1a] uppercase tracking-widest text-xs md:text-sm font-semibold mb-1">
        {member.name}
      </h3>
      {/* Title: small label text, uses global body font (Inter) */}
      <p className="text-[#4a7c59] uppercase tracking-[0.25em] text-[10px] md:text-xs mb-2">
        {member.title}
      </p>
      <a
        href={`mailto:${member.email}`}
        className="inline-flex items-center gap-1 text-[#777] hover:text-[#4a7c59] text-[10px] md:text-xs uppercase tracking-[0.25em] transition-colors duration-300"
      >
        <span className="w-3 h-3 inline-block">✉</span> Contact
      </a>
    </div>
  );
}

export default function TeamSection() {
  const [headRef, headInView] = useInView({ threshold: 0.4, once: false });

  return (
    <section id="team" className="bg-white py-24 px-6 overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <div
          ref={headRef}
          className={`text-center mb-16 transform transition-all duration-1000 ease-out ${
            headInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <p className="text-[#4a7c59] uppercase tracking-[0.3em] text-xs font-semibold mb-4">
            ABOUT
          </p>
          {/* h2 will now use Playfair Display via your global h1–h4 rule */}
          <h2 className="text-2xl md:text-3xl font-semibold text-[#1a1a1a] tracking-wide mb-4">
            Meet the My Assumable Home Team
          </h2>
          {/* This paragraph will use Inter via the global body font */}
          <p className="text-sm text-[#555] max-w-2xl mx-auto">
            We specialize in connecting buyers and sellers through assumable mortgages so you can
            keep yesterday&apos;s rates in today&apos;s market.
          </p>
        </div>

        <div className="mx-auto max-w-4xl grid gap-6 md:grid-cols-3 items-start">
          {team.map((member, index) => (
            <TeamCard
              key={member.email}
              member={member}
              index={index}
              inView={headInView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
