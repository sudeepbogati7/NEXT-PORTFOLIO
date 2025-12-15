import React from 'react';
import { motion } from 'framer-motion';

const techs = [
  "React", "TypeScript", "Next.js", "Node.js", "Tailwind CSS", 
  "PostgreSQL", "Docker", "AWS", "Git", "Framer Motion", 
  "Python", "GraphQL", "Redis", "MongoDB"
];

const TechMarquee = () => {
  return (
    <div className="w-full bg-white border-y border-gray-100 py-12 overflow-hidden relative">
      <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white to-transparent z-10" />
      
      <div className="max-w-7xl mx-auto px-4 mb-4">
        <p className="text-center text-sm font-semibold text-gray-400 uppercase tracking-widest">Powering my builds</p>
      </div>

      <div className="flex relative overflow-hidden">
        <motion.div
          className="flex gap-12 items-center whitespace-nowrap px-12"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ 
            repeat: Infinity, 
            ease: "linear", 
            duration: 30 
          }}
        >
          {[...techs, ...techs].map((tech, index) => (
            <div 
              key={index} 
              className="text-2xl md:text-3xl font-bold text-gray-300 hover:text-sky-600 transition-colors cursor-default select-none flex items-center gap-2"
            >
              {/* Using a dot for visual separation */}
              <span className="text-gray-200 text-sm">•</span>
              {tech}
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default TechMarquee;