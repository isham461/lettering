import React, { useState } from 'react';
import { X, Upload, Image as ImageIcon, Plus, Check } from 'lucide-react';

const UploadModal = ({ isOpen, onClose, onAddArtwork }) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Lettering');
  const [customCategory, setCustomCategory] = useState('');
  const [imagePreview, setImagePreview] = useState('');
  const [imageUrlInput, setImageUrlInput] = useState('');
  const [description, setDescription] = useState('');
  const [uploadType, setUploadType] = useState('file'); // 'file' or 'url'
  const [error, setError] = useState('');
  const [isDragging, setIsDragging] = useState(false);

  if (!isOpen) return null;

  const categories = ['Lettering', 'Calligraphy', 'Blackletter', 'Art', 'Custom'];

  const handleFileChange = (file) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Please upload a valid image file (JPEG, PNG, WEBP, etc.)');
      return;
    }
    setError('');
    const reader = new FileReader();
    reader.onload = () => {
      setImagePreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileChange(e.dataTransfer.files[0]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const finalImage = uploadType === 'file' ? imagePreview : imageUrlInput;
    
    if (!title.trim()) {
      setError('Please provide an artwork title');
      return;
    }
    
    if (!finalImage) {
      setError('Please upload an image file or provide an image URL');
      return;
    }

    const finalCategory = category === 'Custom' ? (customCategory.trim() || 'General') : category;

    const newArtwork = {
      id: Date.now(),
      title: title.trim(),
      category: finalCategory,
      image: finalImage,
      description: description.trim(),
      createdAt: new Date().toISOString()
    };

    onAddArtwork(newArtwork);
    resetForm();
    onClose();
  };

  const resetForm = () => {
    setTitle('');
    setCategory('Lettering');
    setCustomCategory('');
    setImagePreview('');
    setImageUrlInput('');
    setDescription('');
    setError('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-xl bg-charcoal-900 border border-white/15 p-6 md:p-8 shadow-2xl my-8">
        <button 
          onClick={onClose}
          className="absolute top-5 right-5 text-white/40 hover:text-white transition-colors"
        >
          <X size={22} />
        </button>

        <div className="mb-6">
          <div className="flex items-center space-x-2 text-xs uppercase tracking-widest text-white/50 mb-1">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>Superadmin Panel</span>
          </div>
          <h3 className="text-3xl font-serif tracking-tight">Upload New Artwork</h3>
          <p className="text-sm text-gray-400 font-light mt-1">
            Add a new original piece to your live portfolio gallery.
          </p>
        </div>

        {error && (
          <div className="mb-6 p-3 bg-red-500/10 border border-red-500/30 text-red-300 text-xs tracking-wide">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Upload Method Selector */}
          <div>
            <label className="block text-xs uppercase tracking-widest text-white/50 mb-2">
              Artwork Image Source
            </label>
            <div className="grid grid-cols-2 gap-3 mb-4">
              <button
                type="button"
                onClick={() => setUploadType('file')}
                className={`py-2.5 px-4 text-xs uppercase tracking-wider font-medium border flex items-center justify-center space-x-2 transition-all ${
                  uploadType === 'file' 
                    ? 'border-white bg-white/10 text-white' 
                    : 'border-white/10 text-white/40 hover:text-white hover:border-white/20'
                }`}
              >
                <Upload size={14} />
                <span>Upload Device File</span>
              </button>
              <button
                type="button"
                onClick={() => setUploadType('url')}
                className={`py-2.5 px-4 text-xs uppercase tracking-wider font-medium border flex items-center justify-center space-x-2 transition-all ${
                  uploadType === 'url' 
                    ? 'border-white bg-white/10 text-white' 
                    : 'border-white/10 text-white/40 hover:text-white hover:border-white/20'
                }`}
              >
                <ImageIcon size={14} />
                <span>Image Web Link</span>
              </button>
            </div>

            {uploadType === 'file' ? (
              <div>
                <div
                  onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={handleDrop}
                  className={`relative border-2 border-dashed p-8 text-center cursor-pointer transition-colors ${
                    isDragging ? 'border-white bg-white/10' : 'border-white/15 bg-charcoal-950 hover:border-white/30'
                  }`}
                >
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => e.target.files && handleFileChange(e.target.files[0])}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  {imagePreview ? (
                    <div className="space-y-3">
                      <div className="aspect-[4/3] max-h-48 mx-auto overflow-hidden bg-black border border-white/10">
                        <img src={imagePreview} alt="Preview" className="w-full h-full object-contain" />
                      </div>
                      <p className="text-xs text-emerald-400 flex items-center justify-center space-x-1">
                        <Check size={14} /> <span>Image loaded successfully</span>
                      </p>
                      <p className="text-[11px] text-white/40">Click or drag another image to replace</p>
                    </div>
                  ) : (
                    <div className="space-y-2 py-4">
                      <div className="w-12 h-12 mx-auto rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60">
                        <Upload size={22} />
                      </div>
                      <p className="text-sm font-light text-gray-300">
                        Drag and drop your artwork image here, or <span className="underline font-normal text-white">browse</span>
                      </p>
                      <p className="text-[11px] uppercase tracking-widest text-white/30">
                        Supports JPEG, PNG, WEBP, SVG
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div>
                <input
                  type="url"
                  placeholder="https://example.com/artwork.jpg"
                  value={imageUrlInput}
                  onChange={(e) => setImageUrlInput(e.target.value)}
                  className="w-full bg-charcoal-950 border border-white/10 px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-white/40 transition-colors"
                />
                {imageUrlInput && (
                  <div className="mt-3 aspect-[4/3] max-h-48 max-w-xs mx-auto overflow-hidden bg-black border border-white/10">
                    <img 
                      src={imageUrlInput} 
                      alt="URL Preview" 
                      className="w-full h-full object-contain"
                      onError={() => setError('Unable to load image from URL. Please check the link.')}
                    />
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Title Input */}
          <div>
            <label className="block text-xs uppercase tracking-widest text-white/50 mb-2">
              Artwork Title *
            </label>
            <input
              type="text"
              placeholder="e.g. Calligraphic Symmetry"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-charcoal-950 border border-white/10 px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-white/40 transition-colors"
              required
            />
          </div>

          {/* Category Selector */}
          <div>
            <label className="block text-xs uppercase tracking-widest text-white/50 mb-2">
              Category / Style
            </label>
            <div className="grid grid-cols-3 gap-2 mb-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`py-2 px-3 text-xs uppercase tracking-wider border transition-all ${
                    category === cat
                      ? 'border-white bg-white text-black font-semibold'
                      : 'border-white/10 text-white/50 hover:text-white hover:border-white/30'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            {category === 'Custom' && (
              <input
                type="text"
                placeholder="Enter custom category name..."
                value={customCategory}
                onChange={(e) => setCustomCategory(e.target.value)}
                className="w-full mt-2 bg-charcoal-950 border border-white/10 px-4 py-2.5 text-xs text-white placeholder-white/20 focus:outline-none focus:border-white/40"
              />
            )}
          </div>

          {/* Optional Description */}
          <div>
            <label className="block text-xs uppercase tracking-widest text-white/50 mb-2">
              Description (Optional)
            </label>
            <textarea
              rows="3"
              placeholder="Story or details about this piece..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-charcoal-950 border border-white/10 px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-white/40 transition-colors resize-none"
            ></textarea>
          </div>

          {/* Submit Actions */}
          <div className="flex items-center space-x-4 pt-2 border-t border-white/10">
            <button
              type="button"
              onClick={onClose}
              className="w-1/3 py-3 border border-white/15 text-xs uppercase tracking-widest text-white/60 hover:text-white hover:border-white/30 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="w-2/3 bg-white text-black py-3 flex items-center justify-center space-x-2 text-xs uppercase tracking-widest font-semibold hover:bg-gray-200 transition-colors"
            >
              <Plus size={16} />
              <span>Publish Artwork</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UploadModal;
