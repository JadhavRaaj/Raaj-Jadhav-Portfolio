import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import portfolioData from '../data/portfolio.json';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react'; 

const Contact = () => {
  const { contact } = portfolioData;
  const componentRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      
      // Animate the entire container up
      gsap.from(".contact-content", {
        scrollTrigger: {
          trigger: ".contact-section",
          start: "top 75%",
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
      });

    }, componentRef);

    return () => ctx.revert();
  }, []);

  if (!contact) return null;

  return (
    <section ref={componentRef} className="contact-section min-h-[60vh] flex flex-col justify-center items-center bg-cyber-black relative border-t border-white/5">
      
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyber-cyan to-transparent opacity-20"></div>

      <div className="contact-content text-center max-w-4xl px-6">
        
        {/* HEADLINE */}
        <h2 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tighter">
          Ready to <span className="text-cyber-cyan">Optimize?</span>
        </h2>

        <p className="text-cyber-text text-lg md:text-xl font-mono mb-12 max-w-2xl mx-auto">
          {contact.description}
        </p>

        {/* MAIN CTA BUTTON */}
        <a 
          href={`mailto:${contact.email}`}
          className="inline-block bg-white text-black font-mono font-bold text-lg px-10 py-5 rounded hover:bg-cyber-cyan hover:scale-105 transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(0,240,255,0.6)]"
        >
          {contact.cta}
        </a>

        {/* SOCIAL LINKS */}
        <div className="flex gap-8 justify-center items-center mt-20">
          
          <a href={contact.socials.linkedin} className="text-white/50 hover:text-cyber-cyan transition-colors transform hover:-translate-y-1">
            <Linkedin size={32} />
          </a>

          <a href={contact.socials.github} className="text-white/50 hover:text-white transition-colors transform hover:-translate-y-1">
            <Github size={32} />
          </a>

          <a href={contact.socials.twitter} className="text-white/50 hover:text-blue-400 transition-colors transform hover:-translate-y-1">
            <Twitter size={32} />
          </a>

          {/* Custom Kaggle Icon (SVG) */}
          <a href={contact.socials.kaggle} className="text-white/50 hover:text-cyan-400 transition-colors transform hover:-translate-y-1">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <path d="M18.825 23.859c-.066.141-.22.141-.33.141h-3.46c-.33 0-.58-.152-.779-.395l-4.59-5.78-2.58 2.506v3.29c0 .227-.152.379-.374.379H3.375c-.22 0-.374-.152-.374-.379V.379C3.001.152 3.153 0 3.375 0h3.337c.222 0 .374.152.374.379v15.253l7.636-8.913c.177-.197.398-.352.733-.352h3.504c.264 0 .352.264.198.44l-6.27 6.45 6.786 10.137c.132.176.153.308.153.465z"/>
            </svg>
          </a>

        </div>

        {/* FOOTER */}
        <div className="mt-24 text-white/20 font-mono text-xs tracking-widest uppercase">
          © 2024 AI.DEV // SYSTEM STATUS: <span className="text-green-500">NORMAL</span>
        </div>

      </div>
    </section>
  );
};

export default Contact;
