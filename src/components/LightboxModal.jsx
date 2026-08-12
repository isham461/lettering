import React from 'react';
import { X, Tag, Info, Calendar } from 'lucide-react';
import { Sparkle, HeartDoodle } from './Doodles';

const LightboxModal = ({ artwork, onClose }) => {
  if (!artwork) return null;

  const imgSrc = artwork.image_url || artwork.image || '/gallery/WhatsApp Image 2026-04-20 at 1.34.48 PM.jpeg';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-stone-950/80 backdrop-blur-md">
      
      {/* Close button */}
      <button 
        onClick={onClose}
        className="absolute top-6 right-6 z-10 w-11 h-11 rounded-full bg-white border-2 border-stone-900 flex items-center justify-center text-stone-900 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] hover:bg-stone-100 transition-all"
        aria-label="Close modal"
      >
        <X size={22} />
      </button>

      {/* Polaroid Modal Card */}
      <div className="relative max-w-4xl w-full max-h-[90vh] bg-white border-2 border-stone-900 overflow-hidden flex flex-col md:flex-row shadow-[10px_12px_0px_0px_rgba(0,0,0,0.85)] transform -rotate-1">
        
        {/* Tape Top Accent */}
        <div className="tape-strip-top" />

        {/* Image Preview */}
        <div className="flex-1 bg-stone-100 flex items-center justify-center p-6 min-h-[300px] md:min-h-[450px] border-b md:border-b-0 md:border-r-2 border-stone-800">
          <img 
            src={imgSrc} 
            alt={artwork.title} 
            className="max-h-[70vh] w-auto max-w-full object-contain shadow-md rounded-xs border border-stone-300"
          />
        </div>

        {/* Handwritten Details Sidebar */}
        <div className="w-full md:w-80 p-6 md:p-8 bg-[#f8f5ee] flex flex-col justify-between space-y-6">
          
          <div className="space-y-4">
            <span className="inline-block bg-[#fef08a] border border-amber-300 text-stone-900 font-architect text-xs font-bold tracking-widest uppercase px-3 py-1 shadow-2xs">
              {artwork.category || 'Letters'}
            </span>

            <h3 className="font-hand text-4xl font-bold text-stone-950 leading-tight">
              {artwork.title}
            </h3>

            {artwork.description ? (
              <div className="space-y-1">
                <span className="font-architect text-xs uppercase tracking-widest text-stone-500 font-bold flex items-center space-x-1">
                  <Info size={12} />
                  <span>Artwork Notes</span>
                </span>
                <p className="font-architect text-stone-800 text-base leading-relaxed">
                  {artwork.description}
                </p>
              </div>
            ) : (
              <p className="font-architect text-stone-600 text-sm italic">
                Original lettering artwork created with ink, dip nibs, and paper.
              </p>
            )}

            {artwork.created_at && (
              <div className="flex items-center space-x-2 font-architect text-xs font-bold text-stone-500 pt-4 border-t border-stone-300">
                <Calendar size={14} />
                <span>Created {new Date(artwork.created_at).toLocaleDateString()}</span>
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-stone-300">
            <a 
              href="#contact" 
              onClick={onClose}
              className="block w-full py-3.5 text-center bg-stone-900 text-white font-architect text-xs font-bold uppercase tracking-widest border-2 border-stone-950 shadow-[3px_3px_0px_0px_rgba(0,0,0,0.85)] hover:translate-x-[1px] hover:translate-y-[1px] transition-all"
            >
              Inquire About Work
            </a>
          </div>

        </div>

      </div>
    </div>
  );
};

export default LightboxModal;
