// src/components/ProcessSection.tsx

import React from 'react';

// Imported from the assets folder with the .jpeg extension
import step1Img from '../assets/Step1.jpeg';
import step2Img from '../assets/Step2.jpeg';
import step3Img from '../assets/Step3.jpeg';
import step4Img from '../assets/Step4.jpeg';

export default function ProcessSection() {
  const steps = [
    {
      num: "01",
      stepLabel: "STEP 1",
      title: "ATTEND A LIVE WEBINAR",
      text: "Join one of our free live educational webinars to learn how assumable mortgages work, which loans qualify, and how buyers and sellers can both use them to lower payments.",
      image: step1Img
    },
    {
      num: "02",
      stepLabel: "STEP 2",
      title: "SCHEDULE A CALL",
      text: "Book a private call with our team so we can walk through your goals, review your current loan or purchase plan, and map out the best assumable strategy for you.",
      image: step2Img
    },
    {
      num: "03",
      stepLabel: "STEP 3",
      title: "LIST ON LOCAL MLS",
      text: "We coordinate with you and your local agent to highlight the assumable feature in the MLS so buyers immediately understand the rate and payment advantage your home offers.",
      image: step3Img
    },
    {
      num: "04",
      stepLabel: "STEP 4",
      title: "FEATURE ON OUR SITE",
      text: "Your listing is featured on MyAssumableHome.com where buyers specifically searching for assumable homes can discover your property and reach out.",
      image: step4Img
    }
  ];

  return (
    <section className="bg-zinc-950 py-24 px-6 relative z-10 text-white">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <p className="text-[11px] font-semibold tracking-[0.4em] uppercase text-emerald-400 mb-4">
            How it works
          </p>
          <h2 className="text-3xl md:text-5xl font-semibold leading-tight mb-6">
            Our four step process
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
            We guide you from first questions to closing, keeping the assumable mortgage advantage front and center at every step.
          </p>
        </div>

        {/* The Parent Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {steps.map((step, index) => (
            <div
              key={index}
              className="group/card relative h-[350px] md:h-[400px] w-full rounded-2xl overflow-hidden cursor-pointer bg-zinc-900 border border-zinc-800/50"
            >
              
              {/* Background Image Layer */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-all duration-700 ease-out opacity-20 group-hover/card:opacity-40 group-hover/card:scale-105"
                style={{ backgroundImage: `url(${step.image})` }}
              />
              
              {/* Dark Gradient Overlay to ensure text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent transition-opacity duration-500" />

              {/* Number removed from here as requested */}

              {/* Default View Content (Visible when NOT hovered) */}
              <div className="absolute inset-0 flex flex-col justify-end p-8 transition-all duration-500 ease-out group-hover/card:translate-y-8 group-hover/card:opacity-0">
                <p className="text-emerald-400 text-sm font-bold tracking-[0.25em] mb-3">
                  {step.stepLabel}
                </p>
                {/* Increased title text size to text-2xl and font-bold */}
                <h3 className="text-2xl font-bold text-white leading-tight">
                  {step.title}
                </h3>
              </div>

              {/* Hover Reveal Text (Visible WHEN hovered) */}
              <div className="absolute inset-0 flex flex-col justify-center p-8 opacity-0 translate-y-8 transition-all duration-500 ease-out group-hover/card:opacity-100 group-hover/card:translate-y-0 bg-zinc-950/70 backdrop-blur-md">
                <p className="text-emerald-400 text-sm font-bold tracking-[0.25em] mb-4">
                  {step.stepLabel}
                </p>
                {/* Increased hover text size from text-sm to text-base/text-lg, added medium weight */}
                <p className="text-zinc-100 text-base md:text-lg leading-relaxed font-medium">
                  {step.text}
                </p>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
