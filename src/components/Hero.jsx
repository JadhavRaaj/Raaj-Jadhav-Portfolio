import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import profileImg from '../assets/Profile.png';

const Hero = () => {
  const componentRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      
      const tl = gsap.timeline();

      // 1. Reveal Image & Bio Elements
      tl.from(".hero-content", {
        y: 30,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: "power3.out"
      })
      // 2. Animate the Highlights
      .to(".highlight-reveal", {
        scaleX: 1,
        duration: 1.2,
        ease: "power4.out",
        stagger: 0.2
      }, "-=0.5");

    }, componentRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={componentRef} className="min-h-screen flex flex-col justify-center px-6 md:px-20 bg-cyber-black pt-32 md:pt-0 relative overflow-hidden">
      
      {/* BACKGROUND DECOR */}
      <div className="absolute top-20 right-20 w-96 h-96 bg-cyber-cyan/5 rounded-full blur-3xl -z-10 animate-pulse"></div>

      {/* --- TOP HEADER --- */}
      <div className="hero-content flex items-baseline gap-4 mb-12 border-b border-white/10 pb-4">
        <h1 className="text-6xl md:text-8xl font-bold text-white tracking-tighter">01.</h1>
        <span className="text-cyber-cyan font-mono text-lg md:text-xl tracking-widest uppercase">
          // TRAINING_DATA
        </span>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-16 items-center">
        
        {/* --- LEFT COLUMN: BIO --- */}
        <div className="flex flex-col items-center text-center max-w-xl mx-auto xl:mx-0">
          
          <div className="hero-content w-48 h-48 mb-10 rounded-full border-2 border-cyber-cyan/50 shadow-[0_0_30px_rgba(0,240,255,0.3)] overflow-hidden relative group">
            <img 
              src={profileImg} 
              alt="Raaj Jadhav" 
              className="absolute inset-0 w-full h-full object-cover hover:scale-110 transition-transform duration-700"
              onError={(e) => e.target.style.display = 'none'} 
            />
          </div>

          <div className="hero-content w-full max-w-[500px] mb-8 font-bold text-4xl md:text-5xl leading-tight space-y-2">
            <div className="relative overflow-hidden">
               <div className="highlight-reveal absolute inset-0 bg-cyber-cyan origin-left scale-x-0 z-0 shadow-[0_0_20px_rgba(0,240,255,0.4)]"></div>
               <div className="relative z-10 text-black px-2 flex justify-between w-full">
                  <span>More</span> <span>than</span> <span>just</span> <span>a</span>
               </div>
            </div>
            <div className="relative overflow-hidden">
               <div className="highlight-reveal absolute inset-0 bg-cyber-cyan origin-left scale-x-0 z-0 shadow-[0_0_20px_rgba(0,240,255,0.4)]"></div>
               <div className="relative z-10 text-black px-2 flex justify-between w-full">
                  <span>stochastic</span> <span>parrot.</span>
               </div>
            </div>
          </div>
          
          <p className="hero-content w-full max-w-[500px] text-cyber-text text-lg leading-relaxed mb-8 font-mono text-justify">
            I am an AI & Data Science Engineer focused on building scalable, interpretable machine learning models. Unlike the "black box" approach, I believe in transparent AI that solves real-world problems.
          </p>

          <div className="hero-content w-full max-w-[500px] flex gap-12 text-xs font-mono tracking-widest uppercase text-white/40">
            <div className="text-left">
              <span className="block text-cyber-cyan mb-1">Location</span>
              Based in Cloud / Remote
            </div>
            <div className="text-left">
              <span className="block text-cyber-cyan mb-1">Status</span>
              Available for hire
            </div>
          </div>
        </div>

        {/* --- RIGHT COLUMN: TERMINAL --- */}
        <div className="hero-content w-full max-w-3xl mx-auto xl:mr-0">
          <div className="bg-[#0c0c0c] border border-white/10 rounded-lg p-6 md:p-8 shadow-2xl relative group min-h-[500px] text-left flex flex-col">
            
            {/* Header */}
            <div className="flex gap-2 mb-6 opacity-50 border-b border-white/5 pb-4">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <div className="ml-4 text-xs text-white/30 font-mono">profile.json — read-only</div>
            </div>

            {/* Auto-Typing Content */}
            <div className="font-mono text-sm md:text-base lg:text-lg leading-relaxed overflow-hidden mb-8">
               <TerminalTyper />
            </div>

            {/* NEW: INTERACTIVE INPUT AREA */}
            <div className="mt-auto border-t border-white/10 pt-4 font-mono text-sm md:text-base">
               <div className="text-gray-500 mb-2 italic">
                 // Write 'Download Resume.pdf' and click execute
               </div>
               
               <TerminalInput />
               
            </div>

            {/* Background Glow */}
            <div className="absolute -inset-1 bg-gradient-to-r from-cyber-cyan to-cyber-purple opacity-20 blur group-hover:opacity-40 transition-opacity duration-500 -z-10 rounded-lg"></div>
          </div>
        </div>

      </div>
    </section>
  );
};

// --- SUB-COMPONENT: INPUT LOGIC ---
const TerminalInput = () => {
  const [inputValue, setInputValue] = useState('');
  const [feedback, setFeedback] = useState('');

  const handleExecute = () => {
    // Check command (case-insensitive for better UX)
    if (inputValue.trim().toLowerCase() === 'download resume.pdf') {
      setFeedback('>> ACCESS GRANTED. INITIATING DOWNLOAD...');
      
      // Trigger Download
      const link = document.createElement('a');
      link.href = '/Resume.pdf'; // Matches the file in public/
      link.download = 'Raaj_Jadhav_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // Reset after 3 seconds
      setTimeout(() => setFeedback(''), 3000);
      setInputValue('');
    } else {
      setFeedback('>> ERROR: COMMAND NOT RECOGNIZED.');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleExecute();
    }
  };

  return (
    <div>
      <div className="flex items-center gap-2 mb-2">
        <span className="text-cyber-cyan font-bold">{'>'}</span>
        <input 
          type="text" 
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          className="bg-transparent border-none outline-none text-white w-full placeholder-white/20"
          placeholder="Enter command..."
          autoComplete="off"
          spellCheck="false"
        />
        <button 
          onClick={handleExecute}
          className="px-4 py-1 bg-cyber-cyan/10 text-cyber-cyan border border-cyber-cyan/50 rounded hover:bg-cyber-cyan hover:text-black transition-all uppercase text-xs font-bold tracking-wider"
        >
          Execute
        </button>
      </div>
      
      {/* Feedback Message */}
      {feedback && (
        <div className={`text-xs ${feedback.includes('ERROR') ? 'text-red-500' : 'text-green-400'} animate-pulse`}>
          {feedback}
        </div>
      )}
    </div>
  );
};

// --- TYPING COMPONENT (Unchanged) ---
const TerminalTyper = () => {
  const [displayedContent, setDisplayedContent] = useState([]);
  
  const codeTokens = [
    { text: "const ", color: "text-pink-500" },
    { text: "candidate ", color: "text-cyber-cyan" },
    { text: "= ", color: "text-white" },
    { text: "{\n", color: "text-white" },
    { text: "  name: ", color: "text-white" },
    { text: "'Raaj Jadhav'", color: "text-green-400" },
    { text: ",\n", color: "text-white" },
    { text: "  education: ", color: "text-white" },
    { text: "{\n", color: "text-white" },
    { text: "    College: ", color: "text-white" },
    { text: "'Datta Meghe College Of Engineering'", color: "text-green-400" }, 
    { text: ",\n", color: "text-white" },
    { text: "    University: ", color: "text-white" },
    { text: "'Mumbai University'", color: "text-green-400" }, 
    { text: ",\n", color: "text-white" },
    { text: "    cgpa: ", color: "text-white" },
    { text: "9", color: "text-orange-400" }, 
    { text: ",\n", color: "text-white" },
    { text: "  },\n", color: "text-white" },
    { text: "  skills: ", color: "text-white" },
    { text: "[", color: "text-yellow-400" },
    { text: "\n    'AI Development & Fine-Tuning','Data Visualisation & Analysis'", color: "text-green-400" },
    { text: ",", color: "text-white" },
    { text: "\n    'API Development & Integration','Rapid Prototyping'", color: "text-green-400" },
    { text: ",", color: "text-white" },
    { text: "\n    'Full Stack Development','Self-Directed Research'", color: "text-green-400" },
    { text: "\n  ]", color: "text-yellow-400" },
    { text: ",\n", color: "text-white" },
    { text: "  Languages & Frameworks: ", color: "text-white" },
    { text: "[", color: "text-yellow-400" },
    { text: "'Python', 'C++', 'JavaScript', 'React', 'Svelte', 'Node.js', 'LangChain', 'FastAPI', 'PowerBI'", color: "text-green-400" },
    { text: "]", color: "text-yellow-400" },
    { text: ",\n", color: "text-white" },
    { text: "  hirable: ", color: "text-white" },
    { text: "true", color: "text-blue-400" },
    { text: "\n};", color: "text-white" },
  ];

  useEffect(() => {
    let currentTokenIndex = 0;
    let currentCharIndex = 0;
    const typeInterval = setInterval(() => {
      if (currentTokenIndex >= codeTokens.length) {
        clearInterval(typeInterval);
        return;
      }
      const token = codeTokens[currentTokenIndex];
      const tokenTextSoFar = token.text.slice(0, currentCharIndex + 1);
      const newContent = [...codeTokens.slice(0, currentTokenIndex), { ...token, text: tokenTextSoFar }];
      setDisplayedContent(newContent);
      currentCharIndex++;
      if (currentCharIndex >= token.text.length) {
        currentCharIndex = 0;
        currentTokenIndex++;
      }
    }, 20); 
    return () => clearInterval(typeInterval);
  }, []);

  return (
    <div className="whitespace-pre-wrap font-mono">
      {displayedContent.map((token, i) => (
        <span key={i} className={token.color}>{token.text}</span>
      ))}
    </div>
  );
};

export default Hero;