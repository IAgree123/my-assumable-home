import useInView from "../hooks/useInView";

export default function TestimonialsSection() {
  const [ref, inView] = useInView({ threshold: 0.4, once: false });

  return (
    <section ref={ref} className="py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-5xl mx-auto px-4">
        
        {/* Header Block */}
        <div 
          className={`transform transition-all duration-1000 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <h2 className="text-3xl font-bold text-black mb-8">
            What Clients Are Saying
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          
          {/* Testimonial 1 */}
          <div 
            className={`p-6 bg-white border border-slate-200 rounded-lg transform transition-all duration-1000 delay-100 ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
          >
            <p className="text-slate-700 mb-4 text-sm">
              &quot;We sold our home faster than expected by highlighting the
              assumable low-rate mortgage. The team walked us through every
              step.&quot;
            </p>
            <p className="text-sm font-semibold text-black">
              – Seller, Austin TX
            </p>
          </div>

          {/* Testimonial 2 */}
          <div 
            className={`p-6 bg-white border border-slate-200 rounded-lg transform transition-all duration-1000 delay-300 ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
          >
            <p className="text-slate-700 mb-4 text-sm">
              &quot;Assuming an existing loan saved us hundreds per month versus
              getting a new mortgage at today&apos;s rates.&quot;
            </p>
            <p className="text-sm font-semibold text-black">
              – Buyer, Round Rock TX
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
