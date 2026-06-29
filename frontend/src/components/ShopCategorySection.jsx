import React from "react";

export default function ShopCategorySection({ title, count, imageUrl }) {
  return (
    <div className="flex flex-col items-center text-center group cursor-pointer w-[130px] sm:w-[160px] select-none">
      
      {/* MINIMALIST SQUARE CONTAINER */}
      <div
        className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-xl overflow-hidden border border-[#EAE6E1] p-0.5 bg-[#FAF8F5] transition-all duration-500 ease-out
        [@media(pointer:fine)]:group-hover:scale-105 [@media(pointer:fine)]:group-hover:border-[#BFA38A]
        active:scale-95 sm:active:scale-100"
      >
        {/* Soft light inner wrapper background */}
        <div className="w-full h-full rounded-xl overflow-hidden bg-[#FAF8F5]">
          <img
            src={imageUrl}
            alt={title || "Category Avatar"}
            className="w-full h-full object-cover transition-transform duration-700 ease-out scale-100 
              [@media(pointer:fine)]:group-hover:scale-105"
            loading="lazy"
          />
        </div>
        {/* Crisp subtle inner edge boundary overlay */}
        <div className="absolute inset-0 rounded-xl ring-1 ring-inset ring-black/5 pointer-events-none" />
      </div>
      
      {/* TEXT LABELS LAYOUT */}
      <div className="mt-3 sm:mt-4 space-y-0.5 sm:space-y-1 px-1">
        {/* Elegant Softened Charcoal-Espresso Label Typography */}
        <h4
          className="text-xs sm:text-[13px] font-sans font-medium text-[#2C2520] tracking-wide leading-snug transition-colors duration-300 
          [@media(pointer:fine)]:group-hover:text-[#BFA38A]"
        >
          {title}
        </h4>
        {/* Soft Minimalist Taupe Data Counter Details */}
        <p className="font-sans text-[9px] sm:text-[10px] uppercase tracking-[0.25em] font-normal text-[#8C8276]">
          {count}
        </p>
      </div>

    </div>
  );
}