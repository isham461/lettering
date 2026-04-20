import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-24 px-6 lg:px-12 bg-charcoal-950 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="relative">
            <div className="aspect-[3/4] overflow-hidden bg-charcoal-900 border border-white/5">
              <img 
                src="/gallery/WhatsApp Image 2026-04-20 at 1.34.54 PM.jpeg" 
                alt="Artist at work" 
                className="w-full h-full object-cover opacity-80"
              />
            </div>
            {/* Artistic overlay element */}
            <div className="absolute -bottom-8 -right-8 w-48 h-48 border border-white/10 hidden md:block"></div>
          </div>
          
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl lg:text-6xl tracking-tighter">The Journey <br/> Behind the Ink</h2>
            <div className="w-20 h-px bg-accent"></div>
            
            <p className="font-sans text-lg text-gray-400 leading-relaxed font-light">
              Lettering is more than just characters on a page; it's a dance between the nib and the paper, a physical manifestation of thought and discipline. 
              My journey started with a single bottle of black ink and a fascination with the rhythmic beauty of ancient scripts.
            </p>
            
            <p className="font-sans text-lg text-gray-400 leading-relaxed font-light">
              Today, @running_ink_ represents a fusion of traditional calligraphy and modern aesthetic principles. 
              Each stroke is intentional, each flourish a moment of expression captured in time. 
              I believe that in our digital age, the tactile nature of ink and paper brings a much-needed soul to our visual landscape.
            </p>
            
            <div className="pt-4 flex items-center space-x-12">
              <div>
                <span className="block text-3xl font-serif">10+</span>
                <span className="text-xs tracking-widest uppercase text-white/40">Years of Ink</span>
              </div>
              <div>
                <span className="block text-3xl font-serif">500+</span>
                <span className="text-xs tracking-widest uppercase text-white/40">Unique Pieces</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
