import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { CONFIG } from '../config';

const WishesWall = () => {
  return (
    <section className="py-24 px-4 bg-primary-pink/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-playfair text-3xl md:text-5xl text-gray-800 mb-4">
            {CONFIG.WISHES.title}
          </h2>
          <div className="w-24 h-[1px] bg-accent-gold mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CONFIG.WISHES.messages.map((wish, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300 relative"
            >
              <Quote className="text-accent-gold/20 w-12 h-12 absolute top-4 left-4" />
              <div className="relative z-10 pt-4">
                <p className="font-sarabun text-gray-700 leading-relaxed text-lg text-center font-light">
                  "{wish.text}"
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WishesWall;
