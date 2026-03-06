import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react'; 
import profileImg from '../assets/Profile.png';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll effect (darkens navbar on scroll)
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: '// TRAINING_DATA', href: '#hero' },
    { name: '// CAPABILITIES', href: '#skills' },
    { name: '// HISTORY', href: '#experience' },
    { name: '// OUTPUT', href: '#projects' },
    { name: '// CONTACT', href: '#contact' },
  ];

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-300 border-b border-white/5 
      ${scrolled ? 'bg-cyber-black/90 backdrop-blur-md py-4' : 'bg-transparent py-6'}`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        
        {/* --- LEFT SIDE: PROFILE + LOGO --- */}
        <div className="flex items-center gap-4">
          
{/* 1. CIRCULAR IMAGE WINDOW */}
          <div className="relative w-12 h-12 rounded-full overflow-hidden border border-cyber-cyan/30 shadow-[0_0_10px_rgba(0,240,255,0.2)] group">
            
            {/* Fallback Gradient (Visible if image is missing or loading) */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-cyan-900 flex items-center justify-center">
               {/* 'ME' text removed */}
            </div>

            {/* The Real Image */}
            <img 
              src={profileImg} 
              alt="Profile" 
              className="absolute inset-0 w-full h-full object-cover opacity-90 hover:opacity-100 hover:scale-110 transition-all duration-500"
              onError={(e) => e.target.style.display = 'none'} // Hides broken image icon if file missing
            />
          </div>
          {/* 2. NAME LOGO */}
          <a href="#" className="text-2xl font-bold tracking-tighter text-white group hover:text-cyber-cyan transition-colors">
            Raaj<span className="text-cyber-cyan">_</span>Jadhav
          </a>

        </div>

        {/* --- DESKTOP NAVIGATION --- */}
        <ul className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a 
                href={link.href} 
                className="text-xs font-mono text-white/60 hover:text-cyber-cyan tracking-widest transition-colors"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        {/* --- MOBILE MENU BUTTON --- */}
        <button 
          className="md:hidden text-white hover:text-cyber-cyan transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

      </div>

      {/* --- MOBILE DROPDOWN --- */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-cyber-black border-b border-white/10 p-6 flex flex-col gap-4 shadow-2xl">
          {navLinks.map((link) => (
            <a 
              key={link.name}
              href={link.href} 
              className="text-sm font-mono text-white/80 hover:text-cyber-cyan tracking-widest"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </a>
          ))}
        </div>
      )}

    </nav>
  );
};

export default Navbar;