import React from 'react';
import { motion } from 'framer-motion';
import { ReactTyped } from 'react-typed';

const TerminalHUD = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 1 }}
      className="glass-panel w-full max-w-md p-6 font-mono text-xs md:text-sm text-steel flex flex-col gap-2 shadow-2xl overflow-hidden relative"
    >
      {/* Terminal Header */}
      <div className="flex gap-2 items-center mb-4 border-b border-steel/20 pb-4">
        <div className="w-3 h-3 rounded-full bg-void/50 border border-steel/30"></div>
        <div className="w-3 h-3 rounded-full bg-void/50 border border-steel/30"></div>
        <div className="w-3 h-3 rounded-full bg-void/50 border border-steel/30"></div>
        <span className="ml-auto text-[10px] uppercase opacity-50 tracking-widest">sys_log</span>
      </div>

      {/* Terminal Output */}
      <div className="flex flex-col gap-3">
        <div className="flex gap-3">
          <span className="text-signal/50 opacity-70">{'>'}</span>
          <span>INIT MISSION_CONSOLE v2.0... <span className="text-signal">[OK]</span></span>
        </div>
        <div className="flex gap-3">
          <span className="text-signal/50 opacity-70">{'>'}</span>
          <span>ESTABLISHING SECURE CONNECTION... <span className="text-signal">[OK]</span></span>
        </div>
        <div className="flex gap-3">
          <span className="text-signal/50 opacity-70">{'>'}</span>
          <span>SYSTEM STATUS: <span className="text-signal">ONLINE</span>.</span>
        </div>
        <div className="flex gap-3 mt-4">
          <span className="text-signal/50 opacity-70">{'>'}</span>
          <span className="text-signal">
            <ReactTyped
              strings={[
                "Executing SQL optimization scripts...",
                "Running Jest test suites... [142/142 PASSED]",
                "Deploying Docker containers to AWS...",
                "Optimizing React DOM render cycles...",
                "git commit -m 'Fixed all the bugs'",
                "Compiling C++ algorithmic solutions...",
                "Routing traffic to edge network...",
                "WebSocket bi-directional link established."
              ]}
              typeSpeed={40}
              backSpeed={20}
              backDelay={2500}
              loop
            />
          </span>
        </div>
      </div>

      {/* Decorative Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-void/10 pointer-events-none" />
    </motion.div>
  );
};

export default TerminalHUD;
