import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ShieldAlert, LayoutDashboard } from 'lucide-react';
import { Sparkle } from './Doodles';
import { supabase } from '../supabaseClient';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setIsLoggedIn(!!session);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsLoggedIn(!!session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const navLinks = [
    { name: 'HOME', href: '#' },
    { name: 'GALLERY', href: '#gallery' },
    { name: 'ABOUT', href: '#about' },
    { name: 'CONTACT', href: '#contact' },
  ];

  return (
    <nav className="fixed top-0 w-full z-40 bg-[#f8f5ee]/90 backdrop-blur-sm border-b-2 border-stone-800/10 transition-all">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex justify-between items-center h-20">
          
          {/* Handwritten Logo Title */}
          <div className="flex items-center space-x-2">
            <Link to="/" className="font-hand text-3xl font-bold tracking-tight text-stone-900 hover:text-amber-700 transition-colors flex items-center space-x-3">
              <img 
                src="/logo.jpg" 
                alt="Isham's Art Space Logo" 
                className="h-12 w-12 object-contain mix-blend-multiply rounded-full border border-stone-800/10" 
              />
              <span>Isham's Art Space</span>
              <Sparkle className="w-5 h-5 text-amber-500" />
            </Link>
          </div>

          {/* Right Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-architect text-sm font-semibold tracking-wider text-stone-700 hover:text-stone-950 hover:underline decoration-amber-400 decoration-2 underline-offset-4 transition-all"
              >
                {link.name}
              </a>
            ))}

            {/* Admin Control Button */}
            {isLoggedIn ? (
              <div className="pl-4 border-l-2 border-stone-300">
                <Link
                  to="/dashboard"
                  className="bg-stone-900 text-white font-architect text-xs tracking-wider px-4 py-2 border-2 border-stone-900 rounded-sm shadow-[2px_3px_0px_0px_rgba(0,0,0,0.8)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,0.8)] transition-all flex items-center space-x-1.5"
                >
                  <LayoutDashboard size={14} />
                  <span>DASHBOARD</span>
                </Link>
              </div>
            ) : (
              <div className="pl-4 border-l-2 border-stone-300">
                <Link
                  to="/login"
                  className="font-architect text-xs tracking-wider text-stone-600 hover:text-stone-900 border-2 border-dashed border-stone-400 hover:border-stone-800 px-3.5 py-1.5 rounded-sm flex items-center space-x-1.5 transition-all"
                >
                  <ShieldAlert size={14} />
                  <span>ADMIN ACCESS</span>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="text-stone-900 p-2 focus:outline-none"
              aria-label="Toggle Navigation"
            >
              {isOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-[#f8f5ee] border-b-2 border-stone-800/10 px-6 py-6 space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block font-architect text-base font-bold text-stone-800 hover:text-stone-950 tracking-wider"
            >
              {link.name}
            </a>
          ))}

          <div className="pt-4 border-t border-stone-300">
            {isLoggedIn ? (
              <Link
                to="/dashboard"
                onClick={() => setIsOpen(false)}
                className="w-full bg-stone-900 text-white font-architect text-xs tracking-wider py-2.5 flex items-center justify-center space-x-2 rounded-sm shadow-[2px_3px_0px_0px_rgba(0,0,0,0.8)]"
              >
                <LayoutDashboard size={16} />
                <span>ADMIN DASHBOARD</span>
              </Link>
            ) : (
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="w-full border-2 border-dashed border-stone-600 font-architect text-xs tracking-wider py-2.5 flex items-center justify-center space-x-2 text-stone-800"
              >
                <ShieldAlert size={16} />
                <span>ADMIN ACCESS</span>
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
