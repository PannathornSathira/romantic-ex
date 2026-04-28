import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { differenceInYears, differenceInMonths, differenceInDays, differenceInHours, addYears, addMonths, addDays } from 'date-fns';
import { CONFIG } from '../config';

const TimeTogether = () => {
  const startDate = new Date(CONFIG.TIME_TOGETHER.startDate.year, CONFIG.TIME_TOGETHER.startDate.month - 1, CONFIG.TIME_TOGETHER.startDate.day);
  
  const [time, setTime] = useState({ years: 0, months: 0, days: 0, hours: 0 });

  useEffect(() => {
    const calculateTime = () => {
      const now = new Date();
      
      const years = differenceInYears(now, startDate);
      const dateAfterYears = addYears(startDate, years);
      
      const months = differenceInMonths(now, dateAfterYears);
      const dateAfterMonths = addMonths(dateAfterYears, months);
      
      const days = differenceInDays(now, dateAfterMonths);
      const dateAfterDays = addDays(dateAfterMonths, days);
      
      const hours = differenceInHours(now, dateAfterDays);
      
      setTime({ years, months, days, hours });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000 * 60 * 60); // Update every hour
    return () => clearInterval(interval);
  }, []);

  const cards = [
    { label: 'ปี', value: time.years },
    { label: 'เดือน', value: time.months },
    { label: 'วัน', value: time.days },
    { label: 'ชั่วโมง', value: time.hours },
  ];

  return (
    <section className="py-24 px-4 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <h2 className="font-playfair text-3xl md:text-5xl text-gray-800 mb-4">
          {CONFIG.TIME_TOGETHER.title}
        </h2>
        <div className="w-24 h-[1px] bg-accent-gold mx-auto"></div>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
        {cards.map((card, index) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-white rounded-xl shadow-sm border border-accent-gold/30 p-6 md:p-8 text-center hover:shadow-md transition-shadow duration-300"
          >
            <div className="font-playfair text-4xl md:text-6xl text-accent-gold mb-2 font-medium">
              {card.value}
            </div>
            <div className="font-sarabun text-gray-500 tracking-wider">
              {card.label}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default TimeTogether;
