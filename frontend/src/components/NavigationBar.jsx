import React, { useState, useEffect } from "react";
import { Link } from 'react-router-dom';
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
    /* Header remains fixed, shifting upward dynamically when scrolled using transform */
    <header
      className={`w-full fixed top-0 left-0 z-50 transition-transform duration-500 ease-in-out
        ${isScrolled ? "-translate-y-[38px]" : "translate-y-0"}`}
    >
      {/* 1. SCROLLING ANNOUNCEMENT BANNER */}
      <div className="w-full bg-[#F2EFEA] text-[#2C2520] text-[10px] md:text-xs font-sans font-medium tracking-[0.25em] uppercase py-2.5 border-b border-black/5 select-none overflow-hidden whitespace-nowrap flex relative h-[38px]">
        <div className="inline-block animate-marquee-css pr-4">
          Free Shipping Across India on Orders Above ₹2,999 • Code: FIRST10
          &nbsp;&nbsp;•&nbsp;&nbsp; Free Shipping Across India on Orders Above
          ₹2,999 • Code: FIRST10 &nbsp;&nbsp;•&nbsp;&nbsp;
        </div>
        <div className="inline-block animate-marquee-css absolute top-2.5 left-full whitespace-nowrap">
          Free Shipping Across India on Orders Above ₹2,999 • Code: FIRST10
          &nbsp;&nbsp;•&nbsp;&nbsp; Free Shipping Across India on Orders Above
          ₹2,999 • Code: FIRST10 &nbsp;&nbsp;•&nbsp;&nbsp;
        </div>
      </div>

      {/* 2. CORE NAVBAR WRAPPER */}
      <div
        className={`w-full transition-all duration-500 border-b
          ${
            isScrolled
              ? "bg-[#FAF8F5]/90 backdrop-blur-md border-black/5 shadow-[0_4px_30px_rgba(0,0,0,0.02)] py-3"
              : "bg-[#FAF8F5] border-black/5 py-5"
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between relative">
          
          {/* LEFT CHUNK: LOGO, COMPANY NAME & NAVIGATION LINKS GROUP */}
          <div className="flex items-center gap-8 md:gap-12">
            <Link
              to="/"
              className="flex items-center gap-3 group decoration-none"
            >
              {/* BRANDING LOGO */}
              <div className="flex">
                <img 
                  className="object-cover h-10 select-none" 
                  src="./src/Logo.png" 
                  alt="Aaranya" 
                />
              </div>
            </Link>

            {/* DESKTOP NAVIGATION LINKS LAYER */}
            <nav className="hidden md:flex items-center gap-8 font-sans text-[10px] font-bold uppercase tracking-[0.25em] text-[#2C2520]">
              <Link
                to="/collections"
                className="hover:text-[#BFA38A] transition-colors duration-300 relative group/link decoration-none"
              >
                Our Collections
                <span className="absolute bottom-[-4px] left-0 w-0 h-[1px] bg-[#BFA38A] transition-all duration-300 group-hover/link:w-full" />
              </Link>
              <Link
                to="/newarrivals"
                className="hover:text-[#BFA38A] transition-colors duration-300 relative group/link decoration-none"
              >
                New Arrivals
                <span className="absolute bottom-[-4px] left-0 w-0 h-[1px] bg-[#BFA38A] transition-all duration-300 group-hover/link:w-full" />
              </Link>
              <Link
                to="/gallery"
                className="hover:text-[#BFA38A] transition-colors duration-300 relative group/link decoration-none"
              >
                Style Gallery
                <span className="absolute bottom-[-4px] left-0 w-0 h-[1px] bg-[#BFA38A] transition-all duration-300 group-hover/link:w-full" />
              </Link>
            </nav>
          </div>

          {/* RIGHT CHUNK: UTILITY ACTIONS ICON ARRAY */}
          <div className="flex items-center gap-2 md:gap-3.5 text-[#2C2520]">
            
            <button
              className="p-1.5 hover:text-[#BFA38A] transition-colors duration-300 cursor-pointer bg-transparent border-0"
              aria-label="Search"
            >
              <Search className="w-4.5 h-4.5 md:w-5 md:h-5 stroke-[1.5]" />
            </button>

            <Link
              to="/account"
              className="hidden sm:block p-1.5 hover:text-[#BFA38A] transition-colors duration-300 cursor-pointer decoration-none text-inherit"
              aria-label="Account"
            >
              <User className="w-4.5 h-4.5 md:w-5 md:h-5 stroke-[1.5]" />
            </Link>

            <Link
              to="/cart"
              className="p-1.5 hover:text-[#BFA38A] transition-colors duration-300 relative cursor-pointer decoration-none text-inherit"
              aria-label="Cart"
            >
              <ShoppingBag className="w-4.5 h-4.5 md:w-5 md:h-5 stroke-[1.5]" />
              <span className="absolute -top-0.5 -right-0.5 bg-[#2C2520] text-[#FAF8F5] font-sans text-[8px] font-bold w-3.5 h-3.5 rounded-full flex items-center justify-center border border-[#FAF8F5]">
                0
              </span>
            </Link>

            {/* MOBILE RESPONSIVE HAMBURGER ACTION TOGGLE */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-[#2C2520] p-1.5 cursor-pointer transition-colors hover:text-[#BFA38A] bg-transparent border-0"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5 stroke-[1.5]" />
              ) : (
                <Menu className="w-5 h-5 stroke-[1.5]" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* 3. MOBILE MENU OVERLAY LINKS DRAWER */}
      {isMobileMenuOpen && (
        <div className="w-full bg-[#FAF8F5] border-b border-black/5 flex flex-col p-6 space-y-4 md:hidden font-sans text-[10px] uppercase tracking-[0.25em] font-medium text-[#2C2520] animate-fade-in shadow-[0_12px_30px_rgba(0,0,0,0.03)]">
          <Link
            to="/collections"
            onClick={() => setIsMobileMenuOpen(false)}
            className="hover:text-[#BFA38A] py-1 transition-colors decoration-none"
          >
            Our Collections
          </Link>
          <Link
            to="/newarrivals"
            onClick={() => setIsMobileMenuOpen(false)}
            className="hover:text-[#BFA38A] py-1 transition-colors decoration-none"
          >
            New Arrivals
          </Link>
          <Link
            to="/gallery"
            onClick={() => setIsMobileMenuOpen(false)}
            className="hover:text-[#BFA38A] py-1 transition-colors decoration-none"
          >
            Style Gallery
          </Link>
          <Link
            to="/account"
            onClick={() => setIsMobileMenuOpen(false)}
            className="hover:text-[#BFA38A] py-1 border-t border-black/5 pt-4 flex items-center gap-2 transition-colors decoration-none"
          >
            My Account
          </Link>
        </div>
      )}
    </header>
  );
}