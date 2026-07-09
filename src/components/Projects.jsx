import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { projects } from '../data/portfolioData';

const ProjectModal = ({ project, onClose }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8"
      style={{ willChange: "opacity" }}
    >
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-void/90"
      />
      <motion.div 
        initial={{ scale: 0.98, y: 10, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.98, y: 10, opacity: 0 }}
        transition={{ duration: 0.15, ease: "easeOut" }}
        className="glass-panel relative w-full max-w-3xl max-h-[85vh] overflow-y-auto p-8 z-10 flex flex-col gap-6 shadow-2xl"
        style={{ willChange: "transform, opacity" }}
      >
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 font-mono text-steel hover:text-signal transition-colors focus:outline-none"
        >
          [CLOSE]
        </button>
        
        <div>
          <h2 className="font-display font-bold text-3xl text-phosphor uppercase mb-2">
            {project.title}
          </h2>
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tech.map((tech, i) => (
              <span key={i} className="font-mono text-xs text-signal/80 bg-signal/10 px-2 py-1 rounded-md border border-signal/20">
                {tech}
              </span>
            ))}
          </div>
          
          <div className="space-y-4 font-body text-steel text-sm md:text-base leading-relaxed">
            {project.detailedDescription ? (
              <ul className="list-disc list-inside space-y-3 marker:text-signal">
                {project.detailedDescription.map((desc, i) => (
                  <li key={i}>{desc}</li>
                ))}
              </ul>
            ) : (
              <p>{project.description}</p>
            )}
          </div>
        </div>
        
        <div className="flex gap-4 font-mono text-sm mt-4 pt-6 border-t border-steel/20">
          {project.live && (
            <a href={project.live} target="_blank" rel="noreferrer" className="text-signal hover:text-copper transition-colors">
              [LIVE DEMO]
            </a>
          )}
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer" className="text-steel hover:text-phosphor transition-colors">
              [SOURCE CODE]
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

const ProjectCard = ({ project, index, onOpenDetails }) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <motion.div 
      ref={ref}
      className={`glass-panel p-8 flex flex-col justify-between ${index === 0 || index === 3 ? 'md:col-span-2' : 'md:col-span-1'}`}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 50 }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.2, ease: "easeOut" }}
      whileHover={{ y: -5 }}
    >
      <div>
        <div className="flex justify-between items-start mb-6">
          <h3 className="font-display font-bold text-2xl md:text-3xl text-phosphor uppercase">
            {project.title}
          </h3>
          <div className="flex flex-col items-end gap-2 font-mono text-xs">
            <div className="flex gap-3">
              {project.live && (
                <a href={project.live} target="_blank" rel="noreferrer" className="text-signal hover:text-copper transition-colors" title="Live Demo">[LIVE]</a>
              )}
              {project.github && (
                <a href={project.github} target="_blank" rel="noreferrer" className="text-steel hover:text-phosphor transition-colors" title="Source Code">[CODE]</a>
              )}
            </div>
            <button onClick={() => onOpenDetails(project)} className="text-copper hover:text-signal transition-colors focus:outline-none">
              [DETAILS]
            </button>
          </div>
        </div>
        
        <p className="font-body text-steel text-sm md:text-base leading-relaxed mb-8">
          {project.description}
        </p>
      </div>

      <div className="flex flex-wrap gap-2 mt-auto">
        {project.tech.map((tech, i) => (
          <span key={i} className="font-mono text-xs text-signal/80 bg-signal/10 px-3 py-1 rounded-full border border-signal/20">
            {tech}
          </span>
        ))}
      </div>
    </motion.div>
  );
};

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedProject]);

  return (
    <section id="work" className="relative w-full px-8 md:px-12 py-32 max-w-7xl mx-auto z-10 pointer-events-auto">
      
      <div className="mb-16">
        <h2 className="font-display text-4xl md:text-5xl font-bold text-phosphor uppercase tracking-tight">
          Selected <span className="text-signal">Work</span>
        </h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <ProjectCard 
            key={index} 
            project={project} 
            index={index} 
            onOpenDetails={setSelectedProject} 
          />
        ))}
      </div>
      
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal 
            project={selectedProject} 
            onClose={() => setSelectedProject(null)} 
          />
        )}
      </AnimatePresence>
      
    </section>
  );
};

export default Projects;
