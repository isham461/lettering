import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Plus, 
  Trash2, 
  LogOut, 
  ShieldCheck, 
  Loader2, 
  X, 
  Upload, 
  ArrowLeft,
  AlertCircle,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';
import { Star4, Sparkle } from '../components/Doodles';
import { supabase } from '../supabaseClient';

const Dashboard = () => {
  const [session, setSession] = useState(null);
  const [authChecking, setAuthChecking] = useState(true);
  const [artworks, setArtworks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState('');

  // Upload Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [filePreview, setFilePreview] = useState('');
  const [uploading, setUploading] = useState(false);
  const [modalError, setModalError] = useState('');

  const navigate = useNavigate();

  // Check Auth Session
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        navigate('/login');
      } else {
        setSession(session);
        setAuthChecking(false);
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) {
        navigate('/login');
      } else {
        setSession(session);
        setAuthChecking(false);
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  // Fetch artworks from Supabase DB
  const fetchArtworks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data, error: dbError } = await supabase
        .from('artworks')
        .select('*')
        .order('created_at', { ascending: false });

      if (dbError) {
        setError(dbError.message);
      } else {
        setArtworks(data || []);
      }
    } catch (err) {
      setError(err.message || 'Failed to fetch artworks.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!authChecking) {
      fetchArtworks();
    }
  }, [authChecking, fetchArtworks]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/login');
  };

  // File selection
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setModalError('Please choose a valid image file (JPEG, PNG, WEBP, etc.)');
      return;
    }

    setModalError('');
    setSelectedFile(file);
    const reader = new FileReader();
    reader.onload = () => {
      setFilePreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  // Upload Form Submit
  const handleUploadSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setModalError('Please provide an artwork title.');
      return;
    }
    if (!selectedFile) {
      setModalError('Please choose an artwork image file.');
      return;
    }

    setUploading(true);
    setModalError('');

    try {
      // 1. Unique file name
      const sanitizedName = selectedFile.name.replace(/[^a-zA-Z0-9.-]/g, '_');
      const fileName = `${Date.now()}-${sanitizedName}`;

      // 2. Upload file to Supabase Storage 'artworks' bucket
      const { error: uploadErr } = await supabase
        .storage
        .from('artworks')
        .upload(fileName, selectedFile, {
          cacheControl: '3600',
          upsert: false
        });

      if (uploadErr) {
        throw new Error(`Storage upload error: ${uploadErr.message}`);
      }

      // 3. Get Public URL
      const { data: urlData } = supabase
        .storage
        .from('artworks')
        .getPublicUrl(fileName);

      const imageUrl = urlData.publicUrl;

      // 4. Insert row into 'artworks' DB table
      const { error: insertErr } = await supabase
        .from('artworks')
        .insert([
          {
            title: title.trim(),
            description: description.trim(),
            image_url: imageUrl
          }
        ]);

      if (insertErr) {
        throw new Error(`DB Insert error: ${insertErr.message}`);
      }

      setSuccessMsg(`"${title}" successfully published to portfolio!`);
      setTimeout(() => setSuccessMsg(''), 4000);

      resetModalForm();
      setIsModalOpen(false);
      await fetchArtworks();

    } catch (err) {
      console.error('Upload Error:', err);
      setModalError(err.message || 'Failed to upload artwork.');
    } finally {
      setUploading(false);
    }
  };

  // Delete Artwork
  const handleDelete = async (artwork) => {
    if (!confirm(`Are you sure you want to delete "${artwork.title}"?`)) {
      return;
    }

    try {
      // 1. Delete row from DB table
      const { error: dbDeleteErr } = await supabase
        .from('artworks')
        .delete()
        .eq('id', artwork.id);

      if (dbDeleteErr) {
        throw new Error(dbDeleteErr.message);
      }

      // 2. Remove file from storage bucket
      if (artwork.image_url && artwork.image_url.includes('/artworks/')) {
        const parts = artwork.image_url.split('/artworks/');
        const filePath = parts[parts.length - 1];
        if (filePath) {
          await supabase.storage.from('artworks').remove([filePath]);
        }
      }

      setSuccessMsg(`Artwork "${artwork.title}" deleted.`);
      setTimeout(() => setSuccessMsg(''), 4000);
      fetchArtworks();
    } catch (err) {
      console.error('Delete error:', err);
      setError(`Failed to delete artwork: ${err.message}`);
    }
  };

  const resetModalForm = () => {
    setTitle('');
    setDescription('');
    setSelectedFile(null);
    setFilePreview('');
    setModalError('');
  };

  if (authChecking) {
    return (
      <div className="min-h-screen bg-[#f8f5ee] flex items-center justify-center text-stone-900">
        <div className="flex flex-col items-center space-y-3">
          <Loader2 size={36} className="animate-spin text-stone-800" />
          <p className="font-architect text-sm font-bold">Checking Superadmin Session...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8f5ee] text-stone-900 flex flex-col">
      
      {/* Header */}
      <header className="border-b-2 border-stone-800/10 bg-[#f8f5ee]/90 backdrop-blur-md sticky top-0 z-30 px-6 lg:px-12 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          <div className="flex items-center space-x-4">
            <Link to="/" className="text-stone-600 hover:text-stone-950 transition-colors" title="View Public Site">
              <ArrowLeft size={20} />
            </Link>
            <div>
              <div className="flex items-center space-x-2">
                <img 
                  src="/logo.jpg" 
                  alt="Isham's Art Space Logo" 
                  className="h-9 w-9 object-contain mix-blend-multiply rounded-full border border-stone-800/10" 
                />
                <span className="font-hand text-2xl font-bold">Isham's Art Space</span>
                <span className="bg-[#bbf7d0] border border-emerald-400 text-stone-900 font-architect text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 shadow-2xs">
                  ✨ Superadmin Dashboard
                </span>
              </div>
              <p className="font-architect text-xs text-stone-500">{session?.user?.email}</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <Link
              to="/"
              className="font-architect text-xs font-bold uppercase tracking-wider text-stone-700 hover:text-stone-950 flex items-center space-x-1.5 border-2 border-stone-800 bg-white px-3.5 py-1.5 rounded-sm shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)]"
            >
              <ExternalLink size={14} />
              <span>Live Site</span>
            </Link>

            <button
              onClick={handleLogout}
              className="font-architect text-xs font-bold uppercase tracking-wider bg-rose-100 hover:bg-rose-200 text-rose-800 border-2 border-rose-400 px-3.5 py-1.5 rounded-sm flex items-center space-x-1.5 transition-colors"
            >
              <LogOut size={14} />
              <span>Sign Out</span>
            </button>
          </div>

        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 lg:px-12 py-12">
        
        {successMsg && (
          <div className="mb-8 p-4 bg-emerald-100 border border-emerald-400 text-emerald-900 font-hand text-xl font-bold flex items-center space-x-2 rounded-xs shadow-xs">
            <CheckCircle2 size={22} className="shrink-0 text-emerald-600" />
            <span>{successMsg}</span>
          </div>
        )}

        {error && (
          <div className="mb-8 p-4 bg-rose-100 border border-rose-400 text-rose-900 font-architect text-sm font-bold flex items-center space-x-2 rounded-xs shadow-xs">
            <AlertCircle size={20} className="shrink-0 text-rose-600" />
            <span>{error}</span>
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <h1 className="font-hand text-5xl font-bold text-stone-950">Artwork Sketchbook Inventory</h1>
            <p className="font-architect text-xs font-semibold text-stone-600 tracking-wider">
              MANAGE SUPABASE STORAGE BUCKET & DATABASE
            </p>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-stone-900 text-white font-architect text-xs font-bold uppercase tracking-wider px-5 py-3 border-2 border-stone-950 shadow-[3px_4px_0px_0px_rgba(0,0,0,0.85)] hover:translate-x-[1px] hover:translate-y-[1px] transition-all flex items-center space-x-2"
          >
            <Plus size={18} />
            <span>Upload New Art</span>
          </button>
        </div>

        {/* Dashboard Polaroid Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Prominent Handwritten "+" Add Artwork Card with Dashed Polaroid Border */}
          <div
            onClick={() => setIsModalOpen(true)}
            className="group relative aspect-[4/5] bg-white p-4 border-2 border-dashed border-stone-400 hover:border-stone-900 shadow-md rounded-sm flex flex-col items-center justify-center cursor-pointer transform -rotate-1 hover:rotate-0 transition-all duration-300"
          >
            <div className="w-16 h-16 rounded-full bg-[#fef08a] border-2 border-stone-900 group-hover:scale-110 flex items-center justify-center text-stone-900 shadow-[2px_3px_0px_0px_rgba(0,0,0,0.8)] transition-transform duration-300 mb-4">
              <Plus size={36} />
            </div>
            <h3 className="font-hand text-3xl font-bold text-stone-900 mb-1">Add New Artwork</h3>
            <p className="font-architect text-xs font-semibold text-stone-500 uppercase tracking-widest text-center px-4">
              Click to upload photo to Supabase Storage
            </p>
          </div>

          {/* Existing Artwork Cards */}
          {artworks.map((art) => (
            <div 
              key={art.id} 
              className="group relative bg-white p-4 shadow-md rounded-sm border border-stone-200 flex flex-col justify-between"
            >
              <div className="aspect-[4/5] bg-stone-100 overflow-hidden border border-stone-200 relative">
                <img 
                  src={art.image_url} 
                  alt={art.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    e.target.src = '/gallery/WhatsApp Image 2026-04-20 at 1.34.48 PM.jpeg';
                  }}
                />
              </div>

              <div className="mt-4 pt-2 border-t border-stone-200 flex items-end justify-between">
                <div>
                  <h3 className="font-hand text-2xl font-bold text-stone-900">{art.title}</h3>
                  {art.description && (
                    <p className="font-sans text-xs text-stone-600 line-clamp-1 font-light">
                      {art.description}
                    </p>
                  )}
                </div>

                <button
                  onClick={() => handleDelete(art)}
                  className="font-architect text-xs font-bold uppercase bg-rose-100 hover:bg-rose-600 text-rose-800 hover:text-white border border-rose-300 px-3 py-1.5 rounded-xs transition-colors flex items-center space-x-1 shrink-0"
                  title="Delete from Supabase DB & Storage"
                >
                  <Trash2 size={14} />
                  <span>Delete</span>
                </button>
              </div>

            </div>
          ))}

        </div>

        {!loading && artworks.length === 0 && (
          <div className="mt-8 text-center py-16 bg-white border-2 border-dashed border-stone-300 p-8 shadow-sm">
            <p className="font-hand text-2xl text-stone-600">No artwork found in DB. Click the "+" card to upload your first piece!</p>
          </div>
        )}

      </main>

      {/* UPLOAD MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-sm overflow-y-auto">
          <div className="relative w-full max-w-lg bg-[#f8f5ee] border-2 border-stone-900 p-8 shadow-[8px_10px_0px_0px_rgba(0,0,0,0.85)] my-8 transform -rotate-1">
            
            <div className="tape-strip-top" />

            <button 
              onClick={() => { setIsModalOpen(false); resetModalForm(); }}
              className="absolute top-5 right-5 text-stone-500 hover:text-stone-950 transition-colors"
            >
              <X size={24} />
            </button>

            <div className="mb-6">
              <span className="inline-block bg-[#bbf7d0] border border-emerald-400 text-stone-900 font-architect text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 mb-1">
                ☁️ Supabase Storage Bucket & DB
              </span>
              <h3 className="font-hand text-4xl font-bold text-stone-950">
                Upload Artwork Piece
              </h3>
            </div>

            {modalError && (
              <div className="mb-6 p-3 bg-rose-100 border border-rose-400 text-rose-900 font-architect text-xs font-bold">
                {modalError}
              </div>
            )}

            <form onSubmit={handleUploadSubmit} className="space-y-5">
              
              <div>
                <label className="block font-architect text-xs font-bold uppercase tracking-widest text-stone-700 mb-1">
                  Artwork Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Calligraphic Flourish #1"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-white border-2 border-stone-800 px-4 py-3 font-architect text-sm text-stone-900 placeholder-stone-400 focus:outline-none shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)]"
                />
              </div>

              <div>
                <label className="block font-architect text-xs font-bold uppercase tracking-widest text-stone-700 mb-1">
                  Description
                </label>
                <textarea
                  rows="3"
                  placeholder="Notes about nibs, ink, or technique..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-white border-2 border-stone-800 px-4 py-3 font-architect text-sm text-stone-900 placeholder-stone-400 focus:outline-none resize-none shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)]"
                ></textarea>
              </div>

              <div>
                <label className="block font-architect text-xs font-bold uppercase tracking-widest text-stone-700 mb-1">
                  Artwork Photo File *
                </label>
                
                <div className="relative border-2 border-dashed border-stone-800 p-6 text-center bg-white cursor-pointer hover:bg-stone-50 transition-colors">
                  <input
                    type="file"
                    accept="image/*"
                    required
                    onChange={handleFileChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  {filePreview ? (
                    <div className="space-y-2">
                      <div className="aspect-[4/3] max-h-40 mx-auto overflow-hidden bg-stone-100 border border-stone-300">
                        <img src={filePreview} alt="Preview" className="w-full h-full object-contain" />
                      </div>
                      <p className="font-architect text-xs font-bold text-emerald-700">Selected: {selectedFile?.name}</p>
                    </div>
                  ) : (
                    <div className="space-y-2 py-2">
                      <Upload size={28} className="mx-auto text-stone-600" />
                      <p className="font-architect text-xs font-bold text-stone-800">Click to pick artwork photo file</p>
                      <p className="font-architect text-[10px] text-stone-500 uppercase tracking-widest">JPEG, PNG, WEBP</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center space-x-4 pt-4 border-t border-stone-300">
                <button
                  type="button"
                  onClick={() => { setIsModalOpen(false); resetModalForm(); }}
                  className="w-1/3 py-3 border-2 border-stone-800 font-architect text-xs font-bold uppercase tracking-widest text-stone-700 hover:text-stone-950"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={uploading}
                  className="w-2/3 bg-stone-900 text-white font-architect text-xs font-bold uppercase tracking-widest py-3 border-2 border-stone-950 shadow-[3px_3px_0px_0px_rgba(0,0,0,0.85)] hover:translate-x-[1px] hover:translate-y-[1px] transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
                >
                  {uploading ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      <span>Uploading to Supabase...</span>
                    </>
                  ) : (
                    <>
                      <Plus size={16} />
                      <span>Publish to Gallery</span>
                    </>
                  )}
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
};

export default Dashboard;
