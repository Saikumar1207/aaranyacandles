import React from "react";
// Import simple, highly legible icons from lucide-react
import {
  Mail,
  Phone,
  MapPin,
  Instagram,
  Youtube,
  Twitter,
  Facebook,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-cedar text-matcha pt-16 pb-8 px-6 md:px-12 selection:bg-amber-800 selection:text-white border-t border-cedar/10">
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* ================= TOP BRAND & CONTACT LAYER ================= */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-12 border-b border-matcha/10 items-start">
          {/* Brand Monogram Column */}
          <div className="flex flex-col gap-4">
            <div className="flex flex-row items-center gap-4 select-none w-full max-w-xl">
              <img
                src="./src/Logo.jpeg"
                alt="Aaranya"
                className="w-40 h-40 object-cover"
              />
              <p className="text-matcha/80 text-xs font-light tracking-wide leading-relaxed max-w-sm">
                Celebrating the timeless elegance of Indian craftsmanship. Each
                piece tells a story of heritage, artistry, and grace.
              </p>
            </div>

            {/* Direct Contact Metadata Desks */}
            <div className="flex flex-col gap-2.5 mt-2 font-sans text-[10px] uppercase tracking-[0.25em] font-medium text-[#FADBD8]">
              <a
                href="mailto:hello@aaranya.com"
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5 stroke-[2]" />
                hello@aaranya.com
              </a>
              <a
                href="tel:+919876543210"
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <Phone className="w-3.5 h-3.5 stroke-[2]" />
                +91 98765 43210
              </a>
            </div>
          </div>

          {/* Empty Layout Grid Spacer */}
          <div className="hidden md:block" />

          {/* Showroom Address Inset & Map Box */}
          <div className="flex flex-col sm:flex-row items-start gap-4 bg-white/5 p-4 rounded-2xl border border-white/10 shadow-inner">
            <div className="w-full sm:w-1/2 aspect-video sm:aspect-square rounded-xl overflow-hidden bg-stone-900 border border-white/10 relative shrink-0">
              <img
                src="https://unsplash.com"
                alt="Showroom Location Map"
                className="w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-amber-800 p-1.5 rounded-full shadow-md text-white">
                  <MapPin className="w-4 h-4 text-white fill-white" />
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-1.5 pt-1">
              <span className="font-sans text-[10px] uppercase tracking-[0.25em] font-medium text-[#FADBD8]">
                Showroom Address
              </span>
              <p className="text-matcha/80 text-xs font-light tracking-wide leading-relaxed">
                123, Heritage Lane, Kothapet, Hyderabad, Telangana, 500035.
              </p>
            </div>
          </div>
        </div>

        {/* ================= MIDDLE NAVIGATION COLUMNS LAYER ================= */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-10">
          {/* Shop Links Block */}
          <div className="flex flex-col gap-4">
            <h4 className="font-serif font-bold tracking-wide text-sm text-white">
              Shop
            </h4>
            <nav className="flex flex-col gap-3 font-sans text-[10px] uppercase tracking-[0.25em] font-medium text-[#FADBD8]">
              <a href="#sarees" className="hover:text-white transition-colors">
                Sarees
              </a>
              <a
                href="#lehengas"
                className="hover:text-white transition-colors"
              >
                Lehengas
              </a>
              <a href="#kurtis" className="hover:text-white transition-colors">
                Kurtis
              </a>
              <a href="#suits" className="hover:text-white transition-colors">
                Suits
              </a>
            </nav>
          </div>

          {/* Collection Links Block */}
          <div className="flex flex-col gap-4">
            <h4 className="font-serif font-bold tracking-wide text-sm text-white">
              Collection
            </h4>
            <nav className="flex flex-col gap-3 font-sans text-[10px] uppercase tracking-[0.25em] font-medium text-[#FADBD8]">
              <a href="#bridal" className="hover:text-white transition-colors">
                Bridal
              </a>
              <a href="#festive" className="hover:text-white transition-colors">
                Festive Wear
              </a>
              <a href="#daily" className="hover:text-white transition-colors">
                Daily Elegance
              </a>
              <a href="#new" className="hover:text-white transition-colors">
                New Arrivals
              </a>
            </nav>
          </div>

          {/* Company Links Block */}
          <div className="flex flex-col gap-4">
            <h4 className="font-serif font-bold tracking-wide text-sm text-white">
              Company
            </h4>
            <nav className="flex flex-col gap-3 font-sans text-[10px] uppercase tracking-[0.25em] font-medium text-[#FADBD8]">
              <a href="#about" className="hover:text-white transition-colors">
                About Us
              </a>
              <a href="#privacy" className="hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="#terms" className="hover:text-white transition-colors">
                Terms & Conditions
              </a>
              <a
                href="#shipping"
                className="hover:text-white transition-colors"
              >
                Shipping & Returns
              </a>
            </nav>
          </div>

          {/* Customer Support Links Block */}
          <div className="flex flex-col gap-4">
            <h4 className="font-serif font-bold tracking-wide text-sm text-white">
              Support
            </h4>
            <nav className="flex flex-col gap-3 font-sans text-[10px] uppercase tracking-[0.25em] font-medium text-[#FADBD8]">
              <a href="#contact" className="hover:text-white transition-colors">
                Contact Us
              </a>
              <a href="#info" className="hover:text-white transition-colors">
                Shipping Info
              </a>
              <a
                href="#exchange"
                className="hover:text-white transition-colors"
              >
                Returns & Exchange
              </a>
              <a href="#guide" className="hover:text-white transition-colors">
                Size Guide
              </a>
            </nav>
          </div>
        </div>

        {/* ================= BOTTOM METADATA TRACK ROW ================= */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 font-sans text-[10px] uppercase tracking-[0.25em] font-medium text-[#FADBD8]">
          <p className="text-center sm:text-left">© 2026 Aaranya</p>

          {/* Brand Social Profiles array links */}
          <div className="flex items-center gap-5 text-[#FADBD8]">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="w-4 h-4 stroke-[1.75]" />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors"
              aria-label="Facebook"
            >
              <Facebook className="w-4 h-4 stroke-[1.75]" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
