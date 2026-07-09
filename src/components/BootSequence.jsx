import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const BootSequence = ({ onComplete }) => {
  const [logs, setLogs] = useState([]);
  const [isBooting, setIsBooting] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    
    if (mediaQuery.matches) {
      setIsBooting(false);
      onComplete();
      return;
    }

    const sequence = [
      { text: '> initializing renderer...', delay: 200 },
      { text: '> compiling shaders...', delay: 500 },
      { text: '> linking telemetry nodes...', delay: 800 },
      { text: '> SYSTEM ONLINE', delay: 1200 }
    ];

    let timeouts = [];

    sequence.forEach((item, index) => {
      const timeout = setTimeout(() => {
        setLogs(prev => [...prev, item.text]);
        if (index === sequence.length - 1) {
          setTimeout(() => {
            setIsBooting(false);
            onComplete();
          }, 400); // Small pause before fading out
        }
      }, item.delay);
      timeouts.push(timeout);
    });

    return () => {
      timeouts.forEach(clearTimeout);
    };
  }, [onComplete]);

  if (!isBooting || prefersReducedMotion) return null;

  return (
    <AnimatePresence>
      {isBooting && (
        <motion.div 
          className="fixed inset-0 z-[9999] bg-void flex flex-col justify-end p-8 md:p-16 font-mono text-sm md:text-base text-steel"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="max-w-3xl flex flex-col gap-2">
            {logs.map((log, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className={i === logs.length - 1 ? 'text-signal font-medium' : ''}
              >
                {log}
              </motion.div>
            ))}
            <motion.div 
              animate={{ opacity: [1, 0] }} 
              transition={{ repeat: Infinity, duration: 0.8 }}
              className="w-3 h-5 bg-signal inline-block mt-2"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default BootSequence;
