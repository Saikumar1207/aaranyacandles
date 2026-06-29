import React from "react";
import {
  Mail,
  Phone,
  MapPin,
  Instagram,
  Facebook,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-[#2C2520] text-[#EAE6E1] pt-16 pb-8 px-6 md:px-12 selection:bg-[#BFA38A]/20 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        
        {/* ================= TOP BRAND & CONTACT LAYER ================= */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-12 border-b border-[#FAF8F5]/5 items-start">
          
          {/* Brand Monogram Column */}
          <div className="flex flex-col gap-4">
            <div className="flex flex-row items-center gap-4 select-none w-full max-w-xl">
              <img
                src="./src/Logo.jpeg"
                alt="Aaranya"
                className="w-32 h-32 object-cover rounded-md brightness-[0.98]"
              />
              <p className="text-[#EAE6E1]/70 text-xs font-normal tracking-wide leading-relaxed max-w-sm">
                Celebrating the timeless elegance of Indian craftsmanship. Each
                piece tells a story of heritage, artistry, and grace.
              </p>
            </div>

            {/* Direct Contact Links */}
            <div className="flex flex-col gap-2.5 mt-2 font-sans text-[10px] uppercase tracking-[0.25em] font-medium text-[#BFA38A]">
              <a
                href="mailto:hello@aaranya.com"
                className="flex items-center gap-2.5 hover:text-[#FAF8F5] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 stroke-[1.75]" />
                hello@aaranya.com
              </a>
              <a
                href="tel:+919876543210"
                className="flex items-center gap-2.5 hover:text-[#FAF8F5] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 stroke-[1.75]" />
                +91 98765 43210
              </a>
            </div>
          </div>

          {/* Empty Layout Grid Spacer */}
          <div className="hidden md:block" />

          {/* Showroom Address Inset & Map Box */}
          <div className="flex flex-col sm:flex-row items-start gap-4 bg-black/10 p-4 rounded-2xl border border-white/5 shadow-inner">
            <div className="w-full sm:w-1/2 aspect-video sm:aspect-square rounded-xl overflow-hidden bg-[#1A1512] border border-white/5 relative shrink-0">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-[#BFA38A] p-2 rounded-full shadow-md">
                  <MapPin className="w-4 h-4 text-[#2C2520] fill-[#2C2520]" />
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-1.5 pt-1">
              <span className="font-sans text-[10px] uppercase tracking-[0.25em] font-medium text-[#BFA38A]">
                Showroom Address
              </span>
              <p className="text-[#EAE6E1]/80 text-xs font-normal tracking-wide leading-relaxed">
                123, Heritage Lane, Kothapet, Hyderabad, Telangana, 500035.
              </p>
            </div>
          </div>
        </div>

        {/* ================= MIDDLE NAVIGATION COLUMNS LAYER ================= */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-10">
          {/* Shop Links Block */}
          <div className="flex flex-col gap-4">
            <h4 className="font-serif font-medium tracking-wide text-sm text-[#FAF8F5]">
              Shop
            </h4>
            <nav className="flex flex-col gap-3 font-sans text-[10px] uppercase tracking-[0.25em] font-medium text-[#EAE6E1]/70">
              <a href="#sarees" className="hover:text-[#BFA38A] transition-colors">Sarees</a>
              <a href="#lehengas" className="hover:text-[#BFA38A] transition-colors">Lehengas</a>
              <a href="#kurtis" className="hover:text-[#BFA38A] transition-colors">Kurtis</a>
              <a href="#suits" className="hover:text-[#BFA38A] transition-colors">Suits</a>
            </nav>
          </div>

          {/* Collection Links Block */}
          <div className="flex flex-col gap-4">
            <h4 className="font-serif font-medium tracking-wide text-sm text-[#FAF8F5]">
              Collection
            </h4>
            <nav className="flex flex-col gap-3 font-sans text-[10px] uppercase tracking-[0.25em] font-medium text-[#EAE6E1]/70">
              <a href="#bridal" className="hover:text-[#BFA38A] transition-colors">Bridal</a>
              <a href="#festive" className="hover:text-[#BFA38A] transition-colors">Festive Wear</a>
              <a href="#daily" className="hover:text-[#BFA38A] transition-colors">Daily Elegance</a>
              <a href="#new" className="hover:text-[#BFA38A] transition-colors">New Arrivals</a>
            </nav>
          </div>

          {/* Company Links Block */}
          <div className="flex flex-col gap-4">
            <h4 className="font-serif font-medium tracking-wide text-sm text-[#FAF8F5]">
              Company
            </h4>
            <nav className="flex flex-col gap-3 font-sans text-[10px] uppercase tracking-[0.25em] font-medium text-[#EAE6E1]/70">
              <a href="#about" className="hover:text-[#BFA38A] transition-colors">About Us</a>
              <a href="#privacy" className="hover:text-[#BFA38A] transition-colors">Privacy Policy</a>
              <a href="#terms" className="hover:text-[#BFA38A] transition-colors">Terms & Conditions</a>
              <a href="#shipping" className="hover:text-[#BFA38A] transition-colors">Shipping & Returns</a>
            </nav>
          </div>

          {/* Customer Support Links Block */}
          <div className="flex flex-col gap-4">
            <h4 className="font-serif font-medium tracking-wide text-sm text-[#FAF8F5]">
              Support
            </h4>
            <nav className="flex flex-col gap-3 font-sans text-[10px] uppercase tracking-[0.25em] font-medium text-[#EAE6E1]/70">
              <a href="#contact" className="hover:text-[#BFA38A] transition-colors">Contact Us</a>
              <a href="#info" className="hover:text-[#BFA38A] transition-colors">Shipping Info</a>
              <a href="#exchange" className="hover:text-[#BFA38A] transition-colors">Returns & Exchange</a>
              <a href="#guide" className="hover:text-[#BFA38A] transition-colors">Size Guide</a>
            </nav>
          </div>
        </div>

        {/* ================= BOTTOM METADATA TRACK ROW ================= */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 font-sans text-[10px] uppercase tracking-[0.25em] font-medium text-[#EAE6E1]/50">
          <p className="text-center sm:text-left">© 2026 Aaranya</p>

          {/* Brand Social Profiles */}
          <div className="flex items-center gap-5 text-[#EAE6E1]/60">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#BFA38A] transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="w-4 h-4 stroke-[1.75]" />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#BFA38A] transition-colors"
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