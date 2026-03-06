import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import portfolioData from '../data/portfolio.json';
import { Github, ArrowRight, ArrowLeft } from 'lucide-react'; 

const Projects = () => {
  const { projects } = portfolioData || {};
  const componentRef = useRef(null);
  
  // PAGINATION STATE
  const [startIndex, setStartIndex] = useState(0);
  const projectsPerPage = 3;

  // Slice the data to get the current 3 items
  const visibleProjects = projects?.items 
    ? projects.items.slice(startIndex, startIndex + projectsPerPage) 
    : [];

  // Helper for colors
  const getColorClass = (color) => {
    switch (color) {
      case 'cyan': return 'border-cyber-cyan text-cyber-cyan shadow-[0_0_10px_rgba(0,240,255,0.3)]';
      case 'purple': return 'border-cyber-purple text-cyber-purple shadow-[0_0_10px_rgba(189,0,255,0.3)]';
      case 'green': return 'border-green-500 text-green-500 shadow-[0_0_10px_rgba(34,197,94,0.3)]';
      default: return 'border-white text-white';
    }
  };

  const getHoverBorder = (color) => {
    switch (color) {
      case 'cyan': return 'hover:border-cyber-cyan/80 hover:shadow-[0_0_20px_rgba(0,240,255,0.4)]';
      case 'purple': return 'hover:border-cyber-purple/80 hover:shadow-[0_0_20px_rgba(189,0,255,0.4)]';
      case 'green': return 'hover:border-green-500/80 hover:shadow-[0_0_20px_rgba(34,197,94,0.4)]';
      default: return 'hover:border-white';
    }
  };

  // --- HANDLERS ---
  const handleNext = () => {
    if (startIndex + projectsPerPage < projects.items.length) {
      setStartIndex(startIndex + projectsPerPage);
    }
  };

  const handlePrev = () => {
    if (startIndex > 0) {
      setStartIndex(startIndex - projectsPerPage);
    }
  };

  // --- ANIMATIONS ---
  // 1. Initial Scroll Trigger
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".proj-title", {
        scrollTrigger: {
          trigger: ".proj-title",
          start: "top 85%",
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
      });
    }, componentRef);
    return () => ctx.revert();
  }, []);

  // 2. Page Switch Animation (Triggers every time startIndex changes)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".project-card", 
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: "power2.out" }
      );
    }, componentRef);
    return () => ctx.revert();
  }, [startIndex]);

  if (!projects) return null;

  return (
    <section ref={componentRef} className="min-h-screen py-32 px-6 md:px-20 bg-cyber-black relative overflow-hidden flex flex-col justify-center">
      
      {/* HEADER */}
      <div className="proj-title flex items-baseline gap-4 mb-16">
        <h2 className="text-6xl md:text-8xl font-bold text-white tracking-tighter">04.</h2>
        <span className="text-cyber-purple font-mono text-lg md:text-xl tracking-widest uppercase">
          // {projects.title}
        </span>
      </div>

      {/* GRID CONTAINER (Fixed min-height maintains layout stability) */}
      <div className="projects-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[500px] mb-12">
        {visibleProjects.map((project) => (
          <div 
            key={project.id} 
            className={`project-card group relative bg-cyber-gray border border-white/10 rounded-xl overflow-hidden transition-all duration-300 ${getHoverBorder(project.color)} hover:-translate-y-2`}
          >
            {/* IMAGE AREA */}
            <div className="h-48 overflow-hidden relative border-b border-white/5">
              <div className="absolute inset-0 bg-cyber-black/20 group-hover:bg-transparent transition-all duration-500 z-10"></div>
              <div className={`w-full h-full bg-gradient-to-br ${project.color === 'cyan' ? 'from-gray-800 to-cyan-900' : project.color === 'purple' ? 'from-gray-800 to-purple-900' : 'from-gray-800 to-green-900'}`}>
                 <div className="w-full h-full flex items-center justify-center">
                    <span className="font-mono text-white/50 text-4xl font-bold tracking-widest opacity-50 group-hover:opacity-100 transition-opacity">
                      IMG_0{project.id}
                    </span>
                 </div>
              </div>
            </div>

            {/* CONTENT AREA */}
            <div className="p-8">
              <div className="flex justify-between items-start mb-6">
                <h3 className="text-2xl font-bold text-white font-mono group-hover:text-cyber-cyan transition-colors">
                  {project.title}
                </h3>
                <a href={project.link} className="text-white/50 hover:text-white transition-colors" title="View Source">
                  <Github size={24} />
                </a>
              </div>
              <p className="text-cyber-text/80 mb-8 font-mono text-sm leading-relaxed min-h-[5rem]">
                {project.description}
              </p>
              {/* TAGS */}
              <div className="flex flex-wrap gap-3">
                {project.tech.map((tag, i) => (
                  <span 
                    key={i} 
                    className={`px-3 py-1 rounded text-xs font-bold font-mono border bg-white/5 ${getColorClass(project.color)}`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* NAVIGATION CONTROLS */}
      <div className="flex flex-col md:flex-row gap-6 justify-between items-center w-full max-w-7xl mx-auto border-t border-white/10 pt-8">
        
        {/* BUTTON: PREVIOUS */}
        <div className="w-48 flex justify-start">
          {startIndex > 0 ? (
            <button 
              onClick={handlePrev}
              className="flex items-center gap-2 px-6 py-3 border border-cyber-purple/50 text-cyber-purple rounded hover:bg-cyber-purple hover:text-white transition-all duration-300"
            >
              <ArrowLeft size={20} />
              <span className="font-mono tracking-wider text-sm">PREV BATCH</span>
            </button>
          ) : (
            <div className="w-full"></div> // Spacer to keep center alignment
          )}
        </div>

        {/* BUTTON: CENTER GITHUB LINK */}
        <a 
          href={projects.github_url || "#"} 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-8 py-4 border border-white/20 rounded hover:bg-white/5 hover:border-cyber-cyan transition-all group"
        >
          <Github size={20} className="group-hover:text-cyber-cyan transition-colors" />
          <span className="font-mono text-white tracking-wider text-sm">GITHUB PROFILE</span>
        </a>

        {/* BUTTON: NEXT */}
        <div className="w-48 flex justify-end">
          {startIndex + projectsPerPage < projects.items.length ? (
            <button 
              onClick={handleNext}
              className="flex items-center gap-2 px-6 py-3 border border-cyber-purple/50 text-cyber-purple rounded hover:bg-cyber-purple hover:text-white transition-all duration-300"
            >
              <span className="font-mono tracking-wider text-sm">NEXT BATCH</span>
              <ArrowRight size={20} />
            </button>
          ) : (
            <div className="w-full"></div> // Spacer
          )}
        </div>

      </div>

    </section>
  );
};

export default Projects;