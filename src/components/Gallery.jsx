import React from 'react';
import { motion } from 'framer-motion';
import { CONFIG } from '../config';

const Gallery = () => {
  return (
    <section className="py-24 px-4 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <h2 className="font-playfair text-3xl md:text-5xl text-gray-800 mb-4">
          {CONFIG.GALLERY.title}
        </h2>
        <div className="w-24 h-[1px] bg-accent-gold mx-auto"></div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {CONFIG.GALLERY.images.map((src, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="overflow-hidden rounded-xl shadow-sm hover:shadow-md transition-all duration-300 group cursor-pointer aspect-square"
          >
            <img 
              src={src} 
              alt={`Memory ${index + 1}`} 
              className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-in-out"
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
