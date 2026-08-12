import React, { useState } from 'react';
import { Mail, Instagram, Send, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { Star4, Sparkle, Squiggle } from './Doodles';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
  const [alertMessage, setAlertMessage] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      setAlertMessage('Please fill out all input fields on the note.');
      return;
    }

    setStatus('loading');
    setAlertMessage('');

    try {
      const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: formData.name,
          email: formData.email,
          message: formData.message
        })
      });

      const data = await response.json();

      if (data.success) {
        setStatus('success');
        setAlertMessage('Woohoo! Your message sticky note was received. I will write back soon!');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
        setAlertMessage(data.message || 'Could not send message note. Please try again.');
      }
    } catch (err) {
      console.error('Web3Forms Error:', err);
      setStatus('error');
      setAlertMessage('Network error occurred. Please try again later.');
    }
  };

  return (
    <section id="contact" className="py-24 px-6 lg:px-12 bg-[#f8f5ee] relative border-t-2 border-dashed border-stone-300">
      
      <Star4 className="absolute top-12 left-12 w-6 h-6 text-stone-700 -rotate-12" />
      <Sparkle className="absolute bottom-16 right-16 w-6 h-6 text-amber-500 animate-pulse" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Side: Clean Handwritten Contact Info */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="inline-block bg-[#fed7aa] px-3.5 py-1 text-stone-900 font-architect text-xs font-bold tracking-widest uppercase mb-2 transform -rotate-1">
                📬 Say Hello
              </span>
              <h2 className="text-5xl sm:text-6xl font-hand font-bold text-stone-950">
                Let's Talk Ink & Art!
              </h2>
              <p className="font-architect text-stone-700 text-lg leading-relaxed mt-2">
                Interested in custom lettering commissions, branding, or just want to chat about pens and ink? Drop a message note!
              </p>
            </div>

            <div className="space-y-4 font-architect">
              <div className="flex items-center space-x-3 bg-white p-3.5 border border-stone-200 shadow-xs rounded-sm">
                <div className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center text-stone-800 border border-stone-300">
                  <Mail size={18} />
                </div>
                <div>
                  <span className="block text-[10px] text-stone-500 uppercase tracking-widest font-bold">Email</span>
                  <a href="mailto:manofsteel10076@gamil.com" className="font-hand text-xl font-bold text-stone-900 hover:text-amber-700 transition-colors">
                    manofsteel10076@gamil.com
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-3 bg-white p-3.5 border border-stone-200 shadow-xs rounded-sm">
                <div className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center text-stone-800 border border-stone-300">
                  <Instagram size={18} />
                </div>
                <div>
                  <span className="block text-[10px] text-stone-500 uppercase tracking-widest font-bold">Instagram</span>
                  <a href="https://instagram.com/running_ink_" target="_blank" rel="noopener noreferrer" className="font-hand text-xl font-bold text-stone-900 hover:text-amber-700 transition-colors">
                    @running_ink_
                  </a>
                </div>
              </div>
            </div>

            <Squiggle className="w-36 h-4 text-amber-500" />
          </div>

          {/* Right Side: STYLED STICKY NOTE UI ELEMENT */}
          <div className="lg:col-span-7 relative">
            
            <div className="relative bg-[#fef9c3] p-8 md:p-10 border border-amber-300 sticky-note-shadow rounded-sm transform rotate-1 hover:rotate-0 transition-transform duration-300">
              
              {/* Pushpin / Tape Top Accent */}
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-10 h-6 bg-red-400/80 rounded-full border border-red-500 shadow-xs flex items-center justify-center">
                <div className="w-2.5 h-2.5 bg-red-700 rounded-full" />
              </div>

              <div className="mb-6">
                <h3 className="font-hand text-4xl font-bold text-stone-900">
                  Send a Sticky Note 📝
                </h3>
                <p className="font-architect text-xs font-bold text-stone-600 tracking-wider">
                  POWERED BY WEB3FORMS
                </p>
              </div>

              {status === 'success' && (
                <div className="mb-6 p-4 bg-emerald-100 border border-emerald-400 text-emerald-900 font-hand text-xl font-bold flex items-center space-x-2 rounded-xs">
                  <CheckCircle2 size={22} className="shrink-0 text-emerald-600" />
                  <span>{alertMessage}</span>
                </div>
              )}

              {status === 'error' && (
                <div className="mb-6 p-4 bg-rose-100 border border-rose-400 text-rose-900 font-architect text-sm font-bold flex items-center space-x-2 rounded-xs">
                  <AlertCircle size={20} className="shrink-0 text-rose-600" />
                  <span>{alertMessage}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block font-architect text-xs font-bold uppercase tracking-widest text-stone-700 mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Write your name here..."
                    className="w-full bg-white/90 border-2 border-stone-800 px-4 py-3 font-architect text-base text-stone-900 placeholder-stone-400 focus:outline-none focus:bg-white transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)]"
                  />
                </div>

                <div>
                  <label className="block font-architect text-xs font-bold uppercase tracking-widest text-stone-700 mb-1">
                    Your Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="your.email@example.com"
                    className="w-full bg-white/90 border-2 border-stone-800 px-4 py-3 font-architect text-base text-stone-900 placeholder-stone-400 focus:outline-none focus:bg-white transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)]"
                  />
                </div>

                <div>
                  <label className="block font-architect text-xs font-bold uppercase tracking-widest text-stone-700 mb-1">
                    Message Note *
                  </label>
                  <textarea
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Write your thoughts or commission request..."
                    className="w-full bg-white/90 border-2 border-stone-800 px-4 py-3 font-architect text-base text-stone-900 placeholder-stone-400 focus:outline-none focus:bg-white transition-all resize-none shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)]"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full bg-stone-900 text-white font-architect text-sm font-bold tracking-widest uppercase py-4 border-2 border-stone-950 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.85)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,0.85)] transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 size={18} className="animate-spin text-white" />
                      <span>Pinning your note...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Sticky Note</span>
                      <Send size={16} />
                    </>
                  )}
                </button>
              </form>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
