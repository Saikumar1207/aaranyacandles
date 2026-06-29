import React from "react";
import { Instagram, Youtube } from "lucide-react";

export default function SocialMedia({ url, imageUrl, platform }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="aspect-square w-full rounded-2xl overflow-hidden bg-stone-100 border border-stone-200/40 cursor-pointer shadow-sm relative group block"
    >
      <img
        src={imageUrl}
        alt={platform ? `${platform} feed moment` : "Social feed item"}
        className="w-full h-full object-cover transition-transform duration-700 ease-out md:group-hover:scale-105"
        loading="lazy"
      />

      <div className="absolute inset-0 bg-stone-950/40 opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100 flex items-center justify-center z-10">
        {platform === "instagram" ? (
          <Instagram className="w-6 h-6 text-white transform translate-y-2 opacity-0 transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100 drop-shadow-md stroke-[1.75]" />
        ) : (
          <Youtube className="w-6 h-6 text-white transform translate-y-2 opacity-0 transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100 drop-shadow-md stroke-[1.75]" />
        )}
      </div>
    </a>
  );
}
