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
    /* FIXED: The header remains fixed, but shifts upward dynamically when scrolled using transform */
    <header
      className={`w-full fixed top-0 left-0 z-50 transition-transform duration-500 ease-in-out
        ${isScrolled ? "-translate-y-[38px]" : "translate-y-0"}`}
    >
      {/* 1. SCROLLING ANNOUNCEMENT BANNER */}
      <div className="w-full bg-cedar text-matcha text-[10px] md:text-xs font-sans font-medium tracking-[0.25em] uppercase py-2.5 border-b border-cedar/10 select-none overflow-hidden whitespace-nowrap flex relative h-[38px]">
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
              ? "bg-matcha/80 backdrop-blur-md border-moss/20 shadow-[0_4px_30px_rgba(26,37,44,0.02)] py-3.5"
              : "bg-matcha border-moss/10 py-5.5"
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between relative">
          {/* LEFT CHUNK: LOGO, COMPANY NAME & NAVIGATION LINKS GROUP */}
          <div className="flex items-center gap-8 md:gap-12">
            <Link
              to="/"
              className="flex items-center gap-3 group decoration-none"
            >
              {/* BRANDING WRAPPER */}
              <div className="flex">
                {/* DEDICATED PLACE FOR YOUR LOGO ASSET */}
                <img className="object-cover h-10" src="./src/Logo.png
                " alt="Aaranya" />
              </div>
            </Link>

            {/* DESKTOP NAVIGATION LINKS LAYER */}
            <nav className="hidden md:flex items-center  gap-8 font-sans text-[10px] font-bold uppercase tracking-[0.25em] text-moss">
              <Link
                to="/collections"
                className="hover:text-cedar transition-colors duration-300 relative group/link decoration-none"
              >
                Our Collections
                <span className="absolute bottom-[-4px] left-0 w-0 h-[1px] bg-cedar transition-all duration-300 group-hover/link:w-full" />
              </Link>
              <Link
                to="/newarrivals"
                className="hover:text-cedar transition-colors duration-300 relative group/link decoration-none"
              >
                New Arrivals
                <span className="absolute bottom-[-4px] left-0 w-0 h-[1px] bg-cedar transition-all duration-300 group-hover/link:w-full" />
              </Link>
              <Link
                to="/gallery"
                className="hover:text-cedar transition-colors duration-300 relative group/link decoration-none"
              >
                Style Gallery
                <span className="absolute bottom-[-4px] left-0 w-0 h-[1px] bg-cedar transition-all duration-300 group-hover/link:w-full" />
              </Link>
            </nav>
          </div>

          {/* RIGHT CHUNK: UTILITY ACTIONS ICON ARRAY */}
          <div className="flex items-center gap-2.5 md:gap-4 text-cedar">
            {/* MOBILE RESPONSIVE HAMBURGER ACTION TOGGLE */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-cedar p-1.5 cursor-pointer transition-colors hover:text-amber-700 bg-transparent border-0"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5 stroke-[1.5]" />
              ) : (
                <Menu className="w-5 h-5 stroke-[1.5]" />
              )}
            </button>

            <button
              className="p-1.5 hover:text-amber-700 transition-colors duration-300 cursor-pointer bg-transparent border-0"
              aria-label="Search"
            >
              <Search className="w-4.5 h-4.5 md:w-5 md:h-5 stroke-[1.5]" />
            </button>

            <Link
              to="/account"
              className="hidden sm:block p-1.5 hover:text-amber-700 transition-colors duration-300 cursor-pointer decoration-none text-inherit"
              aria-label="Account"
            >
              <User className="w-4.5 h-4.5 md:w-5 md:h-5 stroke-[1.5]" />
            </Link>

            <Link
              to="/cart"
              className="p-1.5 hover:text-amber-700 transition-colors duration-300 relative cursor-pointer decoration-none text-inherit"
              aria-label="Cart"
            >
              <ShoppingBag className="w-4.5 h-4.5 md:w-5 md:h-5 stroke-[1.5]" />
              <span className="absolute -top-0.5 -right-0.5 bg-amber-700 text-matcha font-sans text-[8px] font-bold w-3.5 h-3.5 rounded-full flex items-center justify-center border border-matcha">
                0
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* 3. MOBILE MENU OVERLAY LINKS DRAWER */}
      {isMobileMenuOpen && (
        <div className="w-full bg-matcha border-b border-moss/10 flex flex-col p-6 space-y-4 md:hidden font-sans text-[10px] uppercase tracking-[0.25em] font-medium text-moss animate-fade-in shadow-[0_12px_30px_rgba(26,37,44,0.04)]">
          <Link
            to="/collections/sarees"
            onClick={() => setIsMobileMenuOpen(false)}
            className="hover:text-cedar py-1 transition-colors decoration-none"
          >
            Sarees
          </Link>
          <Link
            to="/collections/kurtis"
            onClick={() => setIsMobileMenuOpen(false)}
            className="hover:text-cedar py-1 transition-colors decoration-none"
          >
            Kurtis
          </Link>
          <Link
            to="/our-story"
            onClick={() => setIsMobileMenuOpen(false)}
            className="hover:text-cedar py-1 transition-colors decoration-none"
          >
            Our Story
          </Link>
          <Link
            to="/account"
            onClick={() => setIsMobileMenuOpen(false)}
            className="hover:text-cedar py-1 border-t border-moss/10 pt-4 flex items-center gap-2 transition-colors decoration-none"
          >
            My Account
          </Link>
        </div>
      )}
    </header>
  );
}