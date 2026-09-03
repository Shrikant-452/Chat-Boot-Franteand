import React from 'react';
import { motion } from 'framer-motion';

const techs = [
  "AWS Certified", "Docker", "Apple Developer", "Google Play", "PostgreSQL", "Next.js"
];

const TechTicker = () => {
  return (
    <div className="w-full bg-white border-y border-slate-200 py-6 overflow-hidden relative z-10">
      
      {/* Fading Edges for Light Mode */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

      <div className="flex overflow-hidden relative">
        <motion.div
          animate={{ x: [0, -900] }} // Adjust based on width of text
          transition={{
            repeat: Infinity,
            duration: 30,
            ease: "linear",
          }}
          className="flex whitespace-nowrap gap-20 px-10 items-center"
        >
          {/* Duplicate for infinite effect */}
          {[...techs, ...techs, ...techs].map((tech, index) => (
            <div key={index} className="flex items-center">
              <span className="text-xl font-bold text-slate-400 uppercase tracking-widest hover:text-slate-600 transition-colors duration-300">
                {tech}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default TechTicker;
