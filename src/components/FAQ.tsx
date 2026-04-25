import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const faqs = [
  {
    question: "How do I know if my home qualifies?",
    answer:
      "That's where we come in. All we need is your loan number and we can contact your mortgage servicer and ask all necessary questions to ensure there won't be any roadblocks in getting your home sold. Not every situation is the same, so it is important to have a team with experience in handling these types of transactions so you don't encounter any surprises along the way.",
  },
  {
    question: "How does the down payment differ from a traditional mortgage?",
    answer:
      "The buyer has to make up the difference between the current balance on the mortgage and the current value of the home. For example, if the seller has a remaining $300k balance on their mortgage and the house is valued at $450k, the buyer needs to have $150k to put down or take out a second loan with your mortgage provider to cover the difference.",
  },
  {
    question: "Does it have to be a Buyer's Primary Residence to Assume the Loan?",
    answer:
      "To qualify for the property, per the United States Department of Housing and Urban Development, you must have intent to reside at the property for a minimum of one year. This means you must live in the home for more than six months out of the year.",
  },
  {
    question: "Is there an additional fee for using Assumable Homes?",
    answer:
      "There is no additional fee beyond the negotiated upon commission rate between you and your realtor. Other companies charge additional percentages to facilitate the process but Assumable Homes does not charge anything extra.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.1,
    },
  },
};

const rowVariants = {
  hidden: { opacity: 0, y: 48, filter: 'blur(12px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
  },
};

const FAQItem = ({ faq, index }: { faq: { question: string; answer: string }; index: number }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      variants={rowVariants}
      className="border-b border-white/10 py-7"
    >
      <button
        className="w-full flex justify-between items-center text-left group focus:outline-none"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        <span className="text-[#2ecc8a] font-mono text-sm mr-5 flex-shrink-0 opacity-70">
          {String(index + 1).padStart(2, '0')}
        </span>

        <span
          className={`flex-1 text-lg md:text-xl font-semibold tracking-tight transition-colors duration-300 ${
            isOpen ? 'text-[#2ecc8a]' : 'text-white group-hover:text-[#2ecc8a]'
          }`}
        >
          {faq.question}
        </span>

        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.35, ease: 'easeInOut' }}
          className={`ml-6 flex-shrink-0 w-8 h-8 rounded-full border flex items-center justify-center transition-colors duration-300 ${
            isOpen
              ? 'border-[#2ecc8a] bg-[#2ecc8a]/10'
              : 'border-white/20 group-hover:border-[#2ecc8a]/50'
          }`}
        >
          <svg
            className={`w-4 h-4 transition-colors duration-300 ${
              isOpen ? 'text-[#2ecc8a]' : 'text-white/50 group-hover:text-[#2ecc8a]'
            }`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0, y: -8, filter: 'blur(6px)' }}
            animate={{ height: 'auto', opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ height: 0, opacity: 0, y: -8, filter: 'blur(6px)' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="pt-4 pl-10 pr-12 text-base md:text-lg text-white/60 font-light leading-relaxed">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default function FAQ() {
  return (
    <div
      className="min-h-screen text-white"
      style={{
        background: `
          radial-gradient(ellipse 80% 60% at 50% 10%, rgba(46,204,138,0.12) 0%, rgba(13,31,56,0.0) 70%),
          #0d1f38
        `,
      }}
    >
      {/* Hero banner */}
      <motion.div
        initial={{ opacity: 0, scale: 1.04, filter: 'blur(8px)' }}
        animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="relative w-full h-64 md:h-80 flex flex-col items-center justify-center overflow-hidden"
        style={{
          backgroundImage:
            'linear-gradient(to bottom, rgba(13,31,56,0.55) 0%, rgba(13,31,56,0.85) 100%), url(https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1400&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <motion.h1
          initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl md:text-6xl font-extrabold tracking-tight text-white text-center drop-shadow-lg"
          style={{ fontFamily: "'Georgia', serif" }}
        >
          FAQ's
        </motion.h1>

        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 h-1 w-20 bg-[#2ecc8a] rounded-full origin-left"
        />
      </motion.div>

      {/* FAQ accordion body */}
      <div className="max-w-4xl mx-auto px-6 py-20">

        <motion.p
          initial={{ opacity: 0, x: -20, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-[#2ecc8a] text-sm font-mono uppercase tracking-widest mb-10"
        >
          Common Questions
        </motion.p>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          {faqs.map((faq, index) => (
            <FAQItem key={index} faq={faq} index={index} />
          ))}
        </motion.div>
      </div>
    </div>
  );
}
