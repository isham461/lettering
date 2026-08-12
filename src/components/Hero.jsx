import React from 'react';
import { Star4, Star5, Sparkle, DoodleArrow, Squiggle } from './Doodles';

const Hero = () => {
  return (
    <section className="pt-32 pb-20 px-6 lg:px-12 relative overflow-hidden bg-[#f8f5ee]">
      
      {/* Decorative Doodles scattered in background */}
      <Star5 className="absolute top-28 left-8 w-7 h-7 text-amber-400 rotate-12 opacity-80" />
      <Star4 className="absolute top-44 right-12 w-8 h-8 text-stone-700 -rotate-12 opacity-70" />
      <Sparkle className="absolute bottom-16 left-1/4 w-6 h-6 text-yellow-500 animate-pulse" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Text Block */}
        <div className="lg:col-span-7 space-y-8 relative z-10">
          
          <div className="inline-block bg-[#fef08a] px-4 py-1.5 border border-amber-300 text-stone-900 font-architect text-xs font-bold tracking-widest uppercase transform -rotate-1 shadow-xs">
            ✨ Handcrafted Lettering & Ink Portfolio
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-hand font-bold tracking-tight text-stone-950 leading-[0.95]">
            Hand-Drawn <br />
            <span className="highlight-yellow inline-block my-1">Lettering</span> &{' '}
            <span className="highlight-green inline-block">Ink Art</span>
          </h1>

          {/* Subtitle explicitly requested */}
          <div className="relative pt-2">
            <p className="font-architect text-xl sm:text-2xl text-stone-700 max-w-lg leading-relaxed">
              "Just me, some pens, and a lot of random thoughts."
            </p>
            <Squiggle className="mt-2 text-amber-500/80 w-36 h-4" />
          </div>

          {/* CTA Button with Arrow Doodle */}
          <div className="pt-4 flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
            <a
              href="#gallery"
              className="group relative inline-flex items-center space-x-3 bg-stone-900 text-white font-architect text-base font-bold tracking-wider px-8 py-4 rounded-sm border-2 border-stone-950 shadow-[4px_5px_0px_0px_rgba(0,0,0,0.85)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_3px_0px_0px_rgba(0,0,0,0.85)] transition-all"
            >
              <span>VIEW GALLERY</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </a>

            {/* Hand-drawn Arrow Doodle pointing to button */}
            <div className="flex items-center space-x-2 text-stone-700">
              <DoodleArrow className="w-16 h-12 text-stone-800 -rotate-12" />
              <span className="font-hand text-lg font-bold text-stone-600 -rotate-6">
                Explore the ink!
              </span>
            </div>
          </div>

        </div>

        {/* Right Stacked Polaroid Showcase */}
        <div className="lg:col-span-5 relative flex justify-center py-6">
          
          {/* Background Polaroid (Tilted Right) */}
          <div className="absolute top-2 right-4 sm:right-8 w-64 sm:w-72 bg-white p-3 shadow-md rounded-sm border border-stone-200 transform rotate-6 hover:rotate-2 transition-transform duration-500">
            {/* Masking tape on top corner */}
            <div className="tape-strip-right" />
            <div className="aspect-[4/5] bg-[#f8f5ee] overflow-hidden flex items-center justify-center p-4 border border-stone-200">
              <img
                src="/logo.jpg"
                alt="Brand logo emblem"
                className="w-full h-full object-contain mix-blend-multiply"
              />
            </div>
            <p className="font-hand text-center text-lg font-bold text-stone-800 mt-2">
              Ink & Calligraphy
            </p>
          </div>

          {/* Main Foreground Polaroid (Tilted Left) */}
          <div className="relative z-10 w-72 sm:w-80 bg-white p-4 shadow-xl rounded-sm border border-stone-200 transform -rotate-3 hover:rotate-0 transition-transform duration-500">
            {/* Masking tape on top */}
            <div className="tape-strip-top" />
            <div className="aspect-[4/5] bg-[#f8f5ee] overflow-hidden border border-stone-200/80 flex items-center justify-center p-6">
              <img
                src="/logo.jpg"
                alt="Isham's Art Space emblem"
                className="w-full h-full object-contain mix-blend-multiply"
              />
            </div>
            <div className="mt-3 flex justify-between items-center px-1">
              <p className="font-hand text-2xl font-bold text-stone-900">
                Isham's Art Space ✨
              </p>
              <span className="font-architect text-xs font-bold text-stone-500 border border-stone-300 px-2 py-0.5 rounded-xs">
                EST. 2023
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Hero;
