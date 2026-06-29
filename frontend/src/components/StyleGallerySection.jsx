import React from "react";
import {  galleryItems } from "../data/storeData";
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

export default function StyleGallerySection() {
  return (
    <section className="w-full bg-cedar text-matcha py-10 px-4 sm:px-6 md:px-8 select-none">
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        
        {/* 1. SECTION EDITORIAL HEADERS */}
        <div className="text-center mb-5">
          <h2 className="text-3xl md:text-4xl font-serif font-bold tracking-wide text-white">
            Style Gallery
          </h2>
          <div className="w-10 h-[1px] bg-moss/40 mx-auto mt-3 mb-2" />
          <p className="font-sans text-[10px] uppercase tracking-[0.25em] font-medium text-moss">
            Get Inspired By Our Community
          </p>
        </div>
        
        <motion.div 
          className="grid grid-cols-12 gap-3 h-[55vh] w-full"
          style={{ gridTemplateRows: 'repeat(11, minmax(0, 1fr))' }}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {galleryItems.map((item) => (
            <motion.div
              key={item.id}
              className={`${item.gridClass} group relative overflow-hidden bg-cedar border border-cedar/20 shadow-2xl`}
              variants={itemVariants}
            >
              <img
                src={item.src}
                alt="image"
                className="w-full h-full object-cover select-none transition-transform duration-500 ease-out group-hover:scale-105"
                loading="lazy"
              />
              {/* Overlay shading guard loop - fades out subtle tint on hover */}
              <div className="absolute inset-0 bg-cedar/20 opacity-100 group-hover:opacity-0 transition-opacity duration-300 pointer-events-none" />
            </motion.div>
          ))}
        </motion.div>
        
      </div>
    </section>
  );
}