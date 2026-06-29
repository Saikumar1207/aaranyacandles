import React, { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function NewsletterSubscribe() {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail("");
    }
  };

  return (
    <section className="bg-[#A28256] w-full py-16 px-4 sm:px-6 lg:px-8 font-sans border-b border-[#FAF8F5]/10 select-none overflow-hidden">
      <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
        
        <h2 className="text-2xl sm:text-3xl font-serif font-medium tracking-wide text-[#FAF8F5] mb-4">
          Join the Aaranya Family
        </h2>

        <p className="font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.25em] font-medium text-[#FAF8F5]/90 max-w-xl leading-relaxed mb-10">
          Be the first to discover new collections, exclusive offers, and styling inspiration. 
          <br className="hidden sm:inline" /> Get 10% off your first order when you subscribe.
        </p>

        {!isSubscribed ? (
          <form 
            onSubmit={handleSubmit}
            className="w-full max-w-md flex flex-col sm:flex-row items-center gap-3 sm:gap-0 bg-[#FAF8F5] rounded-full border border-black/5 p-1.5 shadow-[0_8px_30px_rgba(44,37,32,0.04)] transition-all duration-500 focus-within:shadow-[0_12px_40px_rgba(44,37,32,0.08)]"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ENTER YOUR EMAIL"
              required
              className="w-full sm:flex-grow px-5 py-2.5 bg-transparent rounded-full text-xs text-[#2C2520] placeholder-[#2C2520]/40 focus:outline-none font-sans tracking-widest text-center sm:text-left"
            />
            
            <button
              type="submit"
              className="w-full sm:w-auto flex items-center justify-center bg-[#2C2520] text-[#FAF8F5] hover:bg-[#2C2520]/90 px-5 py-3 rounded-full transition-all duration-300 group cursor-pointer shrink-0"
            >
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </button>
          </form>
        ) : (
          <div className="flex items-center gap-2.5 px-6 py-3 bg-[#FAF8F5]/10 border border-[#FAF8F5]/20 rounded-full animate-fade-in">
            <CheckCircle2 className="w-4 h-4 text-[#FAF8F5]" />
            <span className="text-[10px] font-sans font-medium tracking-[0.2em] text-[#FAF8F5] uppercase">
              Thank you for subscribing!
            </span>
          </div>
        )}

        <p className="font-sans text-[8px] sm:text-[9px] uppercase tracking-[0.25em] font-medium text-[#FAF8F5]/60 mt-6 select-none">
          By subscribing, you agree to our Privacy Policy. Unsubscribe anytime.
        </p>
        
      </div>
    </section>
  );
}