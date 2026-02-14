
import React from 'react';
import { WallpaperImage } from '../types';

interface FullScreenModalProps {
  image: WallpaperImage;
  onClose: () => void;
  onRemix: (image: WallpaperImage) => void;
}

const FullScreenModal: React.FC<FullScreenModalProps> = ({ image, onClose, onRemix }) => {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = image.url;
    link.download = `VibePaper-${image.id}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-xl flex flex-col lg:flex-row">
      {/* Close button for all screens */}
      <button 
        onClick={onClose}
        className="absolute top-6 left-6 z-20 p-3 bg-black/40 hover:bg-white/10 backdrop-blur-md rounded-full text-white border border-white/10 transition-colors"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      {/* Main Image Viewport */}
      <div className="flex-1 flex items-center justify-center p-4 lg:p-12 overflow-hidden">
        <img 
          src={image.url} 
          alt={image.prompt}
          className="max-w-full max-h-full object-contain shadow-[0_0_100px_rgba(0,0,0,0.5)] rounded-lg"
        />
      </div>

      {/* Sidebar Controls (Desktop) / Bottom Sheet (Mobile) */}
      <div className="w-full lg:w-96 glass-dark border-t lg:border-t-0 lg:border-l border-white/10 p-8 flex flex-col justify-between overflow-y-auto">
        <div className="space-y-8">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 bg-white/5 rounded-full text-[10px] font-bold text-indigo-400 uppercase tracking-widest border border-indigo-500/20">
                {image.aspectRatio}
              </span>
              <span className="text-xs text-gray-500 font-mono">{image.size}</span>
            </div>
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest">The Prompt</h3>
              <p className="text-white text-lg leading-relaxed font-medium italic">"{image.prompt}"</p>
            </div>
          </div>

          <div className="space-y-4">
            <button
              onClick={handleDownload}
              className="w-full py-4 bg-white hover:bg-gray-100 text-black font-bold rounded-2xl flex items-center justify-center gap-2 transition-all active:scale-95 shadow-xl"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Download Image
            </button>
            <button
              onClick={() => onRemix(image)}
              className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-2xl flex items-center justify-center gap-2 transition-all active:scale-95 shadow-lg shadow-indigo-500/20"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Remix Vibe
            </button>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/5">
          <p className="text-[10px] text-gray-600 uppercase tracking-tighter text-center">Generated with VibePaper AI Engine</p>
        </div>
      </div>
    </div>
  );
};

export default FullScreenModal;
