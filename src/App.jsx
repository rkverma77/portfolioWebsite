import React, { useState } from 'react';
import BootSequence from './components/BootSequence';
import Background3D from './components/Background3D';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Stack from './components/Stack';
import CodingProfiles from './components/CodingProfiles';
import Records from './components/Records';
import Contact from './components/Contact';
import { ThemeProvider } from './context/ThemeContext';

function App() {
  const [bootComplete, setBootComplete] = useState(false);

  return (
    <ThemeProvider>
      <div className="relative min-h-screen text-phosphor overflow-x-hidden selection:bg-signal selection:text-void font-body">
        <BootSequence onComplete={() => setBootComplete(true)} />
      
      {bootComplete && (
        <>
          <Background3D />
          <Navbar />
          <Hero />
          <About />
          <Projects />
          <Stack />
          <CodingProfiles />
          <Records />
          <Contact />
        </>
      )}
      </div>
    </ThemeProvider>
  );
}

export default App;
