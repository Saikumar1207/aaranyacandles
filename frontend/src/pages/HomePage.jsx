import React from "react";

import HeroCarousel from "../components/HeroCarousel";
import OurCollectionsSection from "../components/OurCollectionsSection";
import ShopCategorySection from "../components/ShopCategorySection";
import StyleGallerySection from "./StyleGallerySection";

import {
  card1Data,
  card2Data,
  card3Data,
  card4Data,
  card5Data,
  card6Data,
} from "../data/storeData";

import Card6 from "../components/Card6";
import Card4 from "../components/Card4";
import Card3 from "../components/Card3";
import Card2 from "../components/Card2";
import OurStoryShowcase from "../components/AboutUs";
import CustomerReviews from "../components/ReviewSection";
import BestSellers from "../components/BestSellers";

export default function HomePage() {
  return (
    /* CHANGED: Applied uniform container tracking classes and base vertical padding gaps (pb-24) */
    <div className="w-full bg-matcha pb-20 md:pb-28 flex flex-col gap-20 md:gap-32">
      {/* 1. HERO CAROUSEL BLOCK */}
      <section className="w-full relative overflow-x-hidden">
        <HeroCarousel />
      </section>

      {/* 2. OUR COLLECTIONS GALLERY GRID */}
      <section
        id="collections"
        className="max-w-7xl mx-auto w-full px-4 md:px-8"
      >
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

          <BestSellers />

      {/* 3. NEW ARRIVALS GRID */}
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

      {/* 4. KANCHIPATTU HERITAGE COLLECTION ARRANGEMENT */}
      <section
        id="heritage"
        className="max-w-7xl mx-auto w-full px-4 md:px-8 flex flex-col gap-12"
      >
        {/* ADDED: Section Label Header */}
        <div className="w-full text-center mb-2">
          <h2 className="text-xl md:text-3xl font-serif font-bold tracking-[0.2em] text-cedar uppercase">
            Heritage Collections
          </h2>
          <div className="h-[1px] w-12 bg-cedar/30 mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 sm:gap-x-6 gap-y-12 justify-items-center">
          {card2Data.map((item) => (
            <Card2 key={item.id} label={item.label} imageUrl={item.imageUrl} />
          ))}
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 sm:gap-x-6 gap-y-12 justify-items-center">
          {card3Data.map((item) => (
            <Card3 key={item.id} label={item.label} imageUrl={item.imageUrl} />
          ))}
        </div>
      </section>

      {/* 5. SHOP BY CATEGORY SECTION */}
      <section
        id="categories"
        className="max-w-7xl mx-auto w-full px-4 md:px-8"
      >
        {/* ADDED: Section Label Header */}
        <div className="w-full text-center mb-10 md:mb-14">
          <h2 className="text-xl md:text-3xl font-serif font-bold tracking-[0.2em] text-cedar uppercase">
            Shop By Category
          </h2>
          <div className="h-[1px] w-12 bg-cedar/30 mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-x-4 gap-y-8 justify-items-center">
          {card5Data.map((category) => (
            <ShopCategorySection
              key={category.id}
              title={category.title}
              count={category.count}
              imageUrl={category.imageUrl}
            />
          ))}
        </div>
      </section>

      {/* 6. LOOKBOOK / GALLERY BANNER WRAPPER */}
      <section id="lookbook" className="w-full">
        <StyleGallerySection />
      </section>
      <OurStoryShowcase />

      {/* 7. SOCIAL PLATFORM TRACK DISPLAY OVERLAY */}
      <section className="max-w-7xl mx-auto w-full px-4 md:px-8">
        {/* ADDED: Section Label Header */}
        <div className="w-full text-center mb-10 md:mb-14">
          <h2 className="text-xl md:text-3xl font-serif font-bold tracking-[0.2em] text-cedar uppercase">
            Follow Our Journey
          </h2>
          <div className="h-[1px] w-12 bg-cedar/30 mx-auto mt-4" />
        </div>

        <div className="w-full grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 sm:gap-4">
          {card4Data.map((item) => (
            <Card4
              key={item.id}
              url={item.url}
              imageUrl={item.imageUrl}
              platform={item.platform}
            />
          ))}
        </div>
      </section>

      <CustomerReviews />
    </div>
  );
}
