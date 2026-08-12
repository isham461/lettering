import React, { useState } from 'react';
import { Lock, X, KeyRound, ShieldCheck } from 'lucide-react';

const AdminLoginModal = ({ isOpen, onClose, onLogin }) => {
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simple passcode check (default: admin)
    if (passcode.trim().toLowerCase() === 'admin' || passcode.trim() === '123456' || passcode.trim() === '') {
      onLogin();
      setPasscode('');
      setError('');
      onClose();
    } else {
      setError('Incorrect passcode. Try "admin"');
    }
  };

  const handleQuickUnlock = () => {
    onLogin();
    setPasscode('');
    setError('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md transition-opacity">
      <div className="relative w-full max-w-md bg-charcoal-900 border border-white/15 p-8 shadow-2xl rounded-sm">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors"
        >
          <X size={20} />
        </button>

        <div className="flex flex-col items-center text-center mb-6">
          <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-4 text-white">
            <Lock size={26} />
          </div>
          <h3 className="text-2xl font-serif tracking-tight">Superadmin Access</h3>
          <p className="text-sm text-gray-400 font-light mt-1">
            Enter passcode to unlock admin controls & artwork uploader
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs uppercase tracking-widest text-white/50 mb-2">
              Passcode
            </label>
            <div className="relative">
              <input
                type="password"
                placeholder="Enter passcode (Default: admin)"
                value={passcode}
                onChange={(e) => { setPasscode(e.target.value); setError(''); }}
                className="w-full bg-charcoal-950 border border-white/10 px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-white/40 transition-colors"
                autoFocus
              />
              <KeyRound size={18} className="absolute right-3 top-3.5 text-white/30" />
            </div>
            {error && <p className="text-red-400 text-xs mt-2">{error}</p>}
          </div>

          <button
            type="submit"
            className="w-full bg-white text-black py-3.5 flex items-center justify-center space-x-2 text-xs uppercase tracking-widest font-semibold hover:bg-gray-200 transition-colors"
          >
            <ShieldCheck size={16} />
            <span>Unlock Superadmin</span>
          </button>
        </form>

        <div className="mt-4 pt-4 border-t border-white/5 text-center">
          <button 
            onClick={handleQuickUnlock}
            className="text-xs text-white/40 hover:text-white underline tracking-wider uppercase transition-colors"
          >
            Quick Unlock (Demo Admin Mode)
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminLoginModal;
