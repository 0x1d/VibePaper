
import React from 'react';
import { WallpaperImage } from '../types';

interface WallpaperCardProps {
  image: WallpaperImage;
  onClick: (image: WallpaperImage) => void;
}

const WallpaperCard: React.FC<WallpaperCardProps> = ({ image, onClick }) => {
  // Convert "9:16" to "9/16" for CSS aspect-ratio
  const cssAspectRatio = image.aspectRatio.replace(':', '/');

  return (
    <div 
      onClick={() => onClick(image)}
      className="relative group cursor-pointer overflow-hidden rounded-2xl bg-zinc-900 transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-indigo-500/10 active:scale-[0.98] border border-white/5"
      style={{ aspectRatio: cssAspectRatio }}
    >
      <img 
        src={image.url} 
        alt={image.prompt}
        className="w-full h-full object-cover transition-opacity duration-500 group-hover:opacity-80"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
        <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest mb-1">{image.aspectRatio}</span>
        <p className="text-xs text-white line-clamp-2 font-medium">{image.prompt}</p>
      </div>
    </div>
  );
};

export default WallpaperCard;
