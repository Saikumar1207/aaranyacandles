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
  }, [bestsellers.length]);

  const handleArrowScroll = (direction) => {
    if (scrollContainerRef.current) {
      // Calculates exact scroll steps dynamically based on the actual width of a card block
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
        background: "radial-gradient(circle at center, #9E7E4F 0%, #785B31 65%, #332412 100%)"
      }}
    >
      {/* Container wraps around layout components with flex-grow parameters to center the track layout */}
      <div className="max-w-7xl mx-auto flex flex-col h-full w-full justify-between relative overflow-hidden">
        
        {/* HEADER */}
        <div className="relative flex flex-col items-center justify-center border-b border-matcha/20 pb-3 mb-4 w-full text-center flex-shrink-0">
          <h2 className="text-xl md:text-2xl font-serif font-bold tracking-[0.2em] text-matcha uppercase">
            Our Collections
          </h2>
          <div className="h-[1px] w-12 bg-matcha/30 mx-auto mt-2" />
          
          <div className="mt-3">
            <a
              href="/collections"
              className="flex items-center gap-2.5 border border-matcha/40 text-matcha hover:bg-matcha hover:text-cedar hover:border-matcha bg-transparent px-5 py-2 font-sans text-[10px] uppercase tracking-[0.25em] font-semibold transition-all duration-300 cursor-pointer group shadow-2xs active:scale-95 text-center decoration-none"
            >
              View All Products
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>

        {/* CONTAINER FOR SCROLL + BUTTONS */}
        <div className="relative w-full px-2 md:px-12 flex-grow flex items-center justify-center overflow-hidden">
          
          {/* FLEX-SCROLL CARDS TRACK */}
          <div
            ref={scrollContainerRef}
            className={`w-full flex gap-5 pb-4 scrollbar-none snap-x snap-mandatory touch-pan-x items-center overflow-x-auto
              ${canScroll ? "justify-start" : "justify-center"}`}
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {bestsellers.map((bestseller) => (
              /* 
                FIXED RESPONSIVE SCALING SKELETON:
                - Removed dynamic percentage calculations that cause vertical stretching.
                - w-[220px] md:w-[245px] lg:w-[265px] sets a strict structural width range.
                - max-h-[380px] lg:max-h-[440px] clamps vertical expansion on tablets perfectly.
              */
              <div
                key={bestseller.id}
                className="flex-none w-[220px] sm:w-[240px] md:w-[245px] lg:w-[265px] bg-matcha overflow-hidden border border-cedar/5 shadow-[0_4px_25px_rgba(26,37,44,0.02)] transition-all duration-500 flex flex-col group/item snap-start h-full max-h-[360px] md:max-h-[390px] lg:max-h-[430px]"
              >
                {/* Product Image Frame */}
                {/* FIXED: Added flex-grow alongside aspect-[3/4] to lock down standard proportions */}
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-cedar/5 border-b border-cedar/5 flex-grow">
                  <img
                    src={bestseller.image}
                    alt={bestseller.title}
                    className="w-full h-full object-cover object-center brightness-[0.98] transition-all duration-700 ease-out group-hover/item:scale-103"
                    loading="lazy"
                  />

                  {/* Floating Icons Overlay actions */}
                  <div className="absolute bottom-3 left-3 flex gap-2 opacity-0 md:group-hover/item:opacity-100 transition-all duration-500 transform translate-y-1.5 md:group-hover/item:translate-y-0 z-30">
                    <button
                      className="w-8.5 h-8.5 rounded-full bg-matcha border border-moss/20 flex items-center justify-center text-cedar hover:text-matcha hover:bg-cedar hover:border-cedar shadow-md transition-all duration-300 cursor-pointer active:scale-90"
                      aria-label="Add to Wishlist"
                    >
                      <Heart className="w-3.5 h-3.5 stroke-[1.5]" />
                    </button>
                    <button
                      className="w-8.5 h-8.5 rounded-full bg-matcha border border-moss/20 flex items-center justify-center text-cedar hover:text-matcha hover:bg-cedar hover:border-cedar shadow-md transition-all duration-300 cursor-pointer active:scale-90"
                      aria-label="Share"
                    >
                      <Share2 className="w-3.5 h-3.5 stroke-[1.5]" />
                    </button>
                  </div>

                  <div className="absolute inset-0 ring-1 ring-inset ring-black/5 pointer-events-none z-20" />
                </div>

                {/* Card Meta Content Block */}
                <div className="p-3.5 flex flex-col px-3 bg-matcha flex-shrink-0">
                  <span className="font-sans text-[8px] sm:text-[9px] uppercase tracking-[0.25em] font-bold text-moss mb-1">
                    {bestseller.tag}
                  </span>

                  <h3 className="font-sans font-semibold text-cedar text-[11px] sm:text-[12px] tracking-wider uppercase line-clamp-1 mb-1.5 transition-colors duration-300 group-hover/item:text-moss">
                    {bestseller.title}
                  </h3>

                  <div className="flex items-baseline gap-2 mt-auto">
                    <span className="text-[12px] sm:text-13px font-sans font-bold text-cedar tracking-tight">
                      {bestseller.price}
                    </span>
                    <span className="text-[10px] font-sans text-cedar/40 line-through tracking-tight">
                      {bestseller.originalPrice}
                    </span>
                  </div>
                </div>

              </div>
            ))}
          </div>

          {/* DYNAMIC SIDE NAVIGATION ARROW BUTTONS */}
          {canScroll && (
            <>
              {/* Left Scroll Button */}
              <button
                onClick={() => handleArrowScroll("left")}
                className="absolute left-1 md:left-2 top-[50%] -translate-y-1/2 w-10 h-10 rounded-full bg-matcha border border-moss/20 text-cedar flex items-center justify-center shadow-md hover:bg-cedar hover:text-matcha transition-all duration-300 z-40 active:scale-90 cursor-pointer hidden md:flex"
                aria-label="Scroll Left"
              >
                <ChevronLeft className="w-5 h-5 stroke-[1.5]" />
              </button>

              {/* Right Scroll Button */}
              <button
                onClick={() => handleArrowScroll("right")}
                className="absolute right-1 md:right-2 top-[50%] -translate-y-1/2 w-10 h-10 rounded-full bg-matcha border border-moss/20 text-cedar flex items-center justify-center shadow-md hover:bg-cedar hover:text-matcha transition-all duration-300 z-40 active:scale-90 cursor-pointer hidden md:flex"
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
