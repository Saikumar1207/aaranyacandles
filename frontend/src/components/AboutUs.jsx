import React from 'react';
import { storyMilestones } from '../data/storeData';

const OurStoryShowcase = () => {
  return (
    /* MAIN WRAPPER: Deep charcoal background with warm stone styling defaults */
    <div className="bg-[#111116] text-[#EAE6E1] font-sans selection:bg-[#BFA38A]/20">
      {/* Scroll track length: 2 story panels = h-[200vh].
        Adjust this dynamically based on how many narrative points you add!
      */}
      <div className="relative h-[200vh] w-full">
        
        {/* LEFT COLUMN: Scrolling Brand Narrative Panels */}
        <div className="w-full md:w-1/2 md:absolute md:left-0 md:top-0 z-10">
          {storyMilestones.map((milestone) => (
            <div
              key={`story-${milestone.id}`}
              className="h-screen w-full flex flex-col justify-center px-8 sm:px-12 lg:px-24 py-16 md:sticky md:top-0 bg-[#111116]"
            >
              {/* Soft Golden Brand Tagline */}
              <span className="text-[#BFA38A] tracking-[0.25em] text-xs font-semibold uppercase mb-3">
                {milestone.tagline}
              </span>
              
              {/* Premium Ivory Section Header */}
              <h2 className="text-2xl lg:text-3xl font-serif font-medium tracking-wide mb-8 text-[#FAF8F5]">
                {milestone.title}
              </h2>

              {/* Muted Sandstone Long Prose Paragraphs */}
              <div className="space-y-5 text-[#EAE6E1]/80 font-sans text-sm font-normal tracking-wide leading-relaxed max-w-xl">
                {milestone.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              {/* Counter / Metrics Layout */}
              <div className="grid grid-cols-3 gap-4 mt-12 pt-8 border-t border-[#FAF8F5]/10 max-w-xl">
                {milestone.stats.map((stat, idx) => (
                  <div key={idx} className="text-left">
                    {/* Desaturated Terracotta/Red Metric Values */}
                    <div className="text-2xl lg:text-3xl font-serif font-medium text-[#E06A55] tracking-tight">
                      {stat.value}
                    </div>
                    {/* Golden Muted Metric Under-Labels */}
                    <div className="text-[10px] lg:text-xs tracking-wider text-[#BFA38A]/80 font-medium mt-1 uppercase">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* RIGHT COLUMN: Pinned Luxury Visuals Display */}
        <div className="sticky top-0 right-0 hidden md:block md:w-1/2 h-screen overflow-hidden bg-[#111116] float-right">
          <div className="absolute inset-0 flex items-center justify-center p-12 lg:p-20">
            {/* Elegant Media Card Frame */}
            <div className="w-full max-w-[320px] aspect-[4/5] bg-[#111116] border border-[#FAF8F5]/5 relative shadow-2xl overflow-hidden group rounded-lg">
              <img
                src="./src/Logo.jpeg" 
                alt="Aaranya Candles Luxury Showroom Experience"
                className="w-full h-full object-cover object-center brightness-95 transition-transform duration-700 group-hover:scale-103"
              />
              {/* Smooth gradient shadow vignette blending cleanly into our dark background */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#111116]/90 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default OurStoryShowcase;