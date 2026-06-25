import React from "react";

import OurCollectionsSection from "../components/OurCollectionsSection";

import { card1Data } from "../data/storeData";

export default function OurCollections() {
  return (
    <section id="collections" className="max-w-7xl mx-auto w-full px-4 md:px-8">
      {/* ADDED: Luxury Section Label Header */}
      <div className="w-full text-center mb-10 md:mb-14">
        <h2 className="text-xl md:text-3xl font-serif font-bold tracking-[0.2em] text-cedar uppercase">
          Our Collections
        </h2>
        <div className="h-[1px] w-12 bg-cedar/30 mx-auto mt-4" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12 justify-items-center">
        {card1Data.map((item, index) => (
          <OurCollectionsSection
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
  );
}
