import useInView from "../hooks/useInView";

export default function ListingsSection() {
  const [ref, inView] = useInView({ threshold: 0.4, once: false });

  return (
    <section ref={ref} className="py-24 bg-white overflow-hidden">
      <div className="max-w-5xl mx-auto px-4">
        
        {/* Header Block */}
        <div 
          className={`transform transition-all duration-1000 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <h2 className="text-3xl font-bold text-black mb-6">
            Featured Assumable Listings
          </h2>
          <p className="text-slate-700 mb-10">
            Sample properties showing how assumable mortgages can unlock better
            monthly payments. Replace these with live listings when ready.
          </p>
        </div>

        {/* Listings Grid */}
        <div className="grid gap-6 md:grid-cols-3">
          
          {/* Card 1 */}
          <div 
            className={`border border-slate-200 rounded-lg overflow-hidden bg-white transform transition-all duration-1000 delay-100 ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
          >
            <div className="h-32 bg-slate-200"></div>
            <div className="p-4 space-y-2">
              <p className="text-sm font-semibold text-black">
                3 Bed • 2 Bath • Austin, TX
              </p>
              <p className="text-xs text-slate-500">
                Assumable rate: 2.75% | Est. payment: $X,XXX
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div 
            className={`border border-slate-200 rounded-lg overflow-hidden bg-white transform transition-all duration-1000 delay-300 ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
          >
            <div className="h-32 bg-slate-200"></div>
            <div className="p-4 space-y-2">
              <p className="text-sm font-semibold text-black">
                4 Bed • 3 Bath • Pflugerville, TX
              </p>
              <p className="text-xs text-slate-500">
                Assumable rate: 3.00% | Est. payment: $X,XXX
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div 
            className={`border border-slate-200 rounded-lg overflow-hidden bg-white transform transition-all duration-1000 delay-500 ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
          >
            <div className="h-32 bg-slate-200"></div>
            <div className="p-4 space-y-2">
              <p className="text-sm font-semibold text-black">
                2 Bed • 2 Bath • Cedar Park, TX
              </p>
              <p className="text-xs text-slate-500">
                Assumable rate: 2.50% | Est. payment: $X,XXX
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
