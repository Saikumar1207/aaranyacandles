import React from "react";

export default function ShopCategorySection({ title, count, imageUrl }) {
  return (
    /* 
      FIXED: Increased total block widths (w-[130px] / sm:w-[160px]) 
      to perfectly accommodate the larger square visual layout.
    */
    <div className="flex flex-col items-center text-center group cursor-pointer w-[130px] sm:w-[160px] select-none">
      
      {/* 
        FIXED: Size increased from w-16/h-16 to w-24/h-24 (96px).
        Size increased from sm:w-20/h-20 to sm:w-32/h-32 (128px).
        Changed from 'rounded-full' to 'rounded-xl' for an elegant square look.
      */}
      <div
        className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-xl overflow-hidden border border-moss/20 p-0.5 bg-matcha transition-all duration-500 ease-out shadow-xs
        [@media(pointer:fine)]:group-hover:scale-105 [@media(pointer:fine)]:group-hover:border-terracotta [@media(pointer:fine)]:group-hover:shadow-sm
        active:scale-95 sm:active:scale-100"
      >
        {/* FIXED: Changed to matching 'rounded-xl' border constraints */}
        <div className="w-full h-full rounded-xl overflow-hidden bg-matcha/50">
          <img
            src={imageUrl}
            alt={title || "Category Avatar"}
            className="w-full h-full object-cover transition-transform duration-700 ease-out scale-100 
              [@media(pointer:fine)]:group-hover:scale-110"
            loading="lazy"
          />
        </div>
        {/* FIXED: Changed overlay ring container to match 'rounded-xl' square boundaries */}
        <div className="absolute inset-0 rounded-xl ring-1 ring-inset ring-black/5 pointer-events-none" />
      </div>
      
      {/* Text Labels Layout */}
      <div className="mt-3 sm:mt-4 space-y-0.5 sm:space-y-1 px-1">
        {/* Slightly scaled font-size options to complement the upscale image size block */}
        <h4
          className="text-xs sm:text-[13px] font-sans font-semibold text-cedar tracking-wide leading-snug transition-colors duration-300 
          [@media(pointer:fine)]:group-hover:text-terracotta"
        >
          {title}
        </h4>
        <p className="font-sans text-[9px] sm:text-[10px] uppercase tracking-[0.25em] font-medium text-moss">
          {count}
        </p>
      </div>

    </div>
  );
}
