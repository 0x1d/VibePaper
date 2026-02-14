
import React, { useState, useEffect, useCallback } from 'react';
import { AppState, WallpaperImage, AspectRatio, ImageSize } from './types';
import { generateWallpapers } from './services/geminiService';
import ApiKeySelector from './components/ApiKeySelector';
import WallpaperCard from './components/WallpaperCard';
import FullScreenModal from './components/FullScreenModal';

const App: React.FC = () => {
  // Helper to check if a valid API key exists in the environment
  const hasEnvKey = () => {
    const key = process.env.API_KEY;
    return !!key && key !== '' && key !== 'undefined' && key !== 'null' && key !== 'API_KEY';
  };

  const [state, setState] = useState<AppState>({
    isKeySelected: hasEnvKey(), // Initialize based on ENV directly
    isGenerating: false,
    images: [],
    selectedImage: null,
    currentPrompt: '',
    currentAspectRatio: '9:16',
    currentSize: '1K',
    error: null,
  });

  const [remixRef, setRemixRef] = useState<WallpaperImage | null>(null);

  useEffect(() => {
    const checkStudioKey = async () => {
      // If we already have a key from ENV, we don't need to force a check, 
      // but we can still check window.aistudio for updates if it exists.
      try {
        // @ts-ignore
        if (window.aistudio && typeof window.aistudio.hasSelectedApiKey === 'function') {
          // @ts-ignore
          const hasKey = await window.aistudio.hasSelectedApiKey();
          if (hasKey) {
            setState(prev => ({ ...prev, isKeySelected: true }));
          }
        }
      } catch (e) {
        console.debug("AI Studio key check skipped (not in AI Studio environment)");
      }
    };
    
    if (!state.isKeySelected) {
      checkStudioKey();
    }
  }, [state.isKeySelected]);

  const handleGenerate = useCallback(async () => {
    if (!state.currentPrompt.trim()) return;

    setState(prev => ({ ...prev, isGenerating: true, error: null }));
    
    try {
      const newImages = await generateWallpapers({
        prompt: state.currentPrompt,
        aspectRatio: state.currentAspectRatio,
        size: state.currentSize,
        referenceImage: remixRef?.base64
      });

      if (newImages.length === 0) {
        throw new Error("Generation failed to produce any images.");
      }

      setState(prev => ({
        ...prev,
        images: [...newImages, ...prev.images],
        isGenerating: false,
      }));
      setRemixRef(null);
    } catch (error: any) {
      console.error("Generation error:", error);
      const errorMsg = error?.message || "";
      // If the error suggests the key is invalid or not found, prompt selection again
      if (errorMsg === 'API_KEY_RESET' || errorMsg.includes("Requested entity was not found") || errorMsg.includes("API key not found")) {
        setState(prev => ({ ...prev, isKeySelected: false, isGenerating: false, error: "API Key invalid or expired. Please re-configure." }));
      } else {
        setState(prev => ({
          ...prev,
          isGenerating: false,
          error: "Vibe check failed! The AI couldn't visualize that. Try another description."
        }));
      }
    }
  }, [state.currentPrompt, state.currentAspectRatio, state.currentSize, remixRef]);

  const handleRemix = (image: WallpaperImage) => {
    setRemixRef(image);
    setState(prev => ({ 
      ...prev, 
      currentPrompt: image.prompt, 
      selectedImage: null,
      currentAspectRatio: image.aspectRatio,
      currentSize: image.size
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!state.isKeySelected) {
    return <ApiKeySelector onKeySelected={() => setState(p => ({ ...p, isKeySelected: true, error: null }))} />;
  }

  return (
    <div className="min-h-screen bg-[#050505] flex flex-col text-white">
      {/* Header */}
      <header className="p-4 lg:p-6 sticky top-0 z-40 bg-black/80 backdrop-blur-2xl border-b border-white/5">
        <div className="max-w-[1600px] mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center font-black text-white italic shadow-lg shadow-indigo-500/20">VP</div>
            <h1 className="text-xl font-black tracking-tighter uppercase">VibePaper</h1>
          </div>
          <div className="flex items-center gap-4">
            <button 
              className="px-4 py-2 glass rounded-full text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-white transition-all hover:bg-white/5 border border-white/5"
              onClick={async () => {
                // @ts-ignore
                if (window.aistudio && window.aistudio.openSelectKey) {
                  // @ts-ignore
                  await window.aistudio.openSelectKey();
                  setState(p => ({ ...p, isKeySelected: true }));
                } else {
                  alert("API key selection is managed via environment variables in this deployment.");
                }
              }}
            >
              API Key Config
            </button>
          </div>
        </div>
      </header>

      <div className="flex-1 flex flex-col lg:flex-row max-w-[1600px] mx-auto w-full">
        {/* Left Sidebar: Control Center */}
        <aside className="w-full lg:w-[400px] p-6 lg:p-8 lg:sticky lg:top-[88px] lg:h-[calc(100vh-88px)] overflow-y-auto border-b lg:border-b-0 lg:border-r border-white/5">
          <div className="space-y-8">
            <div className="space-y-3">
              <label className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.2em]">Design Vibe</label>
              <div className="relative">
                <textarea
                  value={state.currentPrompt}
                  onChange={(e) => setState(prev => ({ ...prev, currentPrompt: e.target.value }))}
                  placeholder="e.g., minimalist mountain landscape in 80s synthwave style, soft grain..."
                  className="w-full h-40 p-5 bg-white/[0.03] border border-white/10 rounded-2xl text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 resize-none transition-all text-sm leading-relaxed"
                />
                {remixRef && (
                  <div className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1 bg-indigo-600 rounded-full text-[10px] font-bold uppercase tracking-wider animate-pulse shadow-lg">
                    <span>Remix Mode</span>
                    <button onClick={() => setRemixRef(null)} className="hover:text-red-300 font-black">×</button>
                  </div>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
              <div className="space-y-3">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Aspect Ratio</label>
                <select 
                  value={state.currentAspectRatio}
                  onChange={(e) => setState(prev => ({ ...prev, currentAspectRatio: e.target.value as AspectRatio }))}
                  className="w-full p-4 bg-[#111111] border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:ring-1 focus:ring-indigo-500/50 appearance-none transition-colors"
                >
                  <optgroup label="Mobile Presets" className="bg-zinc-900 text-white font-bold uppercase text-[10px]">
                    <option value="9:16" className="bg-zinc-900 text-white">Phone (9:16)</option>
                    <option value="2:3" className="bg-zinc-900 text-white">Classic Portrait (2:3)</option>
                  </optgroup>
                  <optgroup label="Desktop Presets" className="bg-zinc-900 text-white font-bold uppercase text-[10px]">
                    <option value="16:9" className="bg-zinc-900 text-white">Widescreen (16:9)</option>
                    <option value="21:9" className="bg-zinc-900 text-white">Ultra-wide (21:9)</option>
                  </optgroup>
                  <optgroup label="Other" className="bg-zinc-900 text-white font-bold uppercase text-[10px]">
                    <option value="1:1" className="bg-zinc-900 text-white">Square (1:1)</option>
                    <option value="4:3" className="bg-zinc-900 text-white">Photography (4:3)</option>
                  </optgroup>
                </select>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Resolution</label>
                <select 
                  value={state.currentSize}
                  onChange={(e) => setState(prev => ({ ...prev, currentSize: e.target.value as ImageSize }))}
                  className="w-full p-4 bg-[#111111] border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:ring-1 focus:ring-indigo-500/50 appearance-none transition-colors"
                >
                  <optgroup label="Image Quality" className="bg-zinc-900 text-white font-bold uppercase text-[10px]">
                    <option value="1K" className="bg-zinc-900 text-white">Standard (1K)</option>
                    <option value="2K" className="bg-zinc-900 text-white">Retina (2K)</option>
                    <option value="4K" className="bg-zinc-900 text-white">Professional (4K)</option>
                  </optgroup>
                </select>
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={state.isGenerating || !state.currentPrompt.trim()}
              className="w-full py-5 bg-indigo-600 disabled:bg-zinc-800 disabled:text-zinc-600 hover:bg-indigo-500 text-white font-black uppercase tracking-widest text-xs rounded-2xl shadow-2xl shadow-indigo-500/20 transition-all flex items-center justify-center gap-3 active:scale-[0.98]"
            >
              {state.isGenerating ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
                  </svg>
                  Create Batch
                </>
              )}
            </button>

            {state.error && (
              <div className="p-4 bg-red-500/5 border border-red-500/20 rounded-xl text-red-400 text-xs text-center font-medium animate-shake">
                {state.error}
              </div>
            )}
          </div>
        </aside>

        {/* Main Content: Immersive Gallery */}
        <main className="flex-1 p-6 lg:p-12 overflow-y-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-[10px] font-black text-gray-500 uppercase tracking-[0.3em]">Vault / {state.images.length} Wallpapers</h2>
            <div className="h-px flex-1 mx-6 bg-white/5"></div>
          </div>
          
          {state.images.length === 0 && !state.isGenerating ? (
            <div className="h-[60vh] flex flex-col items-center justify-center text-center space-y-6">
              <div className="w-24 h-24 bg-white/[0.02] border border-white/5 rounded-full flex items-center justify-center">
                <svg className="w-10 h-10 text-zinc-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="space-y-2">
                <p className="text-zinc-500 text-sm font-medium">Describe a vibe to start your collection.</p>
                <p className="text-zinc-700 text-xs">Generated images will appear here in high definition.</p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4 lg:gap-8 auto-rows-min">
              {state.images.map(img => (
                <WallpaperCard 
                  key={img.id} 
                  image={img} 
                  onClick={(image) => setState(prev => ({ ...prev, selectedImage: image }))} 
                />
              ))}
              {state.isGenerating && Array.from({ length: 4 }).map((_, i) => (
                <div key={`skeleton-${i}`} className="bg-white/[0.02] border border-white/5 rounded-2xl animate-pulse flex items-center justify-center" style={{ aspectRatio: state.currentAspectRatio.replace(':', '/') }}>
                   <div className="w-8 h-8 border-2 border-white/5 border-t-indigo-500/50 rounded-full animate-spin" />
                </div>
              ))}
            </div>
          )}
        </main>
      </div>

      {/* Full Screen Modal */}
      {state.selectedImage && (
        <FullScreenModal 
          image={state.selectedImage}
          onClose={() => setState(prev => ({ ...prev, selectedImage: null }))}
          onRemix={handleRemix}
        />
      )}
      
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-4px); }
          75% { transform: translateX(4px); }
        }
        .animate-shake { animation: shake 0.2s ease-in-out 0s 2; }
        .glass-dark {
          background: rgba(10, 10, 10, 0.8);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
        }
        /* Custom select styling for better readability across browsers */
        select option {
          background-color: #18181b !important;
          color: white !important;
          padding: 10px;
        }
        select optgroup {
          background-color: #18181b !important;
          color: #818cf8 !important;
          font-weight: bold;
        }
      `}</style>
    </div>
  );
};

export default App;
