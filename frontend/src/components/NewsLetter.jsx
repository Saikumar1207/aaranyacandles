import React, { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function NewsletterSubscribe() {
  

  return (
    <section className="bg-terracotta w-full py-16 px-4 sm:px-6 lg:px-8 font-sans border-b border-cedar/10 select-none overflow-hidden">
      <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
        
        <h2 className="text-2xl sm:text-3xl font-serif font-bold tracking-wide text-matcha mb-4">
          Join the Aaranya Family
        </h2>

        <p className="font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.25em] font-medium text-matcha/80 max-w-xl leading-relaxed mb-10">
          Be the first to discover new collections, exclusive offers, and styling inspiration. 
          <br className="hidden sm:inline" /> Get 10% off your first order when you subscribe.
        </p>

         
          <form 
            className="w-full max-w-md flex flex-col sm:flex-row items-center gap-3 sm:gap-0 bg-matcha rounded-2xl border border-cedar/5 p-2 shadow-[0_8px_30px_rgba(26,37,44,0.06)] transition-all duration-500 focus-within:shadow-[0_12px_40px_rgba(26,37,44,0.12)]"
          >
            <input
              type="email"
              required
              className="w-full sm:flex-grow px-4 py-2.5 bg-matcha rounded-xl text-xs text-cedar placeholder-moss/50 focus:outline-none disabled:opacity-50 font-sans tracking-wide"
            />
            
            <button
              type="submit"
              className="w-full sm:w-auto flex items-center justify-center gap-2.5 bg-cedar text-matcha hover:bg-moss px-6 py-3 rounded-xl text-[10px] font-sans font-semibold uppercase tracking-[0.25em] transition-all duration-300 group cursor-pointer shadow-xs active:scale-98 disabled:opacity-75 shrink-0"
            >
              <div className="w-4 h-4 rounded-full bg-white/10 flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5">
                <ArrowRight className="w-3 h-3 text-matcha stroke-[1.75]" />
              </div>
            </button>
          </form>

        <p className="font-sans text-[8px] sm:text-[9px] uppercase tracking-[0.25em] font-medium text-matcha/50 mt-6 select-none">
          By subscribing, you agree to our Privacy Policy. Unsubscribe anytime.
        </p>
        
      </div>
    </section>
  );
}
