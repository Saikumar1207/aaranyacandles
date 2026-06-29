import React from 'react';
import { Star } from 'lucide-react';

export default function CustomerReviews () {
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

  const infiniteLoopReviews = [...reviews, ...reviews];

  return (
    <section className="bg-[#FAF8F5] text-[#2C2520] py-14 md:py-16 px-4 sm:px-6 overflow-hidden font-sans select-none w-full">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-serif font-medium tracking-wide text-[#2C2520]">
            OUR HAPPY CUSTOMERS
          </h2>
          <div className="w-10 h-[1px] bg-[#2C2520]/10 mx-auto mt-3 mb-3" />
          <p className="font-sans text-[10px] uppercase tracking-[0.25em] font-medium text-[#BFA38A]">
            Hear from our cherished customers who have embraced the Aaranya experience.
          </p>
        </div>

        {/* Carousel Window Track */}
        <div className="relative w-full overflow-hidden flex">
          
          <div className="flex gap-6 animate-[marquee_30s_linear_infinite] hover:[animation-play-state:paused] whitespace-nowrap w-max">
            {infiniteLoopReviews.map((review, idx) => (
              <div 
                key={`${review.id}-${idx}`}
                className="flex-none w-[85vw] sm:w-[480px] h-[240px] flex rounded-2xl overflow-hidden bg-[#2C2520] text-[#EAE6E1] shadow-[0_4px_25px_rgba(44,37,32,0.02)] border border-[#EAE6E1]/5 whitespace-normal"
              >
                {/* Left Side: Photo Frame Container */}
                <div className="w-2/5 h-full relative flex-shrink-0">
                  <img 
                    src={review.image} 
                    alt={review.name} 
                    className="w-full h-full object-cover object-center brightness-[0.92]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-[#2C2520]/10 pointer-events-none" />
                </div>

                {/* Right Side: Content Block */}
                <div className="w-3/5 p-5 lg:p-6 flex flex-col justify-between overflow-hidden">
                  <div>
                    {/* Balanced Gold Accent Star Layout */}
                    <div className="flex gap-1 mb-3 text-[#BFA38A]">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-[#BFA38A] stroke-none" />
                      ))}
                    </div>

                    {/* Review Narrative Body */}
                    <p className="text-xs lg:text-[13px] text-[#EAE6E1]/80 font-sans font-light leading-relaxed line-clamp-4 italic tracking-wide">
                      {review.text}
                    </p>
                  </div>

                  {/* Customer Identity Block */}
                  <div className="mt-2">
                    <h4 className="font-serif font-medium text-sm tracking-wide text-[#FAF8F5]">
                      {review.name}
                    </h4>
                    <p className="font-sans text-[9px] uppercase tracking-[0.25em] font-medium text-[#BFA38A] mt-0.5">
                      {review.location}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(calc(-50% - 12px)); }
        }
      `}</style>
    </section>
  );
}