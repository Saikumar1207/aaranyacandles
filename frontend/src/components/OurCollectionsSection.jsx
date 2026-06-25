import React, { useState, useEffect } from "react";
// Import optimized premium icon from lucide-react
import { ArrowUpRight } from "lucide-react";

export default function OurCollectionsSection({
  id,
  title,
  subtitle,
  imageUrl,
  hoverImageUrl,
  index,
}) {
  const [isTapped, setIsTapped] = useState(false);
  const isOddCard = index % 2 === 1;

  useEffect(() => {
    const targetSection = document.getElementById("showcase-gallery-section");
    if (!targetSection) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          setIsTapped(false);
        }
      },
      { threshold: 0.0 },
    );

    observer.observe(targetSection);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`flex flex-col w-full max-w-[260px] sm:max-w-[285px] group bg-transparent mx-auto opacity-0 translate-y-4 animate-[fadeUp_0.8s_ease-out_forwards]
        ${isOddCard ? "sm:pt-16 pt-0" : "pt-0"}`}
      style={{ animationDelay: `${index * 120}ms` }}
    >
      {/* A. UNIFIED TITLE BLOCKS (MOBILE ONLY) */}
      <div className="block sm:hidden mb-3 px-1">
        {/* Title uses Playfair Display with Midnight Cedar -> text-cedar, switching to Raw Beeswax (text-terracotta) on active toggle */}
        <h3
          className={`text-xl font-serif font-bold tracking-wide transition-colors duration-300 ${isTapped ? "text-terracotta" : "text-cedar"}`}
        >
          {title}
        </h3>
        {/* Subtext uses Inter with Distant Moss -> text-moss tracking-[0.25em] font-medium */}
        <p className="font-sans text-[10px] uppercase tracking-[0.25em] font-medium text-moss mt-1.5">
          {subtitle}
        </p>
      </div>

      {/* B. ALTERNATING TITLE BLOCKS (DESKTOP/TABLET ONLY - sm:block hidden) */}
      {isOddCard && (
        <div className="hidden sm:block mb-5 px-1 transition-transform duration-500 ease-out md:group-hover:translate-x-1.5">
          <h3
            className={`text-2xl font-serif font-bold tracking-wide transition-colors duration-300 ${isTapped ? "text-[#4a5d4e]" : "text-cedar md:group-hover:text-terracotta"}`}
          >
            {title}
          </h3>
          <p className="font-sans text-[10px] uppercase tracking-[0.25em] font-medium text-moss mt-1.5">
            {subtitle}
          </p>
        </div>
      )}

      {/* 3D Perspective Container Frame Box */}
      <div
        onClick={() => setIsTapped(!isTapped)}
        onMouseLeave={() => setIsTapped(false)}
        className="w-full h-[350px] sm:h-[410px] [perspective:1200px] cursor-pointer"
      >
        <div
          className="relative w-full h-full transition-transform duration-[350ms] [cubic-bezier(0.25,1,0.5,1)] [transform-style:preserve-3d]
            sm:group-hover:[transform:rotateY(-180deg)]"
          style={{ transform: isTapped ? "rotateY(-180deg)" : "" }}
        >
          {/* FRONT CARD PANEL FACE */}
          <div className="absolute inset-0 w-full h-full rounded-[24px] overflow-hidden bg-matcha border border-moss/10 shadow-[0_4px_20px_rgba(26,37,44,0.015)] [backface-visibility:hidden] z-20">
            <img
              src={imageUrl}
              alt={title}
              className="w-full h-full object-cover brightness-[0.98]"
              loading="lazy"
            />
            <div className="absolute inset-0 rounded-[24px] ring-1 ring-inset ring-black/5 pointer-events-none" />
            
            {/* Minimalist Mobile/Tablet Touch Indicator Tag */}
            <div className="absolute bottom-4 right-4 sm:hidden z-30">
              <span className="inline-flex items-center gap-1 bg-matcha/90 backdrop-blur-sm border border-moss/10 p-2 rounded-xl text-cedar font-sans text-[9px] uppercase tracking-wider font-semibold shadow-sm">
                Flip
                <ArrowUpRight className="w-3 h-3 text-terracotta stroke-[2]" />
              </span>
            </div>
          </div>

          {/* BACK CARD PANEL FACE */}
          {/* Background shifts to deep Midnight Cedar base configuration (#1a252c) */}
          <div className="absolute inset-0 w-full h-full rounded-[24px] overflow-hidden bg-cedar border border-moss/20 shadow-lg [transform:rotateY(180deg)] [backface-visibility:hidden] z-10">
            <img
              src={hoverImageUrl || imageUrl}
              alt={`${title} detail`}
              className="w-full h-full object-cover brightness-[0.45] contrast-[1.02]"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-cedar/60 via-transparent to-transparent pointer-events-none" />
            
            {/* Quick Floating Explore Button Layer formatted in Inter with Matcha Foam text */}
            <div className="absolute bottom-5 left-5">
              <span className="font-sans text-[10px] uppercase tracking-[0.25em] font-semibold text-matcha bg-cedar/40 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 shadow-sm transition-transform duration-300 hover:scale-105">
                Explore
              </span>
            </div>
            <div className="absolute inset-0 rounded-[24px] ring-1 ring-inset ring-white/10 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* C. ALTERNATING TITLE BLOCKS (DESKTOP/TABLET ONLY - sm:block hidden) */}
      {!isOddCard && (
        <div className="hidden sm:block mt-5 px-1 transition-transform duration-500 ease-out md:group-hover:translate-x-1.5">
          <h3
            className={`text-2xl font-serif font-bold tracking-wide transition-colors duration-300 ${isTapped ? "text-terracotta" : "text-cedar md:group-hover:text-terracotta"}`}
          >
            {title}
          </h3>
          <p className="font-sans text-[10px] uppercase tracking-[0.25em] font-medium text-moss mt-1.5">
            {subtitle}
          </p>
        </div>
      )}
    </div>
  );
}
