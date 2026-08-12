import React from 'react';
import { CrownDoodle, Sparkle, Star4, Squiggle, PaperClipDoodle } from './Doodles';

const About = () => {
  return (
    <section id="about" className="py-24 px-6 lg:px-12 bg-[#f8f5ee] relative border-t-2 border-dashed border-stone-300">
      
      {/* Background doodles */}
      <CrownDoodle className="absolute top-12 left-16 w-8 h-8 text-amber-500 rotate-12" />
      <Star4 className="absolute bottom-16 right-16 w-7 h-7 text-stone-700 -rotate-12" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Polaroid Photo Frame with Taped Edges */}
          <div className="lg:col-span-5 relative flex justify-center">
            
            <div className="relative w-full max-w-md bg-white p-4 shadow-xl rounded-sm border border-stone-200 transform -rotate-2 hover:rotate-0 transition-transform duration-500">
              
              {/* Paper clip doodle on top */}
              <PaperClipDoodle className="absolute -top-4 right-8 w-6 h-10 text-stone-500 z-20" />
              <div className="tape-strip-left" />

              <div className="aspect-[3/4] bg-[#f8f5ee] overflow-hidden border border-stone-200 flex items-center justify-center p-6">
                <img 
                  src="/logo.jpg" 
                  alt="Isham's Art Space emblem" 
                  className="w-full h-full object-contain mix-blend-multiply"
                />
              </div>

              <div className="mt-4 text-center">
                <p className="font-hand text-2xl font-bold text-stone-900">
                  Me & My Pen 🖊️
                </p>
                <p className="font-architect text-xs font-semibold text-stone-500 tracking-wider">
                  STUDIO NOTEBOOK
                </p>
              </div>

              {/* Green Marker Sticker Element explicitly requested */}
              <div className="absolute -bottom-4 -right-4 bg-[#bbf7d0] border-2 border-emerald-400 text-stone-900 font-hand text-xl font-bold px-4 py-1.5 shadow-md transform rotate-6">
                stay creative! ✨
              </div>
            </div>

          </div>

          {/* Personal Bio Text Styled in Handwritten Font */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="inline-block bg-[#fef08a] px-3.5 py-1 text-stone-900 font-architect text-xs font-bold tracking-widest uppercase transform rotate-1">
              ✨ Behind the Ink
            </div>

            <h2 className="text-5xl sm:text-6xl font-hand font-bold tracking-tight text-stone-950">
              The Story Behind Every Stroke
            </h2>

            <div className="space-y-4 font-architect text-stone-800 text-lg leading-relaxed">
              <p>
                My journey with lettering began in April 2023 after my 10th board exams. Captivated by artwork on Instagram, I bought my first set of brush pens, taught myself through YouTube tutorials, and was instantly hooked—creating up to five pieces a day.
              </p>
              
              <p className="highlight-yellow inline-block p-1">
                Over time, my craft evolved into Gothic calligraphy using a Parallel Pen and heavy 300 GSM paper for seamless ink blending (with my first true breakthrough being the word 'aesthetic').
              </p>

              <p>
                Three years later, now as a 2nd-year B.Tech student, putting ink to paper remains my ultimate creative outlet.
              </p>
            </div>

            <div className="pt-4 flex items-center space-x-4">
              <Squiggle className="w-40 h-4 text-amber-500" />
              <span className="font-hand text-xl font-bold text-stone-700">
                - Keep creating!
              </span>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
