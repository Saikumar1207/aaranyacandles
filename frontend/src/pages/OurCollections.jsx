import React from "react";

import CollectionsCard from "../components/CollectionsCard";

import { card1Data } from "../data/storeData";

export default function OurCollections() {
  return (
    /* FIXED: Wrapped in a full-width background container with dedicated top/bottom padding for a standalone page layout */
    <main className="w-full bg-matcha min-h-screen pt-12 pb-24 md:pt-16 px-4 md:px-8">
      <section id="collections" className="max-w-7xl mx-auto w-full">
        
        {/* FIXED: Balanced spacing under header for isolated page presentation */}
        <div className="w-full text-center mb-12 md:mb-16">
          <h1 className="text-2xl md:text-4xl font-serif font-bold tracking-[0.2em] text-cedar uppercase">
            Our Collections
          </h1>
          <div className="h-[1px] w-16 bg-cedar/30 mx-auto mt-4" />
        </div>

        {/* FIXED: Structured grid alignment with items-start to prevent layout shifts if text lengths vary */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12 justify-items-center items-start">
          {card1Data.map((item, index) => (
            <CollectionsCard
              key={item.id}
              id={item.id}
              index={index}
              title={item.title}
              subtitle={item.subtitle}
              imageUrl={item.imageUrl}
              hoverImageUrl={item.hoverImageUrl}
            />
          ))}
        </div>
      </section>
    </main>
  );
}