import React, { useRef, useState, useEffect } from "react";
import {
  Heart,
  Share2,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { bestsellers } from "../data/storeData";

export default function BestSellers() {
  const scrollContainerRef = useRef(null);
  const [canScroll, setCanScroll] = useState(false);

  useEffect(() => {
    if (bestsellers.length > 2) {
      setCanScroll(true);
    } else {
      setCanScroll(false);
    }
  }, []);

  const handleArrowScroll = (direction) => {
    if (scrollContainerRef.current) {
      const firstCard = scrollContainerRef.current.firstChild;
      const scrollDistance = firstCard ? firstCard.offsetWidth + 20 : 265;
      
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollDistance : scrollDistance,
        behavior: "smooth",
      });
    }
  };

  return (
    <section 
      className="w-full h-[calc(100vh-64px)] min-h-[calc(100vh-64px)] py-6 md:py-8 px-4 sm:px-8 md:px-12 lg:px-16 select-none overflow-hidden relative flex flex-col justify-center"
      style={{
        background: "radial-gradient(circle at center, #3D352E 0%, #2C2520 65%, #1A1613 100%)"
      }}
    >
      {/* Structural layout wrapper */}
      <div className="max-w-7xl mx-auto flex flex-col h-full w-full justify-between relative overflow-hidden">
        
        {/* HEADER SECTION */}
        <div className="relative flex flex-col items-center justify-center border-b border-[#FAF8F5]/10 pb-4 mb-4 w-full text-center flex-shrink-0">
          <h2 className="text-xl md:text-2xl font-serif font-medium tracking-[0.2em] text-[#FAF8F5] uppercase">
            Our Collections
          </h2>
          <div className="h-[1px] w-12 bg-[#BFA38A]/40 mx-auto mt-2" />
          
          <div className="mt-4">
            <a
              href="/collections"
              className="flex items-center gap-2.5 border border-[#FAF8F5]/20 text-[#FAF8F5] hover:bg-[#FAF8F5] hover:text-[#2C2520] hover:border-[#FAF8F5] bg-transparent px-5 py-2 font-sans text-[10px] uppercase tracking-[0.25em] font-semibold transition-all duration-300 cursor-pointer group shadow-2xs active:scale-95 text-center decoration-none"
            >
              View All Products
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>

        {/* TRACK CONTAINER */}
        <div className="relative w-full px-2 md:px-12 flex-grow flex items-center justify-center overflow-hidden">
          
          {/* FLEX-SCROLL CARDS TRACK */}
          <div
            ref={scrollContainerRef}
            className={`w-full flex gap-5 pb-4 scrollbar-none snap-x snap-mandatory touch-pan-x items-center overflow-x-auto
              ${canScroll ? "justify-start" : "justify-center"}`}
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {bestsellers.map((bestseller) => (
              <div
                key={bestseller.id}
                className="flex-none w-[220px] sm:w-[240px] md:w-[245px] lg:w-[265px] bg-[#FAF8F5] overflow-hidden border border-[#EAE6E1]/10 shadow-lg transition-all duration-500 flex flex-col group/item snap-start h-full max-h-[360px] md:max-h-[390px] lg:max-h-[430px]"
              >
                {/* Product Image Frame */}
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#2C2520]/5 border-b border-[#EAE6E1]/5 flex-grow">
                  <img
                    src={bestseller.image}
                    alt={bestseller.title}
                    className="w-full h-full object-cover object-center brightness-[0.98] transition-all duration-700 ease-out group-hover/item:scale-103"
                    loading="lazy"
                  />

                  {/* Floating Action Buttons Overlay */}
                  <div className="absolute bottom-3 left-3 flex gap-2 opacity-0 md:group-hover/item:opacity-100 transition-all duration-500 transform translate-y-1.5 md:group-hover/item:translate-y-0 z-30">
                    <button
                      className="w-8.5 h-8.5 rounded-full bg-[#FAF8F5] border border-[#EAE6E1] flex items-center justify-center text-[#2C2520] hover:text-[#FAF8F5] hover:bg-[#BFA38A] hover:border-[#BFA38A] shadow-md transition-all duration-300 cursor-pointer active:scale-90"
                      aria-label="Add to Wishlist"
                    >
                      <Heart className="w-3.5 h-3.5 stroke-[1.5]" />
                    </button>
                    <button
                      className="w-8.5 h-8.5 rounded-full bg-[#FAF8F5] border border-[#EAE6E1] flex items-center justify-center text-[#2C2520] hover:text-[#FAF8F5] hover:bg-[#BFA38A] hover:border-[#BFA38A] shadow-md transition-all duration-300 cursor-pointer active:scale-90"
                      aria-label="Share"
                    >
                      <Share2 className="w-3.5 h-3.5 stroke-[1.5]" />
                    </button>
                  </div>

                  <div className="absolute inset-0 ring-1 ring-inset ring-black/5 pointer-events-none z-20" />
                </div>

                {/* Card Meta Content Block */}
                <div className="p-3.5 flex flex-col px-3 bg-[#FAF8F5] flex-shrink-0">
                  <span className="font-sans text-[8px] sm:text-[9px] uppercase tracking-[0.25em] font-normal text-[#8C8276] mb-1">
                    {bestseller.tag}
                  </span>

                  <h3 className="font-sans font-medium text-[#2C2520] text-[11px] sm:text-[12px] tracking-wider uppercase line-clamp-1 mb-1.5 transition-colors duration-300 group-hover/item:text-[#BFA38A]">
                    {bestseller.title}
                  </h3>

                  <div className="flex items-baseline gap-2 mt-auto">
                    <span className="text-[12px] sm:text-[13px] font-sans font-semibold text-[#2C2520] tracking-tight">
                      {bestseller.price}
                    </span>
                    <span className="text-[10px] font-sans text-[#8C8276]/60 line-through tracking-tight">
                      {bestseller.originalPrice}
                    </span>
                  </div>
                </div>

              </div>
            ))}
          </div>

          {/* SIDE CAROUSEL CHEVRON NAVIGATION ARROWS */}
          {canScroll && (
            <>
              {/* Left Scroll Button */}
              <button
                onClick={() => handleArrowScroll("left")}
                className="absolute left-1 md:left-2 top-[50%] -translate-y-1/2 w-10 h-10 rounded-full bg-[#FAF8F5] border border-[#EAE6E1] text-[#2C2520] flex items-center justify-center shadow-md hover:bg-[#BFA38A] hover:text-[#FAF8F5] hover:border-[#BFA38A] transition-all duration-300 z-40 active:scale-90 cursor-pointer hidden md:flex"
                aria-label="Scroll Left"
              >
                <ChevronLeft className="w-5 h-5 stroke-[1.5]" />
              </button>

              {/* Right Scroll Button */}
              <button
                onClick={() => handleArrowScroll("right")}
                className="absolute right-1 md:right-2 top-[50%] -translate-y-1/2 w-10 h-10 rounded-full bg-[#FAF8F5] border border-[#EAE6E1] text-[#2C2520] flex items-center justify-center shadow-md hover:bg-[#BFA38A] hover:text-[#FAF8F5] hover:border-[#BFA38A] transition-all duration-300 z-40 active:scale-90 cursor-pointer hidden md:flex"
                aria-label="Scroll Right"
              >
                <ChevronRight className="w-5 h-5 stroke-[1.5]" />
              </button>
            </>
          )}
        </div>

      </div>
    </section>
  );
}