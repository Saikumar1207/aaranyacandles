import React, { useState, useEffect } from "react";
// Import optimized premium icon from lucide-react
import { ArrowUpRight } from "lucide-react";

export default function CollectionsCard({
  id,
  title,
  subtitle,
  imageUrl,
  hoverImageUrl,
  index,
}) {
  const [isTapped, setIsTapped] = useState(false);
  
  // Desktop layout alternate shift configuration (4 in a row)
  const isDesktopAlternate = index % 4 === 1 || index % 4 === 3;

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
      className={`flex flex-col w-full max-w-[240px] sm:max-w-[260px] group bg-transparent mx-auto opacity-0 translate-y-4 animate-[fadeUp_0.8s_ease-out_forwards]
        ${isDesktopAlternate ? "lg:pt-12 pt-0" : "pt-0"}`}
      style={{ animationDelay: `${index * 120}ms` }}
    >
      {/* A. UNIFIED TITLE BLOCKS (MOBILE ONLY - Center Aligned) */}
      <div className="block lg:hidden mb-3 px-1 text-center">
        <h3
          className={`text-xl font-serif font-medium tracking-wide transition-colors duration-300 ${isTapped ? "text-[#BFA38A]" : "text-[#2C2520]"}`}
        >
          {title}
        </h3>
        <p className="font-sans text-[10px] uppercase tracking-[0.25em] font-normal text-[#8C8276] mt-1.5 mx-auto text-center">
          {subtitle}
        </p>
      </div>

      {/* B. ALTERNATING TITLE BLOCKS (DESKTOP ONLY - Left Aligned) */}
      {isDesktopAlternate && (
        <div className="hidden lg:block mb-4 px-1 transition-transform duration-500 ease-out md:group-hover:translate-x-1.5">
          <h3
            className={`text-2xl font-serif font-medium tracking-wide transition-colors duration-300 ${isTapped ? "text-[#BFA38A]" : "text-[#2C2520] md:group-hover:text-[#BFA38A]"}`}
          >
            {title}
          </h3>
          <p className="font-sans text-[10px] uppercase tracking-[0.25em] font-normal text-[#8C8276] mt-1.5">
            {subtitle}
          </p>
        </div>
      )}

      {/* 3D Perspective Container Frame Box */}
      <div
        onClick={() => setIsTapped(!isTapped)}
        onMouseLeave={() => setIsTapped(false)}
        className="w-full h-[290px] sm:h-[340px] [perspective:1200px] cursor-pointer"
      >
        <div
          className="relative w-full h-full transition-transform duration-[450ms] [cubic-bezier(0.25,1,0.5,1)] [transform-style:preserve-3d]
            sm:group-hover:[transform:rotateY(-180deg)]"
          style={{ transform: isTapped ? "rotateY(-180deg)" : "" }}
        >
          {/* FRONT CARD PANEL FACE */}
          <div className="absolute inset-0 w-full h-full overflow-hidden bg-[#FAF8F5] border border-[#EAE6E1] [backface-visibility:hidden] z-20">
            <img
              src={imageUrl}
              alt={title}
              className="w-full h-full object-cover brightness-[0.98] transition-transform duration-700 ease-out sm:group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 ring-1 ring-inset ring-black/5 pointer-events-none" />
            
            {/* Minimalist Mobile/Tablet Touch Indicator Tag */}
            <div className="absolute bottom-3 right-3 lg:hidden z-30">
              <span className="inline-flex items-center gap-1 bg-[#FAF8F5]/90 backdrop-blur-sm border border-[#EAE6E1] p-2 text-[#2C2520] font-sans text-[9px] uppercase tracking-wider font-semibold shadow-sm">
                Flip
                <ArrowUpRight className="w-3 h-3 text-[#8C8276]" />
              </span>
            </div>
          </div>

          {/* BACK CARD PANEL FACE */}
          <div className="absolute inset-0 w-full h-full overflow-hidden bg-[#2C2520] border border-[#EAE6E1]/20 [transform:rotateY(180deg)] [backface-visibility:hidden] z-10">
            <img
              src={hoverImageUrl || imageUrl}
              alt={`${title} detail`}
              className="w-full h-full object-cover brightness-[0.4] contrast-[1.0]"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2C2520]/80 via-transparent to-transparent pointer-events-none" />
            
            {/* Quick Floating Explore Button Layer */}
            <div className="absolute bottom-4 left-4">
              <span className="font-sans text-[10px] uppercase tracking-[0.25em] font-semibold text-[#FAF8F5] bg-[#FAF8F5]/10 backdrop-blur-md px-4 py-2 border border-[#FAF8F5]/20 shadow-sm transition-all duration-300 hover:bg-[#FAF8F5] hover:text-[#2C2520]">
                Explore
              </span>
            </div>
            <div className="absolute inset-0 ring-1 ring-inset ring-white/10 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* C. ALTERNATING TITLE BLOCKS (DESKTOP ONLY - Left Aligned) */}
      {!isDesktopAlternate && (
        <div className="hidden lg:block mt-4 px-1 transition-transform duration-500 ease-out md:group-hover:translate-x-1.5">
          <h3
            className={`text-2xl font-serif font-medium tracking-wide transition-colors duration-300 ${isTapped ? "text-[#BFA38A]" : "text-[#2C2520] md:group-hover:text-[#BFA38A]"}`}
          >
            {title}
          </h3>
          <p className="font-sans text-[10px] uppercase tracking-[0.25em] font-normal text-[#8C8276] mt-1.5">
            {subtitle}
          </p>
        </div>
      )}
    </div>
  );
}