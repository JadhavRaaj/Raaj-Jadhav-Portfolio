import React, { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Import Components
import Navbar from './components/Navbar'; // <--- NEW IMPORT
import Hero from './components/Hero';
import Skills from './components/Skills';
import VideoReveal from './components/VideoReveal';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      smooth: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(lenis.raf);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="bg-cyber-black min-h-screen text-cyber-text selection:bg-cyber-cyan selection:text-black">
      
      {/* 1. Add the Navbar at the very top */}
      <Navbar />

      <div className="fixed inset-0 z-0 opacity-5 pointer-events-none bg-noise"></div>
      
      <main className="relative z-10">
        
        {/* 2. Add IDs to sections so the Navbar knows where to go */}
        <div id="hero">
          <Hero />
        </div>

        {/* <VideoReveal /> Placeholder for next step */}

        <div id="skills">
          <Skills />
        </div>



        <div id="projects">
          <Projects />
        </div>

        <div id="contact">
          <Contact />
        </div>

      </main>
    </div>
  );
}

export default App;