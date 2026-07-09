import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { personalDetails } from '../data/portfolioData';
import { SiGithub, SiCodeforces, SiLeetcode, SiCodechef } from 'react-icons/si';
import { FaLinkedin } from 'react-icons/fa';
import { FiDownload } from 'react-icons/fi';
import { ReactTyped } from 'react-typed';
import TerminalHUD from './TerminalHUD';

const Hero = () => {
  const [resumeExists, setResumeExists] = useState(false);
  const [showError, setShowError] = useState(false);

  useEffect(() => {
    // Check if the resume file actually exists on the server to prevent downloading HTML fallbacks
    fetch('/resume.pdf', { method: 'HEAD' })
      .then(res => {
        const contentType = res.headers.get('content-type');
        // Vite returns text/html for 404s in SPA mode, so we must check if it's actually a PDF
        if (res.ok && contentType && contentType.includes('application/pdf')) {
          setResumeExists(true);
        } else {
          setResumeExists(false);
        }
      })
      .catch(() => setResumeExists(false));
  }, []);

  return (
    <section className="relative w-full min-h-screen flex items-center p-8 md:p-12 z-10 pointer-events-none">
      
      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center pointer-events-auto mt-20">
        
        {/* Left Column: Typography & CTA */}
        <div className="flex flex-col items-start justify-center gap-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
            className="text-left w-full"
          >
          <h2 className="font-mono text-sm md:text-base text-signal tracking-[0.3em] uppercase mb-8 glow-cyan bg-graphite/20 px-6 py-2 rounded-full inline-block backdrop-blur-md border border-signal/20">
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
          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-phosphor uppercase">
            <span className="text-signal opacity-70 mr-4 font-light">{'>'}</span>
            <span className="text-signal">{personalDetails.name.split(' ')[0]}</span>{' '}
            <span>{personalDetails.name.split(' ').slice(1).join(' ')}</span>
            <span className="animate-pulse ml-2 text-signal opacity-80">_</span>
          </h1>
        </motion.div>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="max-w-2xl text-left font-body text-steel text-base md:text-lg lg:text-xl leading-relaxed mt-2"
        >
          I engineer scalable web applications and precise UI experiences, merging robust backend architecture with meticulous frontend design.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="flex flex-col sm:flex-row items-start sm:items-center gap-8 mt-6 font-mono text-sm"
        >
          <a 
            href="#work" 
            className="glass-pill px-8 py-4 text-phosphor hover:text-void hover:bg-signal transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-signal hover:shadow-[0_0_20px_-5px_rgba(79,216,232,0.8)] tracking-wider"
          >
            VIEW PROJECTS
          </a>

          <div className="relative flex flex-col items-start">
            <a 
              href={resumeExists ? "/resume.pdf" : "#"} 
              download={resumeExists ? true : undefined}
              onClick={(e) => {
                if (!resumeExists) {
                  e.preventDefault();
                  setShowError(true);
                  setTimeout(() => setShowError(false), 3000);
                }
              }}
              className={`glass-pill px-8 py-4 text-phosphor hover:text-void transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-signal tracking-wider flex items-center gap-2 ${resumeExists ? 'hover:bg-signal hover:shadow-[0_0_20px_-5px_rgba(79,216,232,0.8)]' : 'opacity-80 hover:bg-gray-500/50 cursor-not-allowed'}`}
            >
              <FiDownload size={16} />
              RESUME
            </a>
            
            <AnimatePresence>
              {showError && (
                <motion.div 
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="absolute -bottom-8 left-0 text-xs text-[#EA580C] font-mono tracking-widest whitespace-nowrap bg-void/90 px-3 py-1 border border-[#EA580C]/30 rounded-md shadow-lg"
                >
                  [ERROR] RESUME FILE NOT FOUND
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Social Icons mapped beside the button */}
          <div className="flex gap-6 text-steel">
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
          </div>
          </motion.div>
        </div>

        {/* Right Column: Terminal HUD */}
        <div className="flex w-full h-full justify-center lg:justify-end items-center mt-12 lg:mt-0">
          <TerminalHUD />
        </div>
        
      </div>

    </section>
  );
};

export default Hero;
