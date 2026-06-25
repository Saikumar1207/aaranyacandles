import React, { useState, useEffect } from "react";
// Import optimized premium icons from lucide-react
import { Menu, X, Search, User, ShoppingBag } from "lucide-react";

export default function NavigationBar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Triggers the sticky transformation once the user scrolls past the banner height (~38px)
      setIsScrolled(window.scrollY > 38); 
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    /* FIXED: The header remains fixed, but shifts upward dynamically when scrolled using transform */
    <header 
      className={`w-full fixed top-0 left-0 z-50 transition-transform duration-500 ease-in-out
        ${isScrolled ? "-translate-y-[38px]" : "translate-y-0"}`}
    >
      
      {/* 1. SCROLLING ANNOUNCEMENT BANNER */}
      <div className="w-full bg-cedar text-matcha text-[10px] md:text-xs font-sans font-medium tracking-[0.25em] uppercase py-2.5 border-b border-cedar/10 select-none overflow-hidden whitespace-nowrap flex relative h-[38px]">
        <div className="inline-block animate-marquee-css pr-4">
          Free Shipping Across India on Orders Above ₹2,999 • Code: FIRST10 &nbsp;&nbsp;•&nbsp;&nbsp; Free Shipping Across India on Orders Above ₹2,999 • Code: FIRST10 &nbsp;&nbsp;•&nbsp;&nbsp;
        </div>
        <div className="inline-block animate-marquee-css absolute top-2.5 left-full whitespace-nowrap">
          Free Shipping Across India on Orders Above ₹2,999 • Code: FIRST10 &nbsp;&nbsp;•&nbsp;&nbsp; Free Shipping Across India on Orders Above ₹2,999 • Code: FIRST10 &nbsp;&nbsp;•&nbsp;&nbsp;
        </div>
      </div>

      {/* 2. CORE NAVBAR WRAPPER */}
      <div 
        className={`w-full transition-all duration-500 border-b
          ${isScrolled 
            ? "bg-matcha/80 backdrop-blur-md border-moss/20 shadow-[0_4px_30px_rgba(26,37,44,0.02)] py-3.5" 
            : "bg-matcha border-moss/10 py-5.5"}`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between relative">
          
          {/* LEFT CHUNK: LOGO, COMPANY NAME & NAVIGATION LINKS GROUP */}
          <div className="flex items-center gap-8 md:gap-12">
            
            {/* BRANDING WRAPPER (Now positioned cleanly to the left) */}
            <div className="flex items-center gap-3 select-none cursor-pointer">
              {/* DEDICATED PLACE FOR YOUR LOGO ASSET */}
              {/* This container has a fixed height that automatically scales with your scroll padding transitions */}
              <div className="w-8 h-8 md:w-9 md:h-9 rounded-full bg-cedar/5 border border-cedar/10 flex items-center justify-center overflow-hidden transition-all duration-500 shrink-0">
                {/* 
                  When you have your logo ready, uncomment the line below and add its path:
                  <img src="/path-to-your-logo.svg" alt="Aaranya Logo" className="w-full h-full object-contain" />
                */}
                <span className="text-[10px] font-serif font-bold text-cedar/40 uppercase tracking-tighter">
                  AA
                </span>
              </div>

              {/* COMPANY TEXT MONOGRAM */}
              <span className="text-lg md:text-xl font-serif font-bold tracking-[0.25em] text-cedar uppercase whitespace-nowrap transition-all duration-500">
                Aaranya
              </span>

            </div>

            {/* DESKTOP NAVIGATION LINKS LAYER */}
            <nav className="hidden md:flex items-center gap-8 font-sans text-[10px] uppercase tracking-[0.25em] font-medium text-moss">
              <a href="/collections" className="hover:text-cedar transition-colors duration-300 relative group/link">
                Our Collections
                <span className="absolute bottom-[-4px] left-0 w-0 h-[1px] bg-cedar transition-all duration-300 group-hover/link:w-full" />
              </a>
              <a href="/newarrivals" className="hover:text-cedar transition-colors duration-300 relative group/link">
                New Arrivals
                <span className="absolute bottom-[-4px] left-0 w-0 h-[1px] bg-cedar transition-all duration-300 group-hover/link:w-full" />
              </a>
              <a href="/gallery" className="hover:text-cedar transition-colors duration-300 relative group/link">
                  Style Gallery
                <span className="absolute bottom-[-4px] left-0 w-0 h-[1px] bg-cedar transition-all duration-300 group-hover/link:w-full" />
              </a>
            </nav>

          </div>

          {/* RIGHT CHUNK: UTILITY ACTIONS ICON ARRAY */}
          <div className="flex items-center gap-2.5 md:gap-4 text-cedar">
            
            {/* MOBILE RESPONSIVE HAMBURGER ACTION TOGGLE (Moved right next to icons on mobile views for better UX) */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-cedar p-1.5 cursor-pointer transition-colors hover:text-amber-700"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5 stroke-[1.5]" />
              ) : (
                <Menu className="w-5 h-5 stroke-[1.5]" />
              )}
            </button>

            <button className="p-1.5 hover:text-amber-700 transition-colors duration-300 cursor-pointer" aria-label="Search">
              <Search className="w-4.5 h-4.5 md:w-5 md:h-5 stroke-[1.5]" />
            </button>

            <button className="hidden sm:block p-1.5 hover:text-amber-700 transition-colors duration-300 cursor-pointer" aria-label="Account">
              <User className="w-4.5 h-4.5 md:w-5 md:h-5 stroke-[1.5]" />
            </button>

            <button className="p-1.5 hover:text-amber-700 transition-colors duration-300 relative cursor-pointer" aria-label="Cart">
              <ShoppingBag className="w-4.5 h-4.5 md:w-5 md:h-5 stroke-[1.5]" />
              <span className="absolute -top-0.5 -right-0.5 bg-amber-700 text-matcha font-sans text-[8px] font-bold w-3.5 h-3.5 rounded-full flex items-center justify-center border border-matcha">
                0
              </span>
            </button>
          </div>

        </div>
      </div>

      {/* 3. MOBILE MENU OVERLAY LINKS DRAWER */}
      {isMobileMenuOpen && (
        <div className="w-full bg-matcha border-b border-moss/10 flex flex-col p-6 space-y-4 md:hidden font-sans text-[10px] uppercase tracking-[0.25em] font-medium text-moss animate-fade-in shadow-[0_12px_30px_rgba(26,37,44,0.04)]">
          <a href="#collections" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-cedar py-1 transition-colors">Sarees</a>
          <a href="#categories" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-cedar py-1 transition-colors">Kurtis</a>
          <a href="#lookbook" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-cedar py-1 transition-colors">Our Story</a>
          <a href="#account" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-cedar py-1 border-t border-moss/10 pt-4 flex items-center gap-2 transition-colors">My Account</a>
        </div>
      )}

    </header>
  );
}
