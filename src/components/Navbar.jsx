import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon } from 'lucide-react';

const Navbar = () => {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <motion.nav 
      className="fixed top-6 left-0 right-0 mx-auto w-[90%] md:w-[600px] z-50 pointer-events-auto"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut", delay: 1 }}
    >
      <div className="flex justify-between items-center px-8 py-4 glass-pill font-mono text-xs text-phosphor">
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-signal animate-pulse glow-cyan" />
          <span className="tracking-widest">SYS.ACTIVE</span>
        </div>
        
        <div className="flex items-center gap-3 sm:gap-6">
          <a href="#about" className="hidden sm:block hover:text-signal transition-colors focus:outline-none">ABOUT</a>
          <a href="#work" className="hidden sm:block hover:text-signal transition-colors focus:outline-none">WORK</a>
          <a href="#stack" className="hidden sm:block hover:text-signal transition-colors focus:outline-none">STACK</a>
          <a href="#contact" className="hidden sm:block hover:text-signal transition-colors focus:outline-none">CONTACT</a>
          
          <button 
            onClick={toggleTheme}
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-steel/20 transition-colors focus:outline-none text-phosphor"
            aria-label="Toggle Theme"
          >
            {isDarkMode ? <Sun size={14} /> : <Moon size={14} />}
          </button>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
