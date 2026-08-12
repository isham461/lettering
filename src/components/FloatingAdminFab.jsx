import React from 'react';
import { Plus, ShieldCheck } from 'lucide-react';

const FloatingAdminFab = ({ isAdmin, onOpenUploadModal }) => {
  if (!isAdmin) return null;

  return (
    <div className="fixed bottom-8 right-8 z-40 flex flex-col items-end space-y-2">
      <div className="hidden sm:flex items-center space-x-2 bg-black/80 backdrop-blur-md border border-emerald-500/30 px-3 py-1 text-[10px] uppercase tracking-widest text-emerald-400 rounded-full shadow-lg">
        <ShieldCheck size={12} />
        <span>Superadmin Active</span>
      </div>
      
      <button
        onClick={onOpenUploadModal}
        className="group relative flex items-center space-x-3 bg-white text-black pl-5 pr-6 py-4 rounded-full shadow-2xl hover:bg-gray-100 transition-all duration-300 hover:scale-105 active:scale-95"
        title="Upload New Artwork"
      >
        <div className="w-6 h-6 rounded-full bg-black text-white flex items-center justify-center group-hover:rotate-90 transition-transform duration-300">
          <Plus size={16} />
        </div>
        <span className="text-xs uppercase tracking-widest font-bold text-black">
          Upload Art
        </span>
      </button>
    </div>
  );
};

export default FloatingAdminFab;
