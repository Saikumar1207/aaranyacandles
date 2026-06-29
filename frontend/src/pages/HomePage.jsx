import React from "react";

// Import Sections
import HeroCarousel from "../components/HeroCarousel";
import CollectionsCard from "../components/CollectionsCard";
import ShopCategorySection from "../components/ShopCategorySection";

import {
  card1Data,
  card2Data,
  card3Data,
  card4Data,
  card5Data,
} from "../data/storeData";

import Card4 from "../components/SocialMedia";
import Card3 from "../components/Card3";
import Card2 from "../components/Card2";
import CustomerReviews from "../components/CustomerReviews";
import BestSellers from "../components/BestSellers";
import NewsletterSubscribe from "../components/NewsLetter";
import AboutUs from "../components/AboutUs";
import NewArrivals from "../components/NewArrivalsCard";

// Import Data
import { newarrivals } from "../data/newArrivalsData";

export default function HomePage() {
  return (
    <div className="w-full bg-[#FAF8F5] pb-0 flex flex-col gap-16 md:gap-28 selection:bg-[#BFA38A]/20">
      
      {/* 1. HERO CAROUSEL BLOCK */}
      <section className="w-full relative overflow-x-hidden">
        <HeroCarousel />
      </section>

      {/* 2. OUR COLLECTIONS GALLERY GRID */}
      <section
        id="collections"
        className="max-w-7xl mx-auto w-full px-4 md:px-8"
      >
        <div className="w-full text-center mb-10 md:mb-14">
          <h2 className="text-xl md:text-2xl font-serif font-medium tracking-[0.2em] text-[#2C2520] uppercase">
            Our Collections
          </h2>
          <div className="h-[1px] w-12 bg-[#BFA38A]/40 mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 sm:gap-x-6 gap-y-12 justify-items-center">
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

      {/* 3. SHOP BY CATEGORY SECTION */}
      <section
        id="categories"
        className="max-w-7xl mx-auto w-full px-4 md:px-8"
      >
        <div className="w-full text-center mb-10 md:mb-14">
          <h2 className="text-xl md:text-2xl font-serif font-medium tracking-[0.2em] text-[#2C2520] uppercase">
            Shop By Category
          </h2>
          <div className="h-[1px] w-12 bg-[#BFA38A]/40 mx-auto mt-4" />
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

      {/* 4. BEST SELLERS CAROUSEL / BLOCK */}
      <BestSellers />

      {/* 5. NEW ARRIVALS GRID */}
      <section className="max-w-7xl mx-auto w-full px-4 md:px-8">
        <div className="w-full text-center mb-10 md:mb-14">
          <h2 className="text-xl md:text-2xl font-serif font-medium tracking-[0.2em] text-[#2C2520] uppercase">
            New Arrivals
          </h2>
          <div className="h-[1px] w-12 bg-[#BFA38A]/40 mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 sm:gap-x-6 gap-y-12 justify-items-center">
          {newarrivals.map((item) => (
            <NewArrivals
              key={item.id}
              title={item.title}
              price={item.price}
              imageUrl={item.imageUrl}
              hoverImageUrl={item.hoverImageUrl}
            />
          ))}
        </div>
      </section>

      {/* 6. HERITAGE COLLECTION ARRANGEMENT */}
      <section
        id="heritage"
        className="max-w-7xl mx-auto w-full px-4 md:px-8 flex flex-col gap-12"
      >
        <div className="w-full text-center">
          <h2 className="text-xl md:text-2xl font-serif font-medium tracking-[0.2em] text-[#2C2520] uppercase">
            Heritage Collections
          </h2>
          <div className="h-[1px] w-12 bg-[#BFA38A]/40 mx-auto mt-4" />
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

      {/* 7. BRAND ESSENCE BLOCK */}
      <AboutUs />

      {/* 8. SOCIAL PLATFORM TRACK DISPLAY OVERLAY */}
      <section className="max-w-7xl mx-auto w-full px-4 md:px-8">
        <div className="w-full text-center mb-10 md:mb-14">
          <h2 className="text-xl md:text-2xl font-serif font-medium tracking-[0.2em] text-[#2C2520] uppercase">
            Follow Our Journey
          </h2>
          <div className="h-[1px] w-12 bg-[#BFA38A]/40 mx-auto mt-4" />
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

      {/* 9. TESTIMONIALS SLIDER */}
      <CustomerReviews />

      {/* 10. NEWSLETTER FOOTER INVITATION BANNER */}
      <NewsletterSubscribe />
    </div>
  );
}