import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { CONFIG } from '../config';

const LoveTimeline = () => {
  return (
    <section className="py-24 px-4 bg-white/50">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-playfair text-3xl md:text-5xl text-gray-800 mb-4">
            {CONFIG.TIMELINE.title}
          </h2>
          <div className="w-24 h-[1px] bg-accent-gold mx-auto"></div>
        </motion.div>

        <div className="relative">
          {/* Central Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-[2px] bg-accent-gold/30"></div>

          {CONFIG.TIMELINE.milestones.map((milestone, index) => {
            const isEven = index % 2 === 0;
            return (
              <div key={index} className="mb-16 relative flex justify-between items-center w-full">
                {/* Left Content */}
                <div className={`w-5/12 ${isEven ? 'text-right pr-8' : 'invisible'}`}>
                  {isEven && (
                    <motion.div
                      initial={{ opacity: 0, x: -50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                    >
                      <span className="text-accent-gold font-playfair font-medium text-lg block mb-2">{milestone.date}</span>
                      {milestone.image && (
                        <div className="mb-4 overflow-hidden rounded-lg shadow-sm border border-accent-gold/10">
                          <img src={milestone.image} alt={milestone.title} className="w-full h-40 object-cover" />
                        </div>
                      )}
                      <h3 className="text-xl font-sarabun font-semibold text-gray-800 mb-2">{milestone.title}</h3>
                      <p className="text-gray-500 font-sarabun text-sm">{milestone.description}</p>
                    </motion.div>
                  )}
                </div>

                {/* Center Icon */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4 }}
                  className="absolute left-1/2 transform -translate-x-1/2 w-10 h-10 rounded-full bg-primary-pink border-2 border-accent-gold flex items-center justify-center z-10"
                >
                  <Heart size={16} className="text-accent-gold" />
                </motion.div>

                {/* Right Content */}
                <div className={`w-5/12 ${!isEven ? 'pl-8' : 'invisible'}`}>
                  {!isEven && (
                    <motion.div
                      initial={{ opacity: 0, x: 50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                    >
                      <span className="text-accent-gold font-playfair font-medium text-lg block mb-2">{milestone.date}</span>
                      {milestone.image && (
                        <div className="mb-4 overflow-hidden rounded-lg shadow-sm border border-accent-gold/10">
                          <img src={milestone.image} alt={milestone.title} className="w-full h-40 object-cover" />
                        </div>
                      )}
                      <h3 className="text-xl font-sarabun font-semibold text-gray-800 mb-2">{milestone.title}</h3>
                      <p className="text-gray-500 font-sarabun text-sm">{milestone.description}</p>
                    </motion.div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default LoveTimeline;
