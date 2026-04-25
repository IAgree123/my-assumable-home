/** @jsxImportSource react */
import React, { useEffect, useState } from 'react';
import emailjs from 'emailjs-com';

declare global {
  namespace JSX {
    interface IntrinsicElements {
      h1: React.DetailedHTMLProps<React.HTMLAttributes<HTMLHeadingElement>, HTMLHeadingElement>;
    }
  }
}

export default function EbookWebinarPage() {
  const [isMounted, setIsMounted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  useEffect(() => {
    // Initialize EmailJS with your User ID (keep this secret in a real app; for demo it's OK)
    emailjs.init('YOUR_USER_ID_HERE'); // <-- replace with your EmailJS User ID
    const timer = setTimeout(() => setIsMounted(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const base = 'transition-all duration-700 ease-out transform';

  // Replace these with your actual links
  const EBOOK_LINK = 'https://myassumablehome.com/assets/AssumableMortgageGuide.pdf';
  const WEBINAR_LINK = 'https://myassumablehome.com/webinar'; // or a Zoom/WebinarJam link, etc.

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // Gather form data
      const form = e.target as HTMLFormElement;
      const templateParams = {
        first_name: form.elements.namedItem('firstName')?.value || '',
        last_name: form.elements.namedItem('lastName')?.value || '',
        email: form.elements.namedItem('email')?.value || '',
        city: form.elements.namedItem('city')?.value || '',
        state: form.elements.namedItem('state')?.value || '',
        zip: form.elements.namedItem('zipCode')?.value || '',
        phone: form.elements.namedItem('phone')?.value || '',
        role: form.elements.namedItem('role')?.value || '',
        // Pass the links as hidden params so they appear in the email
        ebook_link: EBOOK_LINK,
        webinar_link: WEBINAR_LINK,
      };

      // Send via EmailJS
      await emailjs.send(
        'YOUR_SERVICE_ID_HERE',   // <-- replace with your EmailJS Service ID
        'YOUR_TEMPLATE_ID_HERE',  // <-- replace with your EmailJS Template ID
        templateParams
      );

      setSubmitStatus({ type: 'success', message: 'Check your inbox for the ebook and webinar details!' });
      form.reset();
    } catch (err) {
      console.error('EmailJS error:', err);
      setSubmitStatus({ type: 'error', message: 'Failed to send. Please try again later.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    'w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 focus:outline-none focus:border-[#2ecc8a] focus:ring-1 focus:ring-[#2ecc8a] text-sm text-white placeholder-zinc-500';

  return (
    <section className="relative min-h-screen text-white pt-40 pb-24 px-6 overflow-hidden" style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 10%, rgba(46,204,138,0.12) 0%, rgba(13,31,56,0.0) 70%), #0d1f38' }}>
      <div className="relative z-10 max-w-6xl mx-auto">


        <div className={`mb-3 md:mb-5 ${base} ${isMounted ? 'translate-y-0 opacity-100' : '-translate-y-3 opacity-0'}`}>
          <div className="text-[11px] font-semibold tracking-[0.4em] uppercase text-[#2ecc8a]">Free E-Book &amp; Live Webinar</div>
        </div>


        <div className="grid gap-10 md:gap-12 md:grid-cols-2 items-start">


          <div className={`md:pr-8 ${base} delay-150 ${isMounted ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'}`}>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight mb-6">Unlock the Power of Assumable Mortgages with Our Guide &amp; Live Webinar</h1>
            <p className="text-zinc-300 text-sm md:text-base leading-relaxed mb-6">Get instant access to our step-by-step e-book and an invitation to our next live webinar, where we walk through real deals, answer questions, and show you how to save thousands with assumable mortgages.</p>
            <div className="space-y-3 text-sm text-zinc-300 mb-8">
              <p>&#8226; Download the full PDF guide covering buyers and sellers.</p>
              <p>&#8226; Learn how assumable mortgages actually work in today's market.</p>
              <p>&#8226; Get a seat at our next live Q&amp;A webinar with real-world examples.</p>
            </div>
            <p className="text-xs text-zinc-400 max-w-md">One form, two resources: we'll email you the e-book link and webinar access right after signup.</p>
          </div>


          <div className={`-mt-4 md:-mt-6 ${base} delay-300 ${isMounted ? 'translate-x-0 opacity-100' : 'translate-x-4 opacity-0'}`}>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8 shadow-2xl backdrop-blur-xl max-w-md md:ml-auto">
              <h2 className="text-xl md:text-2xl font-semibold mb-6">Get E-Book &amp; Webinar Access</h2>
              <form className="space-y-3" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    name="firstName"
                    className={inputClass}
                    placeholder="First Name *"
                    required
                  />
                  <input
                    type="text"
                    name="lastName"
                    className={inputClass}
                    placeholder="Last Name *"
                    required
                  />
                </div>
                <input
                  type="email"
                  name="email"
                  className={inputClass}
                  placeholder="Email Address *"
                  required
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    name="city"
                    className={inputClass}
                    placeholder="City"
                  />
                  <input
                    type="text"
                    name="state"
                    className={inputClass}
                    placeholder="State"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    name="zipCode"
                    className={inputClass}
                    placeholder="Zip Code"
                  />
                  <input
                    type="tel"
                    name="phone"
                    className={inputClass}
                    placeholder="Phone"
                  />
                </div>
                <select
                  name="role"
                  className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 focus:outline-none focus:border-[#2ecc8a] text-sm text-white"
                  defaultValue=""
                >
                  <option value="" disabled>Are you a buyer, seller, or agent?</option>
                  <option value="buyer">Buyer</option>
                  <option value="seller">Seller</option>
                  <option value="agent">Real estate agent</option>
                  <option value="other">Other / just curious</option>
                </select>
                <div className="flex items-start gap-2">
                  <input
                    id="consent"
                    type="checkbox"
                    className="mt-0.5 w-4 h-4 rounded border-white/20 bg-white/5 text-[#2ecc8a] focus:ring-[#2ecc8a]"
                    required
                  />
                  <label htmlFor="consent" className="text-[10px] leading-relaxed text-zinc-400">
                    I agree to receive emails about the free e-book, webinar, and related assumable mortgage education from My Assumable Home. You can unsubscribe at any time.
                  </label>
                </div>
                <button
                  type="submit"
                  className={`w-full mt-1 inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-[#2ecc8a] hover:bg-white hover:text-[#0d1f38] text-[11px] font-semibold tracking-wide uppercase text-[#0d1f38] transition-colors duration-300 ${isSubmitting ? 'opacity-50' : ''}`}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Sending…' : 'Get E-Book &amp; Webinar Access'}
                </button>
                <p className="text-[10px] text-zinc-500 text-center mt-2">No spam—just clear, step-by-step help using assumable mortgages to lower your payment and qualify for more home.</p>
              </form>

              {/* Status message */}
              {submitStatus && (
                <p className={submitStatus.type === 'success' ? 'text-green-400 mt-2' : 'text-red-400 mt-2'}>
                  {submitStatus.message}
                </p>
              )}
            </div>
          </div>


        </div>
      </div>
    </section>
  );
}
