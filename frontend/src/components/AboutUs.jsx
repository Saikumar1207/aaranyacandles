import React from 'react';

import { storyMilestones } from '../data/storeData';

const OurStoryShowcase = () => {

  return (
    /* CHANGED ONLY: Maintained your black background while loading your custom theme color selection overrides */
    <div className="bg-[#0F0F1A] text-[#B6CC98] font-sans selection:bg-[#E07A5F]/20">
      {/* 
        Scroll track track length: 2 story panels = h-[200vh].
        Adjust this dynamically based on how many narrative points you add!
      */}
      <div className="relative h-[200vh] w-full">
        
        {/* LEFT COLUMN: Scrolling Brand Narrative Panels */}
        <div className="w-full md:w-1/2 md:absolute md:left-0 md:top-0 z-10">
          {storyMilestones.map((milestone) => (
            <div
              key={`story-${milestone.id}`}
              className="h-screen w-full flex flex-col justify-center px-8 sm:px-12 lg:px-24 py-16 md:sticky md:top-0 bg-[#0F0F1A]"
            >
              {/* CHANGED ONLY: Assigned your warm Terracotta color (#E07A5F) to the upper taglines */}
              <span className="text-[#E07A5F] tracking-[0.25em] text-xs font-semibold uppercase mb-3">
                {milestone.tagline}
              </span>
              
              {/* CHANGED ONLY: Assigned a luxurious Warm Ivory color (#FFFDF0) to your main section headers */}
              <h2 className="text-2xl lg:text-3xl font-serif font-bold tracking-wide mb-8 text-[#FFFDF0]">
                {milestone.title}
              </h2>

              {/* CHANGED ONLY: Assigned an elegant Soft Matcha Powder green (#B6CC98) to long paragraphs */}
              <div className="space-y-5 text-[#B6CC98] font-sans text-sm font-medium tracking-wide leading-relaxed max-w-xl">
                {milestone.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              {/* Counter / Metrics Layout */}
              {/* CHANGED ONLY: Updated the structural dividing accent line to match your matcha tones */}
              <div className="grid grid-cols-3 gap-4 mt-12 pt-8 border-t border-[#B6CC98]/20 max-w-xl">
                {milestone.stats.map((stat, idx) => (
                  <div key={idx} className="text-left">
                    {/* CHANGED ONLY: Highlighted primary values in Terracotta (#E07A5F) */}
                    <div className="text-2xl lg:text-3xl font-serif font-bold text-[#E07A5F] tracking-tight">
                      {stat.value}
                    </div>
                    {/* CHANGED ONLY: Assigned a complementary muted mossy green tone to the labels */}
                    <div className="text-[10px] lg:text-xs tracking-wider text-[#829A64] font-semibold mt-1 uppercase">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* RIGHT COLUMN: Pinned Luxury Visuals Display */}
        <div className="sticky top-0 right-0 hidden md:block md:w-1/2 h-screen overflow-hidden bg-[#0F0F1A] float-right">
          <div className="absolute inset-0 flex items-center justify-center p-12 lg:p-20">
            {/* 
              FIXED: Reduced max-w-md down to max-w-[320px] (or max-w-xs / max-w-sm) 
              to make the card more compact, giving it a much cleaner boutique look.
            */}
            {/* CHANGED ONLY: Framed the card container with a subtle matcha border token */}
            <div className="w-full max-w-[320px] aspect-[4/5] bg-[#0F0F1A] border border-[#B6CC98]/10 relative shadow-2xl overflow-hidden group">
              <img
                src="./src/Logo.jpeg" 
                alt="Tavva Srinivas & Co. Luxury Showroom Experience"
                className="w-full h-full object-cover object-center brightness-95 transition-transform duration-700 group-hover:scale-105"
              />
              {/* Subtle ambient lighting vignette across the image */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F1A]/80 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default OurStoryShowcase;
