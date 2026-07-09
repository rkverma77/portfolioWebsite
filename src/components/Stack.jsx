import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { personalDetails, skills } from '../data/portfolioData';

const Stack = () => {
  const categories = [...new Set(skills.map(s => s.category))];
  
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  
  return (
    <section id="stack" className="relative w-full px-8 md:px-12 py-24 max-w-7xl mx-auto z-10 pointer-events-auto">
      
      <div className="mb-16 text-right">
        <h2 className="font-display text-4xl md:text-5xl font-bold text-phosphor uppercase tracking-tight">
          System <span className="text-copper">Capabilities</span>
        </h2>
      </div>

      <div ref={ref} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* About Column */}
        <motion.div 
          className="lg:col-span-1 glass-panel p-8"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: inView ? 1 : 0, x: inView ? 0 : -50 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="font-mono text-sm text-copper mb-6 uppercase">
            [ Operator Profile ]
          </div>
          <p className="font-body text-steel text-base leading-relaxed mb-4">
            {personalDetails.about}
          </p>
          <p className="font-body text-steel text-base leading-relaxed">
            I engineer scalable web applications and precise UI experiences, merging robust backend architecture with meticulous frontend design. My focus is on writing clean, efficient code that directly solves complex engineering problems.
          </p>
        </motion.div>

        {/* Stack Grid */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map((category, idx) => (
            <motion.div 
              key={idx}
              className="glass-panel p-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 30 }}
              transition={{ duration: 0.5, delay: idx * 0.15, ease: "easeOut" }}
              whileHover={{ y: -5 }}
            >
              <h4 className="font-mono text-sm text-signal mb-6 uppercase border-b border-steel/20 pb-2">
                {category}
              </h4>
              <div className="flex flex-wrap gap-2">
                {skills.filter(s => s.category === category).map((skill, i) => (
                  <span key={i} className="font-mono text-xs text-phosphor bg-white/5 px-3 py-1.5 rounded-md border border-white/10 hover:border-signal/50 hover:text-signal transition-colors cursor-default">
                    {skill.name}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Stack;
