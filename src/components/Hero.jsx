import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Subtle background texture or gradient */}
      <div className="absolute inset-0 z-0 bg-radial-gradient from-white/5 to-transparent pointer-events-none opacity-40"></div>
      
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <h1 className="text-6xl md:text-8xl lg:text-9xl mb-6 tracking-tighter leading-tight animate-fade-in">
          @running_ink_
        </h1>
        
        <p className="font-sans text-lg md:text-xl text-gray-400 tracking-widest uppercase mb-10 animate-fade-in-up">
          Crafting the Soul of Lettering with Every Stroke
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 animate-fade-in-up delay-200">
          <a
            href="#gallery"
            className="group flex items-center space-x-3 bg-white text-black px-8 py-4 text-sm tracking-widest uppercase font-medium hover:bg-accent transition-all duration-300 transform hover:-translate-y-1"
          >
            <span>View Gallery</span>
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
          
          <a
            href="#contact"
            className="text-sm tracking-widest uppercase font-medium border-b border-white/20 pb-1 hover:border-white transition-all duration-300"
          >
            Get in Touch
          </a>
        </div>
      </div>
      
      {/* Decorative vertical line */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-t from-white/40 to-transparent"></div>
    </section>
  );
};

export default Hero;
