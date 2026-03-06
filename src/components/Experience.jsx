import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import portfolioData from '../data/portfolio.json';

const Experience = () => {
  const { experience } = portfolioData;
  const componentRef = useRef(null);
  
  // Track which job is active for data display
  const [activeJob, setActiveJob] = useState(experience.jobs);
  
  // Track the vertical position for the sliding terminal
  const [terminalOffset, setTerminalOffset] = useState(0);
  
  // Array of refs to get the height/position of each job card
  const jobRefs = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      
      // 1. Title Animation
      gsap.from(".exp-title", {
        scrollTrigger: {
          trigger: ".exp-title",
          start: "top 80%",
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
      });

      // 2. Timeline Line Growth
      gsap.fromTo(".timeline-line", 
        { height: "0%" },
        {
          scrollTrigger: {
            trigger: ".experience-list",
            start: "top 70%",
            end: "bottom 70%",
            scrub: 1,
          },
          height: "100%",
          ease: "none"
        }
      );

      // 3. Highlight Items & Move Terminal
      jobRefs.current.forEach((jobItem, index) => {
        if (!jobItem) return;

        gsap.fromTo(jobItem, 
          { opacity: 0.3, x: -20 },
          {
            scrollTrigger: {
              trigger: jobItem,
              start: "top 60%", // Trigger when the job hits the visual "sweet spot"
              end: "top 20%",
              onEnter: () => {
                setActiveJob(experience.jobs[index]);
                // CALCULATE OFFSET: Move terminal to align with this job
                setTerminalOffset(jobItem.offsetTop); 
              },
              onEnterBack: () => {
                setActiveJob(experience.jobs[index]);
                setTerminalOffset(jobItem.offsetTop);
              },
              scrub: 0.5,
            },
            opacity: 1,
            x: 0,
            ease: "power2.out"
          }
        );
      });

    }, componentRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={componentRef} className="min-h-screen py-32 px-6 md:px-20 relative overflow-hidden bg-cyber-black">
      
      {/* SECTION HEADER */}
      <div className="exp-title flex items-baseline gap-4 mb-24">
        <h2 className="text-6xl md:text-8xl font-bold text-white tracking-tighter">03.</h2>
        <span className="text-cyber-purple font-mono text-lg md:text-xl tracking-widest uppercase">
          // {experience.title}
        </span>
      </div>

      {/* MAIN LAYOUT: Grid splitting Timeline (Left) and Terminal (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 relative">
        
        {/* LEFT COL: TIMELINE */}
        <div className="experience-list relative border-l border-white/10 pl-8 md:pl-16 pb-20">
          
          {/* Animated Line */}
          <div className="timeline-line absolute left-0 top-0 w-1 bg-gradient-to-b from-cyber-cyan to-cyber-purple h-0 shadow-[0_0_15px_rgba(0,240,255,0.5)] rounded-full"></div>

          {experience.jobs.map((job, index) => (
            <div 
              key={job.id} 
              // Ref attachment to track position
              ref={el => jobRefs.current[index] = el}
              className="experience-item relative group mb-32 last:mb-0" // mb-32 creates the gap
            >
              
              {/* Dot */}
              <div className={`absolute -left-[37px] md:-left-[69px] top-2 w-5 h-5 rounded-full border-4 border-cyber-black ${job.color === 'text-cyber-cyan' ? 'bg-cyber-cyan shadow-[0_0_10px_#00f0ff]' : job.color === 'text-cyber-purple' ? 'bg-cyber-purple shadow-[0_0_10px_#bd00ff]' : 'bg-gray-600'} transition-all duration-300 group-hover:scale-125`}></div>

              {/* Job Details */}
              <div className="flex flex-col gap-2">
                <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-4">
                  <h3 className={`text-3xl font-bold ${job.color} tracking-tight`}>
                    {job.role}
                  </h3>
                  <span className="text-cyber-text/60 font-mono text-sm">
                    @ {job.company}
                  </span>
                </div>
                
                <div className="inline-block px-3 py-1 bg-white/5 w-fit rounded border border-white/10 text-xs font-mono text-white/70 mb-4">
                  {job.period}
                </div>

                <p className="text-lg text-cyber-text/80 leading-relaxed font-mono">
                  {job.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* RIGHT COL: SLIDING TERMINAL */}
        {/* We use a relative container so the absolute terminal can move inside it */}
        <div className="hidden lg:block relative">
          
          {/* 
            THE TERMINAL
            - Position: Absolute
            - Transform: Moves it down to 'terminalOffset'
            - Transition: Creates the "graceful slide"
          */}
          <div 
            className="absolute top-0 right-0 w-full transition-transform duration-700 ease-in-out"
            style={{ transform: `translateY(${terminalOffset}px)` }}
          >
            
            <div className="bg-black/80 backdrop-blur-sm border border-white/10 rounded-lg p-6 font-mono text-sm shadow-2xl relative overflow-hidden min-h-[200px]">
              
              {/* Window Header */}
              <div className="flex justify-between items-center mb-6 border-b border-white/10 pb-2">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                </div>
                <div className="text-white/30 text-xs uppercase tracking-widest">
                  sys_monitor.log
                </div>
              </div>

              {/* Live Text Output */}
              <div key={activeJob.id} className="space-y-3">
                
                {activeJob.technical_log && activeJob.technical_log.map((logLine, index) => (
                  <div 
                    key={index} 
                    className="opacity-0 animate-type"
                    style={{ animationDelay: `${index * 0.15}s`, animationFillMode: 'forwards' }}
                  >
                    <span className={`${activeJob.color === 'text-cyber-purple' ? 'text-cyber-purple' : 'text-cyber-cyan'}`}>
                      {logLine.includes(':') ? logLine.split(':') + ':' : '>'} 
                    </span>
                    <span className="text-white/80 ml-2">
                      {logLine.includes(':') ? logLine.split(':')[1] : logLine.replace('>', '')}
                    </span>
                  </div>
                ))}
                
                {/* Blinking Cursor */}
                <div className="text-cyber-cyan animate-pulse mt-4">_</div>
              </div>

              {/* Background Scanline Effect */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-[-1] bg-[length:100%_2px,3px_100%] pointer-events-none opacity-20"></div>
            </div>

          </div>
        </div>

      </div>

      {/* INJECT TAILWIND ANIMATION */}
      <style>{`
        @keyframes typeIn {
          from { opacity: 0; transform: translateX(-10px); }
          to { opacity: 1; transform: translateX(0); }
        }
        .animate-type {
          animation: typeIn 0.3s ease-out;
        }
      `}</style>

    </section>
  );
};

export default Experience;