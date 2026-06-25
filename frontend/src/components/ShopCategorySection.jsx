import React from "react";

export default function ShopCategorySection({ title, count, imageUrl }) {
  return (
    <div className="flex flex-col items-center text-center group cursor-pointer w-[100px] sm:w-[120px] select-none">
      <div
        className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border border-moss/20 p-0.5 bg-matcha transition-all duration-500 ease-out shadow-xs
        [@media(pointer:fine)]:group-hover:scale-105 [@media(pointer:fine)]:group-hover:border-terracotta [@media(pointer:fine)]:group-hover:shadow-sm
        active:scale-95 sm:active:scale-100"
      >
        <div className="w-full h-full rounded-full overflow-hidden bg-matcha/50">
          <img
            src={imageUrl}
            alt={title || "Category Avatar"}
            className="w-full h-full object-cover transition-transform duration-700 ease-out scale-100 
              [@media(pointer:fine)]:group-hover:scale-110"
            loading="lazy"
          />
        </div>
        <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-black/5 pointer-events-none" />
      </div>

      {/* 
        2. Text Details Stack Block 
        - Title formatted using Inter specifications with Midnight Cedar text
        - Count metrics use your exact metadata layout styles: tracking-[0.25em], font-medium text-moss
      */}
      <div className="mt-2.5 sm:mt-3.5 space-y-0.5 sm:space-y-1 px-0.5">
        <h4
          className="text-[10px] sm:text-[11px] font-sans font-semibold text-cedar tracking-wide leading-snug transition-colors duration-300 
          [@media(pointer:fine)]:group-hover:text-terracotta"
        >
          {title}
        </h4>
        <p className="font-sans text-[8px] sm:text-[9px] uppercase tracking-[0.25em] font-medium text-moss scale-[0.95] origin-center">
          {count}
        </p>
      </div>

    </div>
  );
}
