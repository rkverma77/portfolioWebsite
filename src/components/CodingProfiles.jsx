import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { SiLeetcode, SiCodeforces, SiCodechef } from 'react-icons/si';
import { personalDetails } from '../data/portfolioData';

const profiles = [
  {
    platform: "LeetCode",
    title: "Knight",
    rating: "1956",
    color: "#FFA116", // Leetcode Orange
    icon: SiLeetcode,
    url: personalDetails.socials.leetcode,
    glowClass: "hover:shadow-[0_0_30px_-5px_rgba(255,161,22,0.6)]"
  },
  {
    platform: "Codeforces",
    title: "Specialist",
    rating: "1533",
    color: "#03A89E", // Codeforces Cyan (Specialist color)
    icon: SiCodeforces,
    url: personalDetails.socials.codeforces,
    glowClass: "hover:shadow-[0_0_30px_-5px_rgba(3,168,158,0.6)]"
  },
  {
    platform: "CodeChef",
    title: "4-Star",
    rating: "1818",
    color: "#8B5A2B", // Codechef Brown
    icon: SiCodechef,
    url: personalDetails.socials.codechef,
    glowClass: "hover:shadow-[0_0_30px_-5px_rgba(139,90,43,0.6)]"
  }
];

const CodingProfiles = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="coding-profiles" className="relative w-full px-8 md:px-12 py-24 max-w-7xl mx-auto z-10 pointer-events-auto border-t border-steel/20 mt-12">
      
      <div className="mb-16 text-center">
        <h2 className="font-display text-4xl md:text-5xl font-bold text-phosphor uppercase tracking-tight">
          Algorithmic <span className="text-signal">Profiles</span>
        </h2>
        <p className="font-mono text-steel mt-4 text-sm tracking-widest uppercase">
          [ Competitive Programming ]
        </p>
      </div>

      <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {profiles.map((profile, idx) => (
          <a 
            key={idx}
            href={profile.url}
            target="_blank"
            rel="noreferrer"
            className={`block outline-none focus:ring-2 focus:ring-signal rounded-3xl ${profile.glowClass} transition-shadow duration-500`}
          >
            <motion.div 
              className="glass-panel p-8 h-full relative overflow-hidden group cursor-pointer border border-steel/20 hover:border-white/10 transition-colors"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 30 }}
              transition={{ duration: 0.6, delay: idx * 0.2, ease: "easeOut" }}
              whileHover={{ y: -10 }}
            >
              {/* Background Glow */}
              <div 
                className="absolute -top-16 -right-16 w-32 h-32 rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"
                style={{ backgroundColor: profile.color }}
              />

              <div className="flex justify-between items-start mb-12">
                <div 
                  className="w-14 h-14 rounded-2xl flex items-center justify-center bg-void/50 border border-white/5 backdrop-blur-md relative z-10"
                  style={{ color: profile.color }}
                >
                  <profile.icon size={28} />
                </div>
                <div className="font-mono text-xs text-steel flex items-center gap-2 group-hover:text-phosphor transition-colors relative z-10">
                  VIEW_PROFILE <span className="text-lg leading-none transition-transform group-hover:translate-x-1">→</span>
                </div>
              </div>

              <div className="relative z-10">
                <div className="font-mono text-xs text-steel mb-2 tracking-wider uppercase">{profile.platform}</div>
                <h3 className="font-display text-3xl font-bold text-phosphor mb-4 transition-colors">
                  {profile.title}
                </h3>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm text-steel">MAX RATING:</span>
                  <span 
                    className="font-mono text-lg font-bold px-3 py-1 rounded-md bg-void/80 border border-white/10 shadow-inner"
                    style={{ color: profile.color }}
                  >
                    {profile.rating}
                  </span>
                </div>
              </div>

              {/* Status Indicator */}
              <div className="absolute bottom-0 left-0 w-full h-1 opacity-50 group-hover:opacity-100 transition-opacity duration-500" style={{ backgroundColor: profile.color }} />
            </motion.div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default CodingProfiles;
