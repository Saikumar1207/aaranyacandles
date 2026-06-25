import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import NavigationBar from "./components/NavigationBar";
import HomePage from "./pages/HomePage";
import Footer from "./components/Footer";
import OurCollections from "./pages/OurCollections";
import NewArrivals from "./pages/NewArrivals";
import StyleGallerySection from "./pages/StyleGallerySection";

export default function App() {
  return (
    <BrowserRouter>
      {/* 
        FIXED: min-h-screen with flex-col keeps the header, 
        main content container, and footer tracking in order 
      */}
      <div className="min-h-screen flex flex-col bg-matcha">
        <NavigationBar />
        
        {/* 
          FIXED LAYOUT SPACER: 
          This empty element mirrors the starting height of the fixed navigation header.
          It forces the HeroCarousel down so it aligns perfectly right beneath the navbar.
        */}
        <div className="h-[94px] sm:h-[110px] w-full shrink-0" />

        <main className="flex-grow w-full">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/collections" element={<OurCollections/>} />
            <Route path="/newarrivals" element={<NewArrivals/>} />
            <Route path="/gallery" element={<StyleGallerySection />} />
          </Routes>
        </main>
        
        <Footer />
      </div>
    </BrowserRouter>
  );
}