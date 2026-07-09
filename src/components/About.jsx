import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { personalDetails, education } from '../data/portfolioData';

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="about" className="relative w-full px-8 md:px-12 py-32 max-w-7xl mx-auto z-10 pointer-events-auto">
      
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 50 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{ duration: 0.8 }}
        className="mb-16"
      >
        <h2 className="font-mono text-sm md:text-base text-signal tracking-[0.3em] uppercase mb-4 glow-cyan bg-graphite/20 px-6 py-2 rounded-full inline-block backdrop-blur-md border border-signal/20">
          // SYS_PROFILE
        </h2>
        <h3 className="font-display text-5xl md:text-7xl font-bold text-phosphor uppercase tracking-tight">
          About <span className="text-steel">Entity</span>
        </h3>
      </motion.div>

      <div className="w-full flex justify-center">
        {/* About Text */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glass-panel p-8 md:p-12 flex flex-col justify-center gap-6 max-w-4xl w-full"
        >
          <div className="w-12 h-1 bg-signal opacity-50"></div>
          <p className="font-body text-steel text-lg leading-relaxed">
            {personalDetails.about}
          </p>
          <div className="flex flex-col sm:flex-row gap-8 mt-4 font-mono text-sm border-t border-steel/20 pt-8">
            <div className="flex gap-4 items-center">
              <span className="text-signal opacity-70">LOCATION:</span>
              <span className="text-phosphor">{personalDetails.location}</span>
            </div>
            <div className="flex gap-4 items-center">
              <span className="text-signal opacity-70">EMAIL:</span>
              <span className="text-phosphor">{personalDetails.email}</span>
            </div>
          </div>
        </motion.div>
      </div>
      
    </section>
  );
};

export default About;
