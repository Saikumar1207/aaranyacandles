import React, { useState } from "react";
// Import Lucide React components to provide clean interactive elements
import { Heart, ShoppingBag } from "lucide-react";

export default function Card6({ title, price, imageUrl, hoverImageUrl }) {
  const [isHovered, setIsHovered] = useState(false);
 
  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={() => setIsHovered(!isHovered)}
      className="flex flex-col w-full max-w-[320px] group cursor-pointer bg-matcha mx-auto select-none transition-all duration-300"
    >
      {/* 1. IMAGE CONTAINER CANVAS */}
      <div className="relative w-full aspect-[3/4] overflow-hidden bg-matcha/50 rounded-2xl border border-moss/10 shadow-[0_4px_20px_rgba(26,37,44,0.015)]">
        
        {/* Primary Product Photo view */}
        <img
          src={imageUrl}
          alt={title || "Product Shot"}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-in-out z-10
            ${isHovered && hoverImageUrl ? "opacity-0" : "opacity-100"}`}
          loading="lazy"
        />

        {/* Secondary Alternative Fabric Detail view */}
        {hoverImageUrl && (
          <img
            src={hoverImageUrl}
            alt={`${title} alternative view`}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-in-out z-20
              ${isHovered ? "opacity-100" : "opacity-0"}`}
            loading="lazy"
          />
        )}

        {/* Soft Inner Shadow Protection Ring Overlay */}
        <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-black/5 pointer-events-none z-30" />
      </div>

      {/* 2. TYPOGRAPHY & CATALOG DETAILS SECTION */}
      {/* 
        - Cleaned of all mismatched bright orange outline borders.
        - Divider baseline set to a thin desaturated Distant Moss line (`border-moss/20`).
      */}
      <div className="mt-3.5 w-full border-b border-moss/20 pb-1.5 flex flex-col gap-0.5 px-0.5">
        <div className="flex justify-between items-baseline gap-3">
          
          {/* Title formatted strictly using Inter specifications: tracking-wider uppercase text-cedar */}
          <h3 className="text-xs sm:text-[13px] font-sans font-medium text-cedar tracking-wider uppercase line-clamp-1 group-hover:text-terracotta transition-colors duration-300">
            {title}
          </h3>
          
          {/* Price Tag values locked to Deep Contrast Cedar text */}
          <span className="text-xs sm:text-[13px] font-sans font-semibold text-cedar tracking-tight shrink-0">
            {price}
          </span>

        </div>
      </div>

    </div>
  );
}
