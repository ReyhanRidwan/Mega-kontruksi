import { useState } from 'react';
import { motion } from 'motion/react';
import { ImageOff } from 'lucide-react';

interface OptimizedImageProps {
  src: string;
  alt: string;
  // classes like 'aspect-[16/9]' or 'aspect-square' or 'w-full h-64'
  wrapperClassName?: string; 
  imgClassName?: string;
}

export default function OptimizedImage({
  src,
  alt,
  wrapperClassName = 'aspect-video w-full',
  imgClassName = 'w-full h-full object-cover',
}: OptimizedImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  // Fallback image source or design 
  const handleLoad = () => {
    setIsLoaded(true);
  };

  const handleError = () => {
    setHasError(true);
    setIsLoaded(true); // stop showing loading skeleton
  };

  return (
    <div className={`relative overflow-hidden bg-zinc-800 ${wrapperClassName}`}>
      {/* Loading indicator or skeleton */}
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border-2 border-orange-600 border-t-transparent animate-spin" />
        </div>
      )}

      {hasError ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-900 border border-zinc-800 p-4 text-center">
          <ImageOff className="w-8 h-8 text-orange-600 mb-2 stroke-[1.5]" />
          <p className="text-[10px] text-zinc-500 font-mono tracking-wider uppercase font-medium">
            Gambar Tidak Dapat Dimuat
          </p>
          <p className="text-xs text-zinc-400 mt-1 font-medium italic">
            Sarana Mega Konstruksi
          </p>
        </div>
      ) : (
        <motion.img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onLoad={handleLoad}
          onError={handleError}
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ 
            opacity: isLoaded ? 1 : 0, 
            scale: isLoaded ? 1 : 1.03 
          }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className={`${imgClassName} ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
        />
      )}
    </div>
  );
}
