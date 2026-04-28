import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, ChevronDown } from 'lucide-react';
import { CONFIG } from '../config';

const Hero = () => {
  const [petals, setPetals] = useState([]);
  const [sparkles, setSparkles] = useState([]);

  useEffect(() => {
    // Generate random petals
    const newPetals = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}vw`,
      animationDuration: `${Math.random() * 10 + 10}s`,
      animationDelay: `${Math.random() * 8}s`,
      width: `${Math.random() * 12 + 6}px`,
      height: `${Math.random() * 12 + 6}px`,
      opacity: Math.random() * 0.5 + 0.3,
    }));
    setPetals(newPetals);

    // Generate sparkle particles
    const newSparkles = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      size: Math.random() * 3 + 1,
      delay: Math.random() * 5,
      duration: Math.random() * 3 + 2,
    }));
    setSparkles(newSparkles);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Ken Burns effect */}
      <motion.div
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: `url("${CONFIG.HERO.backgroundImage}")` }}
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Layered gradient overlays for cinematic depth */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      <div className="absolute inset-0 z-[2] bg-gradient-to-t from-primary-pink/20 via-transparent to-transparent" />
      <div className="absolute inset-0 z-[2] bg-[radial-gradient(ellipse_at_center,_rgba(212,175,55,0.08)_0%,_transparent_70%)]" />

      {/* Sparkle particles */}
      <div className="absolute inset-0 z-[5] pointer-events-none">
        {sparkles.map((sparkle) => (
          <motion.div
            key={sparkle.id}
            className="absolute rounded-full bg-accent-gold"
            style={{
              left: sparkle.left,
              top: sparkle.top,
              width: sparkle.size,
              height: sparkle.size,
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1.2, 0],
            }}
            transition={{
              duration: sparkle.duration,
              delay: sparkle.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Petals Animation */}
      <div className="petals-container z-[6]">
        {petals.map((petal) => (
          <div
            key={petal.id}
            className="petal animate-float"
            style={{
              left: petal.left,
              width: petal.width,
              height: petal.height,
              animationDuration: petal.animationDuration,
              animationDelay: petal.animationDelay,
              opacity: petal.opacity,
            }}
          ></div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-20 text-center px-4 max-w-3xl mx-auto">
        {/* Small decorative heart icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, type: "spring", stiffness: 150 }}
          className="mb-6"
        >
          <Heart size={28} className="mx-auto text-accent-gold fill-accent-gold/30" />
        </motion.div>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20, letterSpacing: '0.1em' }}
          animate={{ opacity: 1, y: 0, letterSpacing: '0.35em' }}
          transition={{ duration: 1.2, delay: 0.5 }}
          className="font-playfair text-accent-gold text-xl md:text-3xl mb-6 uppercase"
        >
          {CONFIG.HERO.title}
        </motion.h2>

        {/* Ornamental divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="flex items-center justify-center gap-3 mb-8"
        >
          <div className="w-16 md:w-24 h-[1px] bg-gradient-to-r from-transparent to-accent-gold/60" />
          <div className="w-1.5 h-1.5 rounded-full bg-accent-gold/80" />
          <div className="w-16 md:w-24 h-[1px] bg-gradient-to-l from-transparent to-accent-gold/60" />
        </motion.div>

        {/* Names */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1 }}
          className="font-dancing text-white text-7xl md:text-9xl drop-shadow-[0_4px_24px_rgba(212,175,55,0.3)] leading-tight"
        >
          {CONFIG.HERO.names}
        </motion.h1>

        {/* Quote */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 1.5 }}
          className="mt-8 text-white/70 font-sarabun text-lg md:text-xl font-light tracking-wide max-w-lg mx-auto italic"
        >
          {CONFIG.HERO.quote}
        </motion.p>

        {/* Date badge */}
        {CONFIG.HERO.date && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 2 }}
            className="mt-10 inline-flex items-center gap-2 px-5 py-2 rounded-full border border-accent-gold/30 bg-white/5 backdrop-blur-sm"
          >
            <Heart size={12} className="text-accent-gold fill-accent-gold" />
            <span className="font-sarabun text-sm text-accent-gold/90 tracking-widest">
              {CONFIG.HERO.date}
            </span>
          </motion.div>
        )}
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ delay: 2.5, duration: 1 }}
      >
        <span className="font-sarabun text-[10px] text-white/50 tracking-[0.3em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ChevronDown size={18} className="text-white/40" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
