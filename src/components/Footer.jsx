import React from 'react';
import { Sparkle } from './Doodles';

const Footer = () => {
  return (
    <footer className="py-12 px-6 border-t-2 border-dashed border-stone-300 bg-[#f8f5ee]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        
        <div className="font-hand text-3xl font-bold text-stone-900 flex items-center space-x-3">
          <img 
            src="/logo.jpg" 
            alt="Isham's Art Space Logo" 
            className="h-10 w-10 object-contain mix-blend-multiply rounded-full border border-stone-800/10" 
          />
          <span>Isham's Art Space</span>
          <Sparkle className="w-5 h-5 text-amber-500" />
        </div>
        
        <div className="font-architect text-xs font-bold uppercase tracking-widest text-stone-600">
          &copy; {new Date().getFullYear()} Isham's Art Space.
        </div>

      </div>
    </footer>
  );
};

export default Footer;
