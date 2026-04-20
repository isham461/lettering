import React from 'react';

const Footer = () => {
  return (
    <footer className="py-12 px-6 border-t border-white/5 bg-charcoal-950">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="font-serif text-xl tracking-tighter">RUNNING INK</div>
        
        <div className="text-white/40 text-xs tracking-widest uppercase">
          &copy; {new Date().getFullYear()} Running Ink. All Rights Reserved.
        </div>
        
        <div className="flex space-x-6">
          <a href="#" className="text-xs tracking-widest uppercase hover:text-white transition-colors text-white/60">Privacy Policy</a>
          <a href="#" className="text-xs tracking-widest uppercase hover:text-white transition-colors text-white/60">Terms</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
