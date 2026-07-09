import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { skills } from '../data/portfolioData';
import { 
  SiCplusplus, SiC, SiPython, SiJavascript, SiReact, SiNextdotjs, 
  SiTailwindcss, SiBootstrap, SiHtml5, SiCss, SiNodedotjs, 
  SiExpress, SiMongodb, SiPostgresql, SiMysql, SiGithub, SiLinux, SiSocketdotio 
} from 'react-icons/si';
import { FaDatabase } from 'react-icons/fa';

const iconMap = {
  "C++": SiCplusplus,
  "C": SiC,
  "Python": SiPython,
  "JavaScript": SiJavascript,
  "SQL": FaDatabase,
  "React.js": SiReact,
  "Next.js": SiNextdotjs,
  "Tailwind CSS": SiTailwindcss,
  "Bootstrap": SiBootstrap,
  "HTML": SiHtml5,
  "CSS": SiCss,
  "Node.js": SiNodedotjs,
  "Express.js": SiExpress,
  "WebSocket": SiSocketdotio,
  "MongoDB": SiMongodb,
  "PostgreSQL": SiPostgresql,
  "MySQL": SiMysql,
  "Git/GitHub": SiGithub,
  "Linux": SiLinux
};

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

      <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 w-full">
          {categories.map((category, idx) => (
            <motion.div 
              key={idx}
              className="glass-panel p-6 flex flex-col h-full"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 30 }}
              transition={{ duration: 0.5, delay: idx * 0.15, ease: "easeOut" }}
              whileHover={{ y: -5 }}
            >
              <h4 className="font-mono text-sm text-signal mb-6 uppercase border-b border-steel/20 pb-2">
                {category}
              </h4>
              <div className="flex flex-wrap gap-3">
                {skills.filter(s => s.category === category).map((skill, i) => {
                  const IconComponent = iconMap[skill.name];
                  return (
                    <span key={i} className="font-mono text-xs text-phosphor bg-white/5 px-3 py-2 rounded-md border border-white/10 hover:border-signal/50 hover:text-signal transition-colors cursor-default flex items-center gap-2">
                      {IconComponent && <IconComponent size={14} />}
                      {skill.name}
                    </span>
                  );
                })}
              </div>
            </motion.div>
          ))}
      </div>
    </section>
  );
};

export default Stack;
