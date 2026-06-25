import React, { useState } from "react";

export default function Card3({ label, imageUrl }) {
  const [isTapped, setIsTapped] = useState(false);
  const frameStyle = "rounded-[24px]";

  const handleTap = () => {
    setIsTapped(!isTapped);
  };

  return (
    <div
      onClick={handleTap}
      onMouseLeave={() => setIsTapped(false)}
      className="w-full max-w-[190px] sm:max-w-[230px] flex flex-col items-center bg-transparent group pt-0 sm:pt-16 select-none"
    >
      {/* 
        Responsive Straight Frame Box 
        - Background matches your subtle Matcha Foam canvas base
        - Border transitions smoothly into Cedar on interaction focus
      */}
      <div
        className={`relative w-full h-[280px] sm:h-[340px] overflow-hidden bg-matcha border border-moss/10 shadow-[0_8px_25px_rgba(26,37,44,0.015)] cursor-pointer transition-all duration-700 [cubic-bezier(0.25,1,0.5,1)]
          ${isTapped ? "-translate-y-2 shadow-[0_25px_50px_rgba(26,37,44,0.08)] border-cedar/10" : ""}
          [@media(pointer:fine)]:group-hover:-translate-y-2 [@media(pointer:fine)]:group-hover:shadow-[0_25px_50px_rgba(26,37,44,0.08)] [@media(pointer:fine)]:group-hover:border-cedar/10 ${frameStyle}`}
      >
        {/* Background Image Layer */}
        <img
          src={imageUrl}
          alt={label}
          className={`absolute inset-0 w-full h-full object-cover transition-all duration-[950ms] [cubic-bezier(0.25,1,0.5,1)] transform brightness-[0.98]
            ${isTapped ? "scale-105 -translate-y-4" : "scale-100"}
            [@media(pointer:fine)]:group-hover:scale-105 [@media(pointer:fine)]:group-hover:-translate-y-4`}
          loading="lazy"
        />

        {/* Dynamic Dark Gradient Backdrop Overlay matching Midnight Cedar */}
        <div
          className={`absolute inset-0 bg-gradient-to-t from-cedar/80 via-cedar/20 to-transparent transition-opacity duration-500 ease-out pointer-events-none z-10
            ${isTapped ? "opacity-100" : "opacity-0"}
            [@media(pointer:fine)]:group-hover:opacity-100`}
        />

        {/* "Discover Style" Animated Action Text Label styled in Matcha Foam */}
        <div
          className={`absolute inset-x-0 bottom-0 p-4 text-center transition-all duration-500 ease-out z-20
            ${isTapped ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"}
            [@media(pointer:fine)]:group-hover:opacity-100 [@media(pointer:fine)]:group-hover:translate-y-0`}
        >
          <span className="text-[10px] font-sans font-semibold tracking-[0.25em] text-matcha uppercase">
            Discover Style
          </span>
        </div>

        {/* Inset Shadow Protection Boundary Ring */}
        <div
          className={`absolute inset-0 ring-1 ring-inset ring-black/5 pointer-events-none z-30 ${frameStyle}`}
        />
      </div>

      {/* 
        Luxury Capsule Text Button Label
        - Default state: Midnight Cedar (`bg-cedar`) with Matcha Foam (`text-matcha`)
        - Interactive active/hover state: Transitions cleanly into desaturated Distant Moss (`bg-moss`)
      */}
      <div
        className={`mt-4 sm:mt-5 w-full max-w-[110px] sm:max-w-[130px] text-matcha text-[10px] sm:text-[11px] font-sans font-medium tracking-[0.25em] uppercase text-center py-2 sm:py-2.5 rounded-full shadow-md border border-cedar/10 transition-all duration-500
          ${isTapped ? "bg-moss scale-105" : "bg-cedar"}
          [@media(pointer:fine)]:group-hover:bg-moss [@media(pointer:fine)]:group-hover:scale-105`}
      >
        {label}
      </div>
    </div>
  );
}
