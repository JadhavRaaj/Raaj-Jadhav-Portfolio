import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import portfolioData from '../data/portfolio.json';

const Skills = () => {
  // Safe check to prevent crashes if JSON is missing data
  const { skills } = portfolioData || {};
  const categories = skills?.categories || [];
  const syntaxList = skills?.syntax_proficiency || [];

  const componentRef = useRef(null);

  // Helper for icon colors
  const getIconColor = (id) => {
    switch (id) {
      case 'ml': return 'bg-cyber-cyan shadow-[0_0_15px_rgba(0,240,255,0.5)]';
      case 'data': return 'bg-cyber-purple shadow-[0_0_15px_rgba(189,0,255,0.5)]';
      case 'viz': return 'bg-green-500 shadow-[0_0_15px_rgba(34,197,94,0.5)]';
      case 'devops': return 'bg-white shadow-[0_0_15px_rgba(255,255,255,0.5)]';
      case 'genai': return 'bg-orange-500 shadow-[0_0_15px_rgba(249,115,22,0.5)]';
      default: return 'bg-gray-500';
    }
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Only animate the Title with GSAP
      gsap.from(".skills-title", {
        scrollTrigger: {
          trigger: ".skills-title",
          start: "top 80%",
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
      });
      
      // NOTE: We removed the Card GSAP animation to fix the visibility bug.
      // Cards now use the CSS keyframes defined below.

    }, componentRef);

    return () => ctx.revert();
  }, []);

  // Duplicate list for the marquee
  const marqueeList = [...syntaxList, ...syntaxList, ...syntaxList, ...syntaxList];

  return (
    <section ref={componentRef} className="min-h-screen py-32 px-6 md:px-20 relative overflow-hidden bg-cyber-black">
      
      {/* FORCE ANIMATIONS WITH CSS (Fail-Safe) */}
      <style>{`
        /* 1. Marquee Animation */
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          animation: scroll 40s linear infinite;
        }
        
        /* 2. Card Entrance Animation */
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-card-entry {
          opacity: 0; /* Hidden initially */
          animation: fadeUp 0.8s ease-out forwards; /* Runs once then stays visible */
        }
      `}</style>

      {/* HEADER */}
      <div className="skills-title flex items-baseline gap-4 mb-24">
        <h2 className="text-6xl md:text-8xl font-bold text-white tracking-tighter">02.</h2>
        <span className="text-cyber-purple font-mono text-lg md:text-xl tracking-widest uppercase">
          // {skills?.title || "CAPABILITIES"}
        </span>
      </div>

      {/* DEBUG MESSAGE: If this shows up, your JSON is empty */}
      {categories.length === 0 && (
        <div className="text-red-500 font-mono text-xl border border-red-500 p-4">
          ERROR: No categories found in portfolio.json. Please check your data file.
        </div>
      )}

      {/* CARDS CONTAINER */}
      <div className="skills-container flex flex-wrap gap-8 justify-start">
        {categories.map((category, index) => (
          <div 
            key={category.id || index}
            // CSS ANIMATION: We use style={{ animationDelay }} to create the stagger effect
            style={{ animationDelay: `${index * 0.1}s` }}
            className="animate-card-entry w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.33%-1.5rem)] group bg-cyber-gray border border-white/10 p-10 rounded-lg hover:border-cyber-cyan/50 transition-colors duration-300 hover:-translate-y-1"
          >
            <div className={`w-14 h-14 rounded-sm mb-8 ${getIconColor(category.id)}`}></div>
            <h3 className="text-2xl font-bold text-white mb-6 font-mono">{category.name}</h3>
            <ul className="space-y-4">
              {category.tech.map((techItem, i) => (
                <li key={i} className="flex items-center gap-3 text-base text-cyber-text font-mono opacity-80">
                  <span className={`w-2 h-2 rounded-full ${getIconColor(category.id).split(' ')}`}></span>
                  {techItem}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* SYNTAX MARQUEE */}
      <div className="mt-40 border-t border-white/10 pt-16 overflow-hidden relative">
        <p className="font-mono text-3xl text-white font-bold uppercase tracking-tight mb-16 text-left">
          // Syntax_Proficiency
        </p>
        
        <div className="relative w-full overflow-hidden">
          <div className="absolute top-0 left-0 w-40 h-full bg-gradient-to-r from-cyber-black to-transparent z-10 pointer-events-none"></div>
          <div className="absolute top-0 right-0 w-40 h-full bg-gradient-to-l from-cyber-black to-transparent z-10 pointer-events-none"></div>

          <div className="flex w-max animate-scroll">
            {marqueeList.map((lang, index) => (
              <div 
                key={index}
                className="mr-12 px-8 py-4 bg-white/5 border border-white/10 rounded-md flex items-center gap-4 hover:bg-white/10 hover:border-cyber-cyan/50 transition-colors duration-300 cursor-default"
              >
                <span className="text-cyber-cyan font-bold text-xl">{`</>`}</span>
                <span className="text-xl font-mono text-white font-semibold tracking-wide">
                  {lang}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
};

export default Skills;