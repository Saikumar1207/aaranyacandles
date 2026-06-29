import React from "react";

import NewArrivalsCard from "../components/NewArrivalsCard";

import {
  card1Data,
  card2Data,
  card3Data,
  card4Data,
  card5Data,
  card6Data,
} from "../data/storeData";

export default function NewArrivals(){
    return(
      <section className="max-w-7xl mx-auto w-full px-4 md:px-8">
        {/* ADDED: Section Label Header */}
        <div className="w-full text-center mb-10 md:mb-14">
          <h2 className="text-xl md:text-3xl font-serif font-bold tracking-[0.2em] text-cedar uppercase">
            New Arrivals
          </h2>
          <div className="h-[1px] w-12 bg-cedar/30 mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12 justify-items-center">
          {card6Data.map((item) => (
            <Card6
              key={item.id}
              title={item.title}
              price={item.price}
              imageUrl={item.imageUrl}
              hoverImageUrl={item.hoverImageUrl}
            />
          ))}
        </div>
      </section>
    );
}