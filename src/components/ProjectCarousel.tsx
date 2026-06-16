import { useState, useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, Camera } from 'lucide-react';
import OptimizedImage from './OptimizedImage';

interface ProjectCarouselProps {
  images: string[];
}

export default function ProjectCarousel({ images }: ProjectCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Function to clear and reset the 3-second autoplay interval
  const resetTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    timerRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, 3000);
  };

  useEffect(() => {
    resetTimer();
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [images.length]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
    resetTimer(); // resets timeout to 0 when user interacts manually
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % images.length);
    resetTimer(); // resets timeout to 0 when user interacts manually
  };

  const handleDotClick = (index: number) => {
    setActiveIndex(index);
    resetTimer();
  };

  if (!images || images.length === 0) return null;

  return (
    <div className="w-full flex flex-col gap-4">
      
      {/* High Quality Main Display Image with Fixed Aspect Ratio */}
      <div className="relative rounded-xl overflow-hidden shadow-md bg-zinc-900 border border-zinc-800">
        <OptimizedImage 
          src={images[activeIndex]} 
          alt={`Gallery Item ${activeIndex + 1}`}
          wrapperClassName="aspect-[4/3] md:aspect-[16/10] w-full"
          imgClassName="w-full h-full object-cover"
        />
        
        {/* Float Indicator Badge */}
        <div className="absolute top-4 right-4 bg-zinc-950/80 backdrop-blur-sm text-white font-mono text-[10px] px-3 py-1 rounded-full border border-zinc-800 flex items-center gap-1.5 leading-none font-medium">
          <Camera className="w-3.5 h-3.5 text-orange-500 shrink-0" />
          <span>FOTO {activeIndex + 1} / {images.length}</span>
        </div>
      </div>

      {/* Control Buttons and Pagination Dots (Permanently visible below image) */}
      <div className="flex items-center justify-between px-2 py-1 bg-zinc-900/40 rounded-lg border border-zinc-850/60">
        
        {/* Buttons (Left-Right Controls) */}
        <button
          onClick={handlePrev}
          className="flex items-center justify-center w-10 h-10 bg-zinc-900 hover:bg-zinc-800 text-white rounded-lg border border-zinc-800 transition-colors focus:outline-none hover:border-orange-550"
          aria-label="Foto Sebelumnya"
        >
          <ArrowLeft className="w-4 h-4 text-zinc-300 hover:text-orange-500" />
        </button>

        {/* Carousel Slide Indicators Dots */}
        <div className="flex gap-2">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => handleDotClick(index)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                activeIndex === index 
                  ? 'bg-orange-600 w-8 shadow shadow-orange-950' 
                  : 'bg-zinc-700 hover:bg-zinc-650'
              }`}
              aria-label={`Lihat Slide ${index + 1}`}
            />
          ))}
        </div>

        <button
          onClick={handleNext}
          className="flex items-center justify-center w-10 h-10 bg-zinc-900 hover:bg-zinc-805 text-white rounded-lg border border-zinc-800 transition-colors focus:outline-none hover:border-orange-550"
          aria-label="Foto Selanjutnya"
        >
          <ArrowRight className="w-4 h-4 text-zinc-300 hover:text-orange-500" />
        </button>

      </div>
    </div>
  );
}
