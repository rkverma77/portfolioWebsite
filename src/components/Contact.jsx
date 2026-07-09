import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { personalDetails } from '../data/portfolioData';

const Contact = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section id="contact" className="relative w-full px-8 md:px-12 py-32 max-w-7xl mx-auto z-10 pointer-events-auto border-t border-steel/20 mt-12">
      
      <div ref={ref} className="flex flex-col md:flex-row justify-between items-start md:items-end gap-16">
        
        <motion.div 
          className="flex flex-col gap-6 max-w-lg"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 30 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="font-display font-bold text-5xl md:text-6xl text-phosphor uppercase tracking-tight">
            Let's <span className="text-signal">Connect</span>
          </h2>
          <p className="font-body text-steel text-base md:text-lg leading-relaxed">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
          </p>
        </motion.div>

        <motion.div 
          className="flex flex-col gap-4 font-mono w-full md:w-auto"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: inView ? 1 : 0, x: inView ? 0 : 50 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
          <a 
            href={`mailto:${personalDetails.email}`} 
            className="glass-panel px-6 py-4 flex justify-between items-center w-full md:w-80 text-phosphor hover:bg-signal/10 hover:border-signal/50 hover:text-signal transition-all duration-300"
          >
            <span>[ EMAIL ]</span>
            <span className="text-steel">Send Message</span>
          </a>
          <a 
            href={personalDetails.socials.github} 
            target="_blank"
            rel="noreferrer"
            className="glass-panel px-6 py-4 flex justify-between items-center w-full md:w-80 text-phosphor hover:bg-copper/10 hover:border-copper/50 hover:text-copper transition-all duration-300"
          >
            <span>[ GITHUB ]</span>
            <span className="text-steel">@rkverma77</span>
          </a>
          <a 
            href={personalDetails.socials.linkedin} 
            target="_blank"
            rel="noreferrer"
            className="glass-panel px-6 py-4 flex justify-between items-center w-full md:w-80 text-phosphor hover:bg-copper/10 hover:border-copper/50 hover:text-copper transition-all duration-300"
          >
            <span>[ LINKEDIN ]</span>
            <span className="text-steel">/roshan-verma</span>
          </a>
        </motion.div>

      </div>
      
      <motion.div 
        className="mt-32 pt-8 flex justify-between font-mono text-xs text-steel opacity-60 border-t border-steel/10"
        initial={{ opacity: 0 }}
        animate={{ opacity: inView ? 1 : 0 }}
        transition={{ duration: 1, delay: 0.6 }}
      >
        <div>
          SYS.UPTIME // 99.9%
        </div>
        <div>
          © {new Date().getFullYear()} ROSHAN KUMAR VERMA.
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
