import React from 'react';
import { motion } from 'framer-motion';
import { personalDetails } from '../data/portfolioData';
import { SiGithub, SiCodeforces, SiLeetcode, SiCodechef } from 'react-icons/si';
import { FaLinkedin } from 'react-icons/fa';
import { ReactTyped } from 'react-typed';

const Hero = () => {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center p-8 md:p-12 z-10 pointer-events-none">
      
      <div className="w-full max-w-7xl mx-auto flex flex-col items-center justify-center gap-6 pointer-events-auto mt-20">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
          className="text-center"
        >
          <h2 className="font-mono text-sm md:text-base text-signal tracking-[0.3em] uppercase mb-4 glow-cyan bg-graphite/20 px-6 py-2 rounded-full inline-block backdrop-blur-md border border-signal/20">
            <ReactTyped
              strings={[
                "Competitive Coder",
                "Backend Engineer"
              ]}
              typeSpeed={50}
              backSpeed={30}
              loop
            />
          </h2>
          <h1 className="font-display text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter text-phosphor uppercase">
            <span className="text-signal">{personalDetails.name.split(' ')[0]}</span> {personalDetails.name.split(' ').slice(1).join(' ')}
          </h1>
        </motion.div>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-6 max-w-2xl text-center font-body text-steel text-base md:text-lg leading-relaxed"
        >
          I engineer scalable web applications and precise UI experiences, merging robust backend architecture with meticulous frontend design.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mt-12 flex gap-6 font-mono text-sm"
        >
          <a 
            href="#work" 
            className="glass-pill px-8 py-4 text-phosphor hover:text-void hover:bg-signal transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-signal hover:shadow-[0_0_20px_-5px_rgba(79,216,232,0.8)]"
          >
            VIEW PROJECTS
          </a>
        </motion.div>

        {/* Social Icons */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="mt-8 flex gap-6 text-steel"
        >
          <a href={personalDetails.socials.github} target="_blank" rel="noreferrer" className="hover:text-phosphor hover:scale-110 transition-all duration-300" title="GitHub">
            <SiGithub size={24} />
          </a>
          <a href={personalDetails.socials.linkedin} target="_blank" rel="noreferrer" className="hover:text-signal hover:scale-110 transition-all duration-300" title="LinkedIn">
            <FaLinkedin size={24} />
          </a>
          <a href={personalDetails.socials.leetcode} target="_blank" rel="noreferrer" className="hover:text-[#FFA116] hover:scale-110 transition-all duration-300" title="LeetCode">
            <SiLeetcode size={24} />
          </a>
          <a href={personalDetails.socials.codeforces} target="_blank" rel="noreferrer" className="hover:text-[#1F8ACB] hover:scale-110 transition-all duration-300" title="Codeforces">
            <SiCodeforces size={24} />
          </a>
          <a href={personalDetails.socials.codechef} target="_blank" rel="noreferrer" className="hover:text-[#5B4638] dark:hover:text-[#FFF] hover:scale-110 transition-all duration-300" title="CodeChef">
            <SiCodechef size={24} />
          </a>
        </motion.div>
      </div>

    </section>
  );
};

export default Hero;
