import React, { useState, useEffect } from 'react';
import { RefreshCw, Loader2 } from 'lucide-react';
import { Star4, Star5, Sparkle, HeartDoodle } from './Doodles';
import { supabase } from '../supabaseClient';

const DEFAULT_FALLBACK_ARTWORKS = [
  { id: '1', title: 'Intricate Script', category: 'Letters', description: 'Fluid calligraphic curves with custom black ink.', image_url: '/gallery/WhatsApp Image 2026-04-20 at 1.34.48 PM.jpeg', likes: 24, created_at: '2026-04-20T12:00:00.000Z' },
  { id: '2', title: 'Elegant Cursive', category: 'Letters', description: 'Traditional copperplate nib work on vintage cream paper.', image_url: '/gallery/WhatsApp Image 2026-04-20 at 1.34.54 PM.jpeg', likes: 42, created_at: '2026-04-20T12:00:00.000Z' },
  { id: '3', title: 'Modern Ink Doodles', category: 'Doodles', description: 'Abstract ink shapes and expressive stroke play.', image_url: '/gallery/WhatsApp Image 2026-04-20 at 1.34.56 PM-2.jpeg', likes: 18, created_at: '2026-04-20T12:00:00.000Z' },
  { id: '4', title: 'Traditional Blackletter', category: 'Letters', description: 'Gothic textura quadrata study.', image_url: '/gallery/WhatsApp Image 2026-04-20 at 1.34.56 PM.jpeg', likes: 35, created_at: '2026-04-20T12:00:00.000Z' },
  { id: '5', title: 'Artistic Flourish', category: 'Experiments', description: 'Brush pen flourish composition.', image_url: '/gallery/WhatsApp Image 2026-04-20 at 1.34.57 PM.jpeg', likes: 29, created_at: '2026-04-20T12:00:00.000Z' },
  { id: '6', title: 'Bold Strokes', category: 'Doodles', description: 'Heavy black ink contrast experiment.', image_url: '/gallery/WhatsApp Image 2026-04-20 at 1.34.58 PM-3.jpeg', likes: 31, created_at: '2026-04-20T12:00:00.000Z' },
  { id: '7', title: 'Detailed Composition', category: 'Experiments', description: 'Layered ink and watercolor study.', image_url: '/gallery/WhatsApp Image 2026-04-20 at 1.34.59 PM-2.jpeg', likes: 50, created_at: '2026-04-20T12:00:00.000Z' },
  { id: '8', title: 'Dynamic Letters', category: 'Letters', description: 'Expressive lettering composition.', image_url: '/gallery/WhatsApp Image 2026-04-20 at 1.34.59 PM-3.jpeg', likes: 22, created_at: '2026-04-20T12:00:00.000Z' },
  { id: '9', title: 'Monoline Script', category: 'Letters', description: 'Clean uniform stroke lettering.', image_url: '/gallery/WhatsApp Image 2026-04-20 at 1.35.00 PM-3.jpeg', likes: 19, created_at: '2026-04-20T12:00:00.000Z' },
];

const Gallery = ({ onSelectArtwork }) => {
  const [artworks, setArtworks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [likedMap, setLikedMap] = useState({});

  const fetchArtworks = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('artworks')
        .select('*')
        .order('created_at', { ascending: false });

      if (error || !data || data.length === 0) {
        setArtworks(DEFAULT_FALLBACK_ARTWORKS);
      } else {
        setArtworks(data);
      }
    } catch (err) {
      console.error('Fetch error:', err);
      setArtworks(DEFAULT_FALLBACK_ARTWORKS);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchArtworks();
  }, []);

  const toggleLike = (e, artId) => {
    e.stopPropagation();
    setLikedMap((prev) => ({
      ...prev,
      [artId]: !prev[artId]
    }));
  };

  const categories = ['All', 'Letters', 'Doodles', 'Experiments'];

  const filteredArtworks = activeCategory === 'All'
    ? artworks
    : artworks.filter((art) => (art.category || 'Letters') === activeCategory);

  // Subtle random tilts array for realistic scrapbook feel
  const tilts = ['rotate-1', '-rotate-2', 'rotate-2', '-rotate-1', 'rotate-0'];

  return (
    <section id="gallery" className="py-24 px-6 lg:px-12 bg-[#f8f5ee] relative border-t-2 border-dashed border-stone-300">
      
      {/* Decorative Doodles */}
      <Star5 className="absolute top-12 left-10 w-6 h-6 text-amber-400 rotate-12 opacity-80" />
      <Sparkle className="absolute top-20 right-16 w-6 h-6 text-amber-500 animate-pulse" />

      <div className="max-w-7xl mx-auto">
        
        {/* Gallery Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-block bg-[#bbf7d0] px-3 py-1 text-stone-900 font-architect text-xs font-bold tracking-widest uppercase mb-2 transform -rotate-1">
              ✨ Dynamic Collection
            </div>
            <h2 className="text-5xl sm:text-6xl font-hand font-bold tracking-tight text-stone-950">
              The Ink Gallery
            </h2>
          </div>

          <button
            onClick={fetchArtworks}
            disabled={loading}
            className="self-start md:self-auto font-architect text-xs font-bold uppercase tracking-wider text-stone-700 hover:text-stone-950 flex items-center space-x-2 border-2 border-stone-800 bg-white px-4 py-2 rounded-sm shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] hover:translate-x-[1px] hover:translate-y-[1px] transition-all disabled:opacity-50"
          >
            <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
            <span>SYNC FEED</span>
          </button>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center space-x-3 overflow-x-auto pb-4 mb-12 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`font-architect text-xs font-bold tracking-wider uppercase px-5 py-2.5 rounded-sm transition-all whitespace-nowrap ${
                activeCategory === cat
                  ? 'bg-stone-900 text-white border-2 border-stone-950 shadow-[3px_3px_0px_0px_rgba(0,0,0,0.85)]'
                  : 'bg-white text-stone-700 border-2 border-stone-300 hover:border-stone-800 shadow-xs'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Loading Skeleton */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 text-stone-600 space-y-3">
            <Loader2 size={36} className="animate-spin text-stone-800" />
            <p className="font-architect text-sm font-semibold">Flipping through paper sketchbook...</p>
          </div>
        ) : (
          /* Polaroid Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredArtworks.map((art, index) => {
              const imgSrc = art.image_url || art.image || '/gallery/WhatsApp Image 2026-04-20 at 1.34.48 PM.jpeg';
              const tiltClass = tilts[index % tilts.length];
              const isLiked = !!likedMap[art.id];
              const baseLikes = art.likes || 15 + (index * 7) % 30;
              const currentLikes = baseLikes + (isLiked ? 1 : 0);

              return (
                <div 
                  key={art.id}
                  onClick={() => onSelectArtwork && onSelectArtwork({ ...art, image: imgSrc })}
                  className={`group relative bg-white p-4 shadow-md rounded-sm border border-stone-200/80 cursor-pointer transform ${tiltClass} hover:rotate-0 hover:scale-[1.02] hover:shadow-xl transition-all duration-300`}
                >
                  {/* Masking Tape strip on top */}
                  <div className={index % 2 === 0 ? "tape-strip-top" : "tape-strip-left"} />

                  {/* Photo Frame */}
                  <div className="aspect-[4/5] bg-stone-100 overflow-hidden border border-stone-200/80 relative">
                    <img 
                      src={imgSrc} 
                      alt={art.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      onError={(e) => {
                        e.target.src = '/gallery/WhatsApp Image 2026-04-20 at 1.34.48 PM.jpeg';
                      }}
                    />
                    
                    {/* Category Stamp Badge */}
                    <span className="absolute top-3 left-3 bg-[#fef08a] border border-amber-300 text-stone-900 font-architect text-[10px] font-bold tracking-widest uppercase px-2 py-0.5 shadow-xs">
                      {art.category || 'Letters'}
                    </span>
                  </div>

                  {/* Polaroid Handwritten Caption Footer */}
                  <div className="mt-4 pt-1 flex items-end justify-between">
                    <div>
                      <h3 className="font-hand text-2xl font-bold text-stone-900 leading-tight">
                        {art.title}
                      </h3>
                      {art.description && (
                        <p className="font-sans text-xs text-stone-600 line-clamp-1 mt-0.5 font-light">
                          {art.description}
                        </p>
                      )}
                    </div>

                    {/* Like Counter Button */}
                    <button
                      onClick={(e) => toggleLike(e, art.id)}
                      className={`font-architect text-xs font-bold flex items-center space-x-1 border px-2.5 py-1 rounded-sm transition-all ${
                        isLiked 
                          ? 'bg-rose-100 border-rose-400 text-rose-600 scale-105' 
                          : 'bg-stone-50 border-stone-300 text-stone-600 hover:border-stone-500'
                      }`}
                    >
                      <HeartDoodle filled={isLiked} className={isLiked ? 'text-rose-500' : 'text-stone-500'} />
                      <span>{currentLikes}</span>
                    </button>
                  </div>

                </div>
              );
            })}
          </div>
        )}

        {!loading && filteredArtworks.length === 0 && (
          <div className="text-center py-16 bg-white border-2 border-dashed border-stone-300 p-8 shadow-sm">
            <p className="font-hand text-2xl text-stone-600">No artwork found in this sketchbook section.</p>
          </div>
        )}

      </div>
    </section>
  );
};

export default Gallery;
