import React from 'react';

const Gallery = () => {
  const artworks = [
    { id: 1, title: 'Intricate Script', category: 'Lettering', image: '/gallery/WhatsApp Image 2026-04-20 at 1.34.48 PM.jpeg' },
    { id: 2, title: 'Elegant Cursive', category: 'Calligraphy', image: '/gallery/WhatsApp Image 2026-04-20 at 1.34.54 PM.jpeg' },
    { id: 3, title: 'Modern Ink', category: 'Lettering', image: '/gallery/WhatsApp Image 2026-04-20 at 1.34.56 PM-2.jpeg' },
    { id: 4, title: 'Traditional Blackletter', category: 'Blackletter', image: '/gallery/WhatsApp Image 2026-04-20 at 1.34.56 PM.jpeg' },
    { id: 5, title: 'Artistic Flourish', category: 'Calligraphy', image: '/gallery/WhatsApp Image 2026-04-20 at 1.34.57 PM.jpeg' },
    { id: 6, title: 'Bold Strokes', category: 'Lettering', image: '/gallery/WhatsApp Image 2026-04-20 at 1.34.58 PM-3.jpeg' },
    { id: 7, title: 'Detailed Composition', category: 'Art', image: '/gallery/WhatsApp Image 2026-04-20 at 1.34.59 PM-2.jpeg' },
    { id: 8, title: 'Dynamic Letters', category: 'Lettering', image: '/gallery/WhatsApp Image 2026-04-20 at 1.34.59 PM-3.jpeg' },
    { id: 9, title: 'Calligraphic Study', category: 'Calligraphy', image: '/gallery/WhatsApp Image 2026-04-20 at 1.34.59 PM.jpeg' },
    { id: 10, title: 'Monoline Script', category: 'Lettering', image: '/gallery/WhatsApp Image 2026-04-20 at 1.35.00 PM-3.jpeg' },
    { id: 11, title: 'Textured Ink', category: 'Art', image: '/gallery/WhatsApp Image 2026-04-20 at 1.35.00 PM-4.jpeg' },
    { id: 12, title: 'Precision Work', category: 'Lettering', image: '/gallery/WhatsApp Image 2026-04-20 at 1.35.01 PM.jpeg' },
  ];

  return (
    <section id="gallery" className="py-24 px-6 lg:px-12 bg-charcoal-900">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl tracking-tighter">Selected Work</h2>
          <div className="hidden md:block w-32 h-px bg-white/20 mb-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {artworks.map((art) => (
            <div 
              key={art.id} 
              className="group relative aspect-[4/5] overflow-hidden bg-black cursor-pointer"
            >
              <img 
                src={art.image} 
                alt={art.title} 
                className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                <span className="text-xs tracking-[0.2em] uppercase text-white/60 mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  {art.category}
                </span>
                <h3 className="text-2xl font-serif tracking-tight transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                  {art.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
