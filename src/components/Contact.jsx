import React from 'react';
import { Instagram, Mail, MapPin, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6 lg:px-12 bg-charcoal-900">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32">
          
          <div className="space-y-12">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl lg:text-6xl tracking-tighter">Connect</h2>
              <p className="font-sans text-lg text-gray-400 font-light max-w-md">
                Interested in a custom commission, collaboration, or just want to talk about lettering? 
                Feel free to reach out via the form or on Instagram.
              </p>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-center space-x-4 group cursor-pointer">
                <div className="w-12 h-12 flex items-center justify-center bg-white/5 border border-white/10 group-hover:bg-white group-hover:text-black transition-all duration-300">
                  <Instagram size={20} />
                </div>
                <div>
                  <span className="block text-xs tracking-widest uppercase text-white/40 mb-1">Follow</span>
                  <a href="https://instagram.com/running_ink_" className="text-lg hover:text-accent transition-colors">@running_ink_</a>
                </div>
              </div>
              
              <div className="flex items-center space-x-4 group cursor-pointer">
                <div className="w-12 h-12 flex items-center justify-center bg-white/5 border border-white/10 group-hover:bg-white group-hover:text-black transition-all duration-300">
                  <Mail size={20} />
                </div>
                <div>
                  <span className="block text-xs tracking-widest uppercase text-white/40 mb-1">Email</span>
                  <span className="text-lg">hello@runningink.art</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-charcoal-950 p-8 md:p-12 border border-white/5">
            <h3 className="text-2xl font-serif mb-8 tracking-tight">Get in Touch</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label className="text-xs tracking-widest uppercase text-white/40">Name</label>
                <input 
                  type="text" 
                  className="w-full bg-charcoal-900 border border-white/10 px-4 py-3 focus:outline-none focus:border-white/40 transition-colors"
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-xs tracking-widest uppercase text-white/40">Email</label>
                <input 
                  type="email" 
                  className="w-full bg-charcoal-900 border border-white/10 px-4 py-3 focus:outline-none focus:border-white/40 transition-colors"
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-xs tracking-widest uppercase text-white/40">Message</label>
                <textarea 
                  rows="4"
                  className="w-full bg-charcoal-900 border border-white/10 px-4 py-3 focus:outline-none focus:border-white/40 transition-colors resize-none"
                ></textarea>
              </div>
              
              <button 
                type="submit"
                className="w-full bg-white text-black py-4 flex items-center justify-center space-x-2 text-sm tracking-widest uppercase font-medium hover:bg-accent transition-all duration-300 group"
              >
                <span>Send Message</span>
                <Send size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Contact;
