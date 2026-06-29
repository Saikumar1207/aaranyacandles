import React from "react";
import { galleryItems } from "../data/storeData";
import { motion } from 'framer-motion';

// Animation Variants matching the video's smooth, quick zoom-out drop
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1, // Rapid sequential popping effect
    },
  },
};

const itemVariants = {
  hidden: { 
    opacity: 0, 
    scale: 1.4, // Zoomed in heavily at start
  },
  visible: { 
    opacity: 1, 
    scale: 1, // Snaps quickly down to true size
    transition: { 
      type: "spring", 
      stiffness: 85, 
      damping: 15 
    }
  },
}; 

export default function StyleGallery() {
  return (
    /* FIXED: Changed to min-h-screen and added dedicated page padding (pt-12 pb-24) to frame it nicely as an independent page */
    <main className="w-full bg-cedar text-matcha min-h-screen pt-12 pb-24 md:pt-16 px-4 sm:px-6 md:px-8 select-none">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        {/* 1. SECTION EDITORIAL HEADERS */}
        {/* FIXED: Scaled headers slightly and standardized margins for an upscale page introduction */}
        <div className="text-center mb-12 md:mb-16">
          <h1 className="text-2xl md:text-4xl font-serif font-bold tracking-[0.2em] text-white uppercase">
            Style Gallery
          </h1>
          <div className="w-16 h-[1px] bg-moss/40 mx-auto mt-4 mb-3" />
          <p className="font-sans text-[10px] uppercase tracking-[0.25em] font-medium text-moss">
            Get Inspired By Our Community
          </p>
        </div>
        
        {/* FIXED: Removed h-[55vh] restriction. The gallery now flows beautifully and infinitely on its own page */}
        <motion.div 
          className="grid grid-cols-12 gap-4 w-full"
          style={{ gridAutoRows: 'calc((100vh - 200px) / 3)' }} /* Keeps masonry rows cleanly proportional to full viewport scales */
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
        >
          {galleryItems.map((item) => (
            <motion.div
              key={item.id}
              className={`${item.gridClass} group relative overflow-hidden bg-cedar border border-cedar/20 shadow-2xl rounded-2xl`}
              variants={itemVariants}
            >
              <img
                src={item.src}
                alt="Gallery display item"
                className="w-full h-full object-cover select-none transition-transform duration-500 ease-out group-hover:scale-105"
                loading="lazy"
              />
              {/* Overlay shading guard loop - fades out subtle tint on hover */}
              <div className="absolute inset-0 bg-cedar/20 opacity-100 group-hover:opacity-0 transition-opacity duration-300 pointer-events-none" />
            </motion.div>
          ))}
        </motion.div>
        
      </div>
    </main>
  );
}