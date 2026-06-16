import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeftRight } from 'lucide-react';
import OptimizedImage from './OptimizedImage';

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
  heightClass?: string; // e.g. 'h-[300px]' or 'h-[400px]'
}

export default function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel = "SEBELUM RESTORASI",
  afterLabel = "HASIL AKHIR (SMK)",
  heightClass = "h-[300px] md:h-[450px]"
}: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50); // percentage (0 to 100)
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const position = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(position);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    if (e.touches && e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('touchend', handleMouseUp);
    
    return () => {
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, []);

  return (
    <div 
      ref={containerRef}
      className={`relative w-full ${heightClass} overflow-hidden rounded-xl border border-zinc-805 select-none touch-none cursor-ew-resize shadow-lg group bg-zinc-900`}
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
      onMouseDown={() => setIsDragging(true)}
      onTouchStart={() => setIsDragging(true)}
    >
      {/* Target After Image (Background) */}
      <div className="absolute inset-0 w-full h-full">
        <OptimizedImage 
          src={afterImage} 
          alt="Setelah Konstruksi" 
          wrapperClassName="w-full h-full"
          imgClassName="w-full h-full object-cover pointer-events-none"
        />
        {/* After Badge */}
        <span className="absolute bottom-4 right-4 bg-orange-600/90 backdrop-blur-sm text-white font-mono text-[10px] md:text-xs font-bold tracking-widest px-3 py-1.5 rounded border border-orange-500 z-10">
          {afterLabel}
        </span>
      </div>

      {/* Target Before Image (Foreground, clipped based on sliderPosition) */}
      <div 
        className="absolute inset-0 w-full h-full overflow-hidden transition-all ease-out"
        style={{ width: `${sliderPosition}%` }}
      >
        {/* We keep container full size to prevent image squeezed effect */}
        <div className="absolute inset-0 w-full h-full" style={{ width: containerRef.current?.getBoundingClientRect().width || '100vw' }}>
          <OptimizedImage 
            src={beforeImage} 
            alt="Sebelum Konstruksi" 
            wrapperClassName="w-full h-full"
            imgClassName="w-full h-full object-cover pointer-events-none"
          />
          {/* Before Badge */}
          <span className="absolute bottom-4 left-4 bg-zinc-950/90 backdrop-blur-sm text-zinc-300 font-mono text-[10px] md:text-xs font-bold tracking-widest px-3 py-1.5 rounded border border-zinc-805 z-10 whitespace-nowrap">
            {beforeLabel}
          </span>
        </div>
      </div>

      {/* Slider Split Line */}
      <div 
        className="absolute top-0 bottom-0 w-1 bg-orange-500 cursor-ew-resize z-20 flex items-center justify-center"
        style={{ left: `${sliderPosition}%` }}
      >
        {/* Slider Handle Knob with Pulse styling */}
        <div className="w-10 h-10 rounded-full bg-orange-600 hover:bg-orange-500 text-white flex items-center justify-center shadow-xl border border-orange-400 -ml-4.5 outline-none ring-4 ring-orange-950/40 relative">
          <ArrowLeftRight className="w-4 h-4" />
        </div>
      </div>

      {/* Hint Banner floating */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-zinc-950/70 backdrop-blur-sm px-4 py-1.5 rounded-full text-[10px] text-zinc-300 font-mono tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none border border-zinc-800">
        GESER SLIDER UNTUK MELIHAT PERUBAHAN
      </div>
    </div>
  );
}
