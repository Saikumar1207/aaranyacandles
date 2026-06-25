import React, { useRef, useState, useEffect } from 'react';
// Import optimized Lucide icons for navigation
import { Heart, Share2, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

const BestSellers = () => {
  const scrollContainerRef = useRef(null);
  
  // State to track if the container has more than 4 items to display scroll buttons
  const [canScroll, setCanScroll] = useState(false);

  const products = [
    {
      id: 1,
      tag: "PURE SILK",
      title: "Royal Banarasi Silk Saree",
      price: "₹24,999",
      originalPrice: "₹29,999",
      image: "https://unsplash.com",
    },
    {
      id: 2,
      tag: "PURE SILK",
      title: "Royal Banarasi Silk Saree",
      price: "₹24,999",
      originalPrice: "₹29,999",
      image: "https://unsplash.com",
    },
    {
      id: 3,
      tag: "PURE SILK",
      title: "Royal Banarasi Silk Saree",
      price: "₹24,999",
      originalPrice: "₹29,999",
      image: "https://unsplash.com",
    },
    {
      id: 4,
      tag: "PURE SILK",
      title: "Royal Banarasi Silk Saree",
      price: "₹24,999",
      originalPrice: "₹29,999",
      image: "https://unsplash.com",
    },
    {
      id: 4,
      tag: "PURE SILK",
      title: "Royal Banarasi Silk Saree",
      price: "₹24,999",
      originalPrice: "₹29,999",
      image: "https://unsplash.com",
    },
    {
      id: 4,
      tag: "PURE SILK",
      title: "Royal Banarasi Silk Saree",
      price: "₹24,999",
      originalPrice: "₹29,999",
      image: "https://unsplash.com",
    },
    {
      id: 4,
      tag: "PURE SILK",
      title: "Royal Banarasi Silk Saree",
      price: "₹24,999",
      originalPrice: "₹29,999",
      image: "https://unsplash.com",
    }
  ];

  // Dynamic layout check: only activate scroll controls if items exceed screen capacity
  useEffect(() => {
    if (products.length > 4) {
      setCanScroll(true);
    } else {
      setCanScroll(false);
    }
  }, [products.length]);

  const handleArrowScroll = (direction) => {
    if (scrollContainerRef.current) {
      const cardWidth = 285; // Matches column width + gap spacing
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -cardWidth : cardWidth,
        behavior: 'smooth'
      });
    }
  };

  return (
    /* 
      - Enforced protective edge paddings ('px-12 md:px-20') to push the outer boundary walls away.
      - This creates an isolation pocket for side buttons to rest safely outside the cards.
    */
    <section className="bg-terracotta w-full py-12 sm:py-16 px-12 md:px-20 select-none overflow-hidden relative">
      <div className="max-w-7xl mx-auto flex flex-col h-full relative">
        
        {/* ================= HEADER NAVIGATION BLOCK LAYER ================= */}
        <div className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-matcha/20 pb-4 mb-8">
          
          <div className="sm:absolute sm:left-1/2 sm:-translate-x-1/2 text-center w-full sm:w-auto">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold tracking-wide text-matcha">
              Best Sellers
            </h2>
          </div>
          
          <div className="mt-4 sm:mt-0 ml-auto w-full sm:w-auto flex justify-center">
            <button className="flex items-center gap-2.5 border border-matcha/40 text-matcha hover:bg-matcha hover:text-cedar hover:border-matcha bg-transparent px-5 py-2 font-sans text-[10px] uppercase tracking-[0.25em] font-semibold transition-all duration-300 rounded-full cursor-pointer group shadow-2xs active:scale-95">
              View All Products
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>

        {/* ================= DYNAMIC FLEX-SCROLL CHASSIS TRACK ================= */}
        <div 
          ref={scrollContainerRef}
          className={`w-full flex gap-5 pb-4 scrollbar-none snap-x snap-mandatory touch-pan-x
            ${canScroll ? "overflow-x-auto justify-start" : "justify-center"}`}
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {products.map((product) => (
            <div 
              key={product.id} 
              className="flex-none w-[230px] sm:w-[265px] bg-matcha rounded-2xl overflow-hidden border border-cedar/5 shadow-[0_4px_25px_rgba(26,37,44,0.02)] transition-all duration-500 flex flex-col group/item snap-start"
            >
              {/* Product Image Frame */}
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-cedar/5 border-b border-cedar/5">
                <img 
                  src={product.image} 
                  alt={product.title} 
                  className="w-full h-full object-cover object-center brightness-[0.98] transition-all duration-700 ease-out group-hover/item:scale-103"
                  loading="lazy"
                />

                {/* Floating Icons Overlay actions */}
                <div className="absolute bottom-3 left-3 flex gap-2 opacity-0 md:group-hover/item:opacity-100 transition-all duration-500 transform translate-y-1.5 md:group-hover/item:translate-y-0 z-30">
                  <button className="w-8.5 h-8.5 rounded-full bg-matcha border border-moss/20 flex items-center justify-center text-cedar hover:text-matcha hover:bg-cedar hover:border-cedar shadow-md transition-all duration-300 cursor-pointer active:scale-90" aria-label="Add to Wishlist">
                    <Heart className="w-3.5 h-3.5 stroke-[1.5]" />
                  </button>
                  <button className="w-8.5 h-8.5 rounded-full bg-matcha border border-moss/20 flex items-center justify-center text-cedar hover:text-matcha hover:bg-cedar hover:border-cedar shadow-md transition-all duration-300 cursor-pointer active:scale-90" aria-label="Share">
                    <Share2 className="w-3.5 h-3.5 stroke-[1.5]" />
                  </button>
                </div>
                
                <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-black/5 pointer-events-none z-20" />
              </div>

              {/* Card Meta Content Block */}
              <div className="p-3.5 flex flex-col flex-grow px-2 bg-matcha">
                <span className="font-sans text-[8px] sm:text-[9px] uppercase tracking-[0.25em] font-bold text-moss mb-1.5">
                  {product.tag}
                </span>
                
                <h3 className="font-sans font-semibold text-cedar text-[12px] sm:text-[13px] tracking-wider uppercase line-clamp-1 mb-2 transition-colors duration-300 group-hover/item:text-moss">
                  {product.title}
                </h3>

                <div className="flex items-baseline gap-2 mt-auto">
                  <span className="text-[13px] sm:text-sm font-sans font-bold text-cedar tracking-tight">
                    {product.price}
                  </span>
                  <span className="text-[11px] font-sans text-cedar/40 line-through tracking-tight">
                    {product.originalPrice}
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* ================= SIDE NAVIGATION FLUID ARROW BUTTONS ================= */}
        {/* 
          - Shifted outwards from the card bounds using negative margin placements ('left-[-36px]', 'right-[-36px]').
          - These render conditionally only if there are 5 or more products in the active list loop.
        */}
        {canScroll && (
          <>
            {/* Left Scroll Trigger Button */}
            <button
              onClick={() => handleArrowScroll('left')}
              className="absolute left-[-36px] top-[55%] -translate-y-1/2 w-10 h-10 rounded-full bg-matcha border border-moss/20 text-cedar flex items-center justify-center shadow-md hover:bg-cedar hover:text-matcha transition-all duration-300 z-40 active:scale-90 cursor-pointer hidden md:flex"
              aria-label="Scroll Left"
            >
              <ChevronLeft className="w-5 h-5 stroke-[1.5]" />
            </button>

            {/* Right Scroll Trigger Button */}
            <button
              onClick={() => handleArrowScroll('right')}
              className="absolute right-[-36px] top-[55%] -translate-y-1/2 w-10 h-10 rounded-full bg-matcha border border-moss/20 text-cedar flex items-center justify-center shadow-md hover:bg-cedar hover:text-matcha transition-all duration-300 z-40 active:scale-90 cursor-pointer hidden md:flex"
              aria-label="Scroll Right"
            >
              <ChevronRight className="w-5 h-5 stroke-[1.5]" />
            </button>
          </>
        )}

      </div>
    </section>
  );
};

export default BestSellers;
