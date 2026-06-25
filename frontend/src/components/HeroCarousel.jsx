import React, { useState, useEffect } from "react";
import { carouselData } from "../data/carouselData";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";

export default function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) =>
      prev === carouselData.length - 1 ? 0 : prev + 1,
    );
  };

  const prevSlide = () => {
    setCurrentSlide((prev) =>
      prev === 0 ? carouselData.length - 1 : prev - 1,
    );
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
// Open your HeroCarousel.jsx file and update the top parent <div> wrapper class to this:
<div className="relative w-full h-[calc(100vh-94px)] sm:h-[calc(100vh-110px)] bg-matcha overflow-hidden select-none group/carousel">
      {carouselData.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 w-full h-full transition-all duration-1000 ease-in-out transform
            ${index === currentSlide ? "opacity-100 scale-100 z-10" : "opacity-0 scale-[1.02] pointer-events-none z-0"}`}
        >
          <img
            src={slide.imageUrl}
            alt={slide.title}
            className="absolute inset-0 w-full h-full object-cover brightness-[0.80] contrast-[1.02]"
          />

          {/* BACKGROUND BLANKET DIM OVERLAY */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-6 sm:px-12 bg-cedar/20 z-20">
            
            {/* Primary Serif: Playfair Display Title Tag */}
            <h1 className="text-2xl sm:text-4xl md:text-6xl font-serif font-bold tracking-wide leading-tight max-w-xs sm:max-w-2xl md:max-w-4xl text-matcha drop-shadow-md">
              {slide.title}
            </h1>
            
            {/* Secondary Sans-Serif: Muted Distant Moss Paragraph Details */}
            <p className="font-sans text-[11px] sm:text-sm md:text-base font-medium tracking-wide max-w-xs sm:max-w-md md:max-w-2xl mt-4 sm:mt-5 text-matcha/90 leading-relaxed max-w-xl">
              {slide.subtitle}
            </p>

            {/* Premium Call-to-Action styled in Midnight Cedar, swapping to Raw Beeswax highlight on hover */}
            <button className="mt-6 sm:mt-10 group relative inline-flex items-center gap-3 bg-cedar text-matcha hover:bg-amber-900 border border-white/5 pl-5 sm:pl-7 pr-1.5 sm:pr-2 py-2 sm:py-2.5 rounded-full font-sans text-[10px] sm:text-xs font-semibold tracking-[0.25em] uppercase shadow-lg transition-all duration-300 active:scale-95 cursor-pointer">
              {slide.buttonText}
              <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-white/10 group-hover:bg-white/20 flex items-center justify-center text-white transition-colors">
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transform group-hover:translate-x-0.5 transition-transform" />
              </div>
            </button>
          </div>
        </div>
      ))}

      {/* LEFT NAVIGATION SLIDER CHEVRON BUTTON */}
      <button
        onClick={prevSlide}
        className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-cedar/40 hover:bg-cedar/70 text-matcha backdrop-blur-md flex items-center justify-center z-30 transition-all duration-300 transform md:-translate-x-2 opacity-100 md:opacity-0 md:group-hover/carousel:opacity-100 md:group-hover/carousel:translate-x-0 cursor-pointer border border-white/10 active:scale-90 shadow-sm"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 stroke-[1.75]" />
      </button>

      {/* RIGHT NAVIGATION SLIDER CHEVRON BUTTON */}
      <button
        onClick={nextSlide}
        className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-cedar/40 hover:bg-cedar/70 text-matcha backdrop-blur-md flex items-center justify-center z-30 transition-all duration-300 transform md:translate-x-2 opacity-100 md:opacity-0 md:group-hover/carousel:opacity-100 md:group-hover/carousel:translate-x-0 cursor-pointer border border-white/10 active:scale-90 shadow-sm"
        aria-label="Next Slide"
      >
        <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 stroke-[1.75]" />
      </button>

      {/* TRACKING INDICATOR NAVIGATION DOTS ROW */}
      <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3 z-30">
        {carouselData.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-1 sm:h-1.5 rounded-full transition-all duration-500 ease-out cursor-pointer
              ${index === currentSlide ? "w-6 sm:w-8 bg-white shadow-md" : "w-1.5 sm:w-2 bg-white/40 hover:bg-white/70"}`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
