import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { education, achievements, certifications } from '../data/portfolioData';

const TimelineItem = ({ title, subtitle, date, index }) => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.5 });
  
  return (
    <div ref={ref} className="relative pl-10 mb-12 last:mb-0">
      {/* Timeline Line */}
      <div className="absolute left-3 top-2 bottom-0 w-px bg-steel/30" />
      
      {/* Glowing Dot */}
      <motion.div 
        className="absolute left-0 top-1.5 w-6 h-6 rounded-full bg-void border-2 border-signal flex items-center justify-center glow-cyan z-10"
        initial={{ scale: 0 }}
        animate={{ scale: inView ? 1 : 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 20, delay: index * 0.2 }}
      >
        <div className="w-2 h-2 rounded-full bg-signal" />
      </motion.div>

      {/* Content */}
      <motion.div
        className="glass-panel p-6 w-full"
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: inView ? 1 : 0, x: inView ? 0 : -30 }}
        transition={{ duration: 0.5, delay: index * 0.2 + 0.1 }}
      >
        {date && <span className="font-mono text-xs text-copper mb-2 block">{date}</span>}
        <h4 className="font-display font-semibold text-lg text-phosphor mb-1">{title}</h4>
        <p className="font-body text-steel text-sm leading-relaxed">{subtitle}</p>
      </motion.div>
    </div>
  );
};

const Records = () => {
  return (
    <section id="records" className="relative w-full px-8 md:px-12 py-24 max-w-7xl mx-auto z-10 pointer-events-auto">
      
      <div className="mb-16 text-center">
        <h2 className="font-display text-4xl md:text-5xl font-bold text-phosphor uppercase tracking-tight">
          System <span className="text-signal">Records</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        
        {/* Left Column: Education & Certs */}
        <div>
          <h3 className="font-mono text-xl text-phosphor mb-10 border-b border-steel/20 pb-4">
            [ Education & Certifications ]
          </h3>
          <div className="relative">
            {education.map((edu, index) => (
              <TimelineItem 
                key={`edu-${index}`} 
                title={edu.degree} 
                subtitle={`${edu.institution} • ${edu.score}`} 
                date={edu.duration} 
                index={index} 
              />
            ))}
            {certifications.map((cert, index) => (
              <TimelineItem 
                key={`cert-${index}`} 
                title={cert} 
                subtitle="Online Certification" 
                index={index + education.length} 
              />
            ))}
          </div>
        </div>

        {/* Right Column: Achievements */}
        <div>
          <h3 className="font-mono text-xl text-phosphor mb-10 border-b border-steel/20 pb-4">
            [ Performance Logs ]
          </h3>
          <div className="relative">
            {achievements.map((ach, index) => (
              <TimelineItem 
                key={`ach-${index}`} 
                title={ach.title} 
                subtitle={ach.description} 
                index={index} 
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Records;
