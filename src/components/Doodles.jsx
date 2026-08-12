import React from 'react';

// Hand-drawn 4-point star SVG doodle
export const Star4 = ({ className = 'w-6 h-6 text-stone-700', style }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} style={style}>
    <path d="M12 2C12 7.5 16.5 12 22 12C16.5 12 12 16.5 12 22C12 16.5 7.5 12 2 12C7.5 12 12 7.5 12 2Z" />
  </svg>
);

// Hand-drawn 5-point sketchy star SVG doodle
export const Star5 = ({ className = 'w-6 h-6 text-yellow-500', style }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} style={style}>
    <path d="M12 2.5l2.7 6.2 6.8.6-5.1 4.5 1.5 6.6-5.9-3.5-5.9 3.5 1.5-6.6-5.1-4.5 6.8-.6L12 2.5z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
  </svg>
);

// Sparkle doodle
export const Sparkle = ({ className = 'w-5 h-5 text-amber-400', style }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={style}>
    <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6.3 6.3l2.8 2.8M14.9 14.9l2.8 2.8M6.3 17.7l2.8-2.8M14.9 9.1l2.8-2.8" />
  </svg>
);

// Hand-drawn arrow doodle pointing to button
export const DoodleArrow = ({ className = 'w-16 h-12 text-stone-800', style }) => (
  <svg viewBox="0 0 100 60" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className} style={style}>
    <path d="M10,25 C35,5 65,15 85,38" />
    <path d="M72,38 L86,40 L84,26" />
  </svg>
);

// Hand-drawn crown SVG doodle
export const CrownDoodle = ({ className = 'w-8 h-8 text-amber-500', style }) => (
  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={style}>
    <path d="M4 24L6 10L12 16L16 6L20 16L26 10L28 24H4Z" />
    <circle cx="6" cy="9" r="1.5" fill="currentColor" />
    <circle cx="16" cy="5" r="1.5" fill="currentColor" />
    <circle cx="26" cy="9" r="1.5" fill="currentColor" />
  </svg>
);

// Hand-drawn underline squiggle SVG doodle
export const Squiggle = ({ className = 'w-32 h-4 text-amber-400', style }) => (
  <svg viewBox="0 0 120 16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className={className} style={style}>
    <path d="M3,9 C15,3 25,14 38,8 C51,2 62,14 75,8 C88,2 100,13 115,7" />
  </svg>
);

// Heart doodle icon
export const HeartDoodle = ({ className = 'w-5 h-5', filled = false }) => (
  <svg viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

// Paper Clip doodle SVG
export const PaperClipDoodle = ({ className = 'w-6 h-10 text-stone-400', style }) => (
  <svg viewBox="0 0 24 40" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={style}>
    <path d="M16 10v18a6 6 0 0 1-12 0V8a4 4 0 0 1 8 0v18a2 2 0 0 1-4 0V12" />
  </svg>
);
