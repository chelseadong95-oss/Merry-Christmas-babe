
import React, { useState, useEffect, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import Experience from './components/Experience';
import Effects from './components/Effects';
import { TreeState, PhotoData } from './types';
import { COLORS, generateConicPosition, generateSphericalPosition, TREE_CONFIG } from './constants';

const App: React.FC = () => {
  const [treeState, setTreeState] = useState<TreeState>(TreeState.CHAOS);
  const [progress, setProgress] = useState(0);
  const [photos, setPhotos] = useState<PhotoData[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null!);

  useEffect(() => {
    const target = treeState === TreeState.FORMED ? 1 : 0;
    let animationId: number;

    const animate = () => {
      setProgress(prev => {
        const diff = target - prev;
        if (Math.abs(diff) < 0.001) return target;
        return prev + diff * 0.035;
      });
      animationId = requestAnimationFrame(animate);
    };

    animate();
    return () => cancelAnimationFrame(animationId);
  }, [treeState]);

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setIsUploading(true);
      const reader = new FileReader();
      reader.onload = (e) => {
        const url = e.target?.result as string;
        
        // Disperse photos across the front surface (Z+)
        // We use almost the full height of the tree (0.1 to 0.9) to scatter them.
        const tPos = generateConicPosition(
          TREE_CONFIG.HEIGHT * 0.9, 
          TREE_CONFIG.RADIUS * 0.95, 
          true // frontOnly: Ensures visibility from default camera
        );
        
        const cPos = generateSphericalPosition(TREE_CONFIG.CHAOS_RADIUS * 0.8);

        const newPhoto: PhotoData = {
          id: Math.random().toString(36).substr(2, 9),
          url: url,
          chaosPos: [cPos.x, cPos.y, cPos.z],
          targetPos: [tPos.x, tPos.y, tPos.z],
          addedAt: Date.now()
        };

        setPhotos(prev => [...prev, newPhoto]);
        
        // Snap the tree into formation to let the user see their memory join the tree
        setTimeout(() => {
          setTreeState(TreeState.FORMED);
          setIsUploading(false);
        }, 300);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden select-none">
      {/* Hidden file selector */}
      <input 
        type="file" 
        ref={fileInputRef} 
        className="hidden" 
        accept="image/*" 
        onChange={handlePhotoUpload} 
      />

      <Canvas
        shadows
        camera={{ position: [0, 5, 25], fov: 45 }}
        gl={{ antialias: false, stencil: false, alpha: false }}
        dpr={[1, 2]}
      >
        <Experience progress={progress} photos={photos} />
        <Effects />
      </Canvas>

      {/* Luxury UI Layer */}
      <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-8 md:p-12">
        <div className="flex flex-col items-center md:items-start animate-fade-in">
          <h1 
            className="text-[22px] font-bold tracking-[0.3em]"
            style={{ 
              color: '#FFFF00', 
              textShadow: '0 0 15px rgba(255, 255, 0, 0.4), 0 0 30px rgba(255, 255, 0, 0.1)',
              fontFamily: 'serif',
              textTransform: 'uppercase'
            }}
          >
            Merry Christmas babe
          </h1>
        </div>

        <div className="flex flex-col items-center gap-6 pointer-events-auto">
          {isUploading && (
            <div className="mb-2 text-[#FFFF00] text-sm font-bold animate-pulse tracking-widest uppercase flex items-center gap-2 bg-black/40 px-4 py-2 rounded-full border border-[#FFFF00]/20">
               <div className="w-2 h-2 bg-[#FFFF00] rounded-full"></div>
               Ascending your memory...
            </div>
          )}
          
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => setTreeState(TreeState.CHAOS)}
              className={`px-8 py-3 rounded-full text-xs font-bold transition-all duration-500 border-2 tracking-widest ${
                treeState === TreeState.CHAOS 
                ? 'bg-[#D4AF37] text-black border-[#D4AF37] scale-105 shadow-[0_0_40px_rgba(212,175,55,0.5)]' 
                : 'bg-transparent text-[#D4AF37] border-[#D4AF37]/40 hover:border-[#D4AF37] hover:bg-[#D4AF37]/10'
              }`}
            >
              CHAOS
            </button>
            
            <button
              onClick={() => fileInputRef.current.click()}
              disabled={isUploading}
              className={`px-10 py-3 rounded-full text-xs font-bold transition-all duration-500 border-2 bg-black/60 text-[#FFD700] border-[#FFD700] shadow-[0_0_20px_rgba(255,215,0,0.2)] hover:bg-[#FFD700] hover:text-black flex items-center gap-3 tracking-widest ${isUploading ? 'opacity-50 cursor-not-allowed' : 'active:scale-95'}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
              </svg>
              ADD PHOTO
            </button>
            
            <button
              onClick={() => setTreeState(TreeState.FORMED)}
              className={`px-8 py-3 rounded-full text-xs font-bold transition-all duration-500 border-2 tracking-widest ${
                treeState === TreeState.FORMED 
                ? 'bg-[#065535] text-white border-[#065535] scale-105 shadow-[0_0_40px_rgba(6,85,53,0.5)]' 
                : 'bg-transparent text-[#065535] border-[#065535]/40 hover:border-[#065535] hover:bg-[#065535]/10'
              }`}
            >
              FORMED
            </button>
          </div>
          
          <div className="text-[#D4AF37]/60 text-[10px] tracking-[0.2em] uppercase text-center max-w-md bg-black/20 p-2 backdrop-blur-sm rounded-lg">
            Drag to Rotate • Scroll to Zoom • Your Memories are dispersed in front
          </div>
        </div>

        <div className="flex justify-between items-end text-[10px] text-[#D4AF37]/30 font-mono tracking-widest uppercase">
          <div>UX: DUAL-COORD V2.2</div>
          <div className="text-right">ENGINE: REACT 19 / R3F / LUXURY-RENDER</div>
        </div>
      </div>

      {/* Ornate Framing Details */}
      <div className="absolute inset-0 border-[24px] border-[#D4AF37]/5 pointer-events-none" />
      <div className="absolute inset-6 border-[1px] border-[#D4AF37]/15 pointer-events-none" />
    </div>
  );
};

export default App;
