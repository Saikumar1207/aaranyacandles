import React, { useRef } from 'react';
// Import clean, semantic components to replace raw mathematical SVGs
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const CustomerReviews = () => {
  const scrollContainerRef = useRef(null);

  const reviews = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80",
      rating: 5,
      text: `"Shopping at Aaranya was a delightful experience. The website is beautiful, the delivery was fast, and the saree itself is a work of art. Highly recommended!"`,
      name: "Priya Patel",
      location: "Hyderabad, India"
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80",
      rating: 5,
      text: `"Absolutely loved the Kanchipattu collection. The zari work is incredibly detailed and authentic. Outstanding customer support throughout my purchase process."`,
      name: "Ananya Rao",
      location: "Bangalore, India"
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=600&q=80",
      rating: 5,
      text: `"Beautiful fabric and pristine packaging. Finding authentic traditional weaves online can be hard, but this brand has earned my absolute trust."`,
      name: "Deepika S.",
      location: "Chennai, India"
    }
  ];

  const handleScroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = 450;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    /* Canvas Base: Wrapped inside your custom faint sage Matcha Foam palette */
    <section className="bg-matcha text-cedar py-20 px-6 sm:px-12 lg:px-24 font-sans select-none">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
          <div>
            {/* Primary Serif: Playfair Display title layout formatting */}
            <h2 className="text-3xl lg:text-4xl font-serif font-bold tracking-wide text-cedar mb-3">
              Our happy customers
            </h2>
            {/* Secondary Sans-Serif: Inter description body formatting */}
            <p className="font-sans text-[11px] uppercase tracking-[0.25em] font-medium text-moss max-w-md leading-relaxed">
              Hear from our cherished customers who have embraced the Aaranya experience.
            </p>
          </div>

          {/* Navigation Arrows */}
          <div className="flex gap-3 mt-6 md:mt-0">
            <button 
              onClick={() => handleScroll('left')}
              className="w-11 h-11 rounded-full border border-moss/30 flex items-center justify-center bg-matcha text-cedar hover:bg-cedar hover:text-matcha transition-colors duration-300 cursor-pointer shadow-xs active:scale-95"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-5 h-5 stroke-[1.5]" />
            </button>
            <button 
              onClick={() => handleScroll('right')}
              className="w-11 h-11 rounded-full border border-moss/30 flex items-center justify-center bg-matcha text-cedar hover:bg-cedar hover:text-matcha transition-colors duration-300 cursor-pointer shadow-xs active:scale-95"
              aria-label="Next slide"
            >
              <ChevronRight className="w-5 h-5 stroke-[1.5]" />
            </button>
          </div>
        </div>

        {/* Reviews Carousel Wrapper */}
        <div 
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto pb-6 scrollbar-none snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {reviews.map((review) => (
            <div 
              key={review.id}
              /* Card backgrounds updated into Midnight Cedar (#1a252c) to maximize premium contrast */
              className="flex-none w-[88vw] sm:w-[540px] h-[260px] flex rounded-2xl overflow-hidden bg-cedar text-matcha snap-start shadow-[0_10px_35px_rgba(26,37,44,0.04)] border border-moss/10"
            >
              {/* Left Side: Photo Frame */}
              <div className="w-2/5 h-full relative">
                <img 
                  src={review.image} 
                  alt={review.name} 
                  className="w-full h-full object-cover object-center brightness-[0.95]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-cedar/5 pointer-events-none" />
              </div>

              {/* Right Side: Content Block */}
              <div className="w-3/5 p-6 lg:p-8 flex flex-col justify-between">
                <div>
                  {/* Star Rating Layout - Highlighted in Earthy Terracotta (#c28a6f) */}
                  <div className="flex gap-1 mb-4 text-terracotta">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-terracotta stroke-none" />
                    ))}
                  </div>

                  {/* Review Text Body */}
                  <p className="text-xs lg:text-[13px] text-matcha/80 font-sans font-light leading-relaxed line-clamp-5 italic tracking-wide">
                    {review.text}
                  </p>
                </div>

                {/* Customer Signature metadata cards */}
                <div className="mt-4">
                  <h4 className="font-serif font-bold text-sm tracking-wide text-white">
                    {review.name}
                  </h4>
                  <p className="font-sans text-[9px] uppercase tracking-[0.25em] font-medium text-moss mt-1">
                    {review.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default CustomerReviews;
