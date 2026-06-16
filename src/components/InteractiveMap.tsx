import { useState } from 'react';
import { MapPin, Phone, Building2, Navigation, Compass } from 'lucide-react';
import { motion } from 'motion/react';

export default function InteractiveMap() {
  const [mapMode, setMapMode] = useState<'interactive' | 'static'>('interactive');
  
  const address = "Jl. Wuluh No.6c, RT.14/RW.05, Papringan, Caturtunggal, Kec. Depok, Kabupaten Sleman, Daerah Istimewa Yogyakarta 55281";
  const mapEmbedUrl = `https://maps.google.com/maps?q=Jl.%20Wuluh%20No.6c,%20RT.14/RW.05,%20Papringan,%20Caturtunggal,%20Kec.%20Depok,%20Sleman,%20Yogyakarta&t=&z=16&ie=UTF8&iwloc=&output=embed`;
  const plainGoogleMapLink = "https://maps.google.com/?q=Jl.+Wuluh+No.6c,+Papringan,+Caturtunggal,+Kec.+Depok,+Sleman,+Yogyakarta";

  return (
    <div className="w-full bg-zinc-950 py-12 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Map Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-zinc-800">
          <div>
            <div className="flex items-center gap-2 mb-2 text-orange-500 font-mono tracking-widest text-xs uppercase font-semibold">
              <Compass className="w-4 h-4 animate-spin-slow text-orange-500" />
              <span>Lokasi Konstruksi & Kantor Utama</span>
            </div>
            <h3 className="font-sans text-xl md:text-2xl font-black uppercase tracking-wider text-white">
              SISTEM NAVIGASI LOKASI AKTIF
            </h3>
          </div>
          
          {/* Map Mode Selector */}
          <div className="flex gap-2 mt-4 md:mt-0 font-mono text-xs">
            <button
              onClick={() => setMapMode('interactive')}
              className={`px-4 py-2 rounded-full border transition-all duration-300 ${
                mapMode === 'interactive' 
                  ? 'bg-orange-600 text-white border-orange-600 font-bold shadow-lg shadow-orange-950/20' 
                  : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-white'
              }`}
            >
              Peta Interaktif
            </button>
            <button
              onClick={() => setMapMode('static')}
              className={`px-4 py-2 rounded-full border transition-all duration-300 ${
                mapMode === 'static' 
                  ? 'bg-orange-600 text-white border-orange-600 font-bold shadow-lg shadow-orange-950/20' 
                  : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-white'
              }`}
            >
              Mock Blueprint (Overlay Pin)
            </button>
          </div>
        </div>

        {/* Outer Map Container with Blueprint styled border */}
        <div className="relative rounded-xl overflow-hidden border border-zinc-850 shadow-2xl bg-zinc-900">
          
          {mapMode === 'interactive' ? (
            <div className="w-full h-[320px] md:h-[420px] relative">
              <iframe
                title="SARANA MEGA KONSTRUKSI Map"
                src={mapEmbedUrl}
                className="w-full h-full border-0 grayscale invert contrast-[90%] opacity-85 hover:opacity-100 transition-opacity duration-300"
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          ) : (
            /* Blueprint Static Design styled map with Interactive Pin */
            <div className="w-full h-[320px] md:h-[420px] relative bg-zinc-900 overflow-hidden flex items-center justify-center">
              {/* Grid Background simulating Blueprint draft paper */}
              <div className="absolute inset-0 opacity-15" style={{ 
                backgroundImage: `radial-gradient(#EA580C 1px, transparent 1px), linear-gradient(to right, #ffffff05 1px, transparent 1px), linear-gradient(to bottom, #ffffff05 1px, transparent 1px)`,
                backgroundSize: '24px 24px, 48px 48px, 48px 48px' 
              }} />
              
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-orange-950/40 via-zinc-900 to-zinc-950" />
              
              {/* Draft architectural mockup circles */}
              <div className="absolute w-[200px] h-[200px] rounded-full border border-dashed border-orange-500/10 animate-spin-slow" />
              <div className="absolute w-[400px] h-[400px] rounded-full border border-zinc-500/5" />
              
              {/* Interactive Stylized Pulsing Pin */}
              <motion.div 
                className="relative z-10 flex flex-col items-center cursor-pointer"
                initial={{ scale: 0.8 }}
                animate={{ scale: [0.95, 1.05, 0.95] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              >
                {/* Visual Radar Waves */}
                <span className="absolute inline-flex h-12 w-12 rounded-full bg-orange-600/35 animate-ping" />
                <span className="absolute inline-flex h-8 w-8 rounded-full bg-orange-600/50 animate-pulse" />
                
                {/* Physical Hardhat Pin Button */}
                <div className="bg-gradient-to-br from-orange-500 to-orange-700 text-white p-3.5 rounded-full shadow-2xl relative border border-orange-400">
                  <MapPin className="w-6 h-6 stroke-[2]" />
                </div>
                
                {/* Hover/Tap Popup */}
                <div className="mt-3 bg-zinc-950 text-white py-1.5 px-3 rounded-lg border border-zinc-800 shadow-xl text-center max-w-xs transition-transform hover:scale-105">
                  <p className="text-[10px] font-mono tracking-widest text-orange-500 font-bold uppercase">
                    KANTOR PUSAT SMK
                  </p>
                  <p className="text-xs font-semibold text-zinc-100 truncate mt-0.5">
                    Jl. Wuluh No. 6c, Yogyakarta
                  </p>
                </div>
              </motion.div>
              
              <div className="absolute bottom-4 left-4 z-10 font-mono text-[10px] text-zinc-500">
                LAT: -7.7792621 | LNG: 110.3957242 (Sleman, Yogyakarta)
              </div>
            </div>
          )}

          {/* Floated Elegant Address Overlay Panel */}
          <div className="absolute bottom-4 md:bottom-6 right-4 left-4 md:left-6 md:right-auto md:max-w-md bg-zinc-950/95 backdrop-blur-md p-5 rounded-lg border border-zinc-800 text-left shadow-2xl">
            <h4 className="font-sans font-black text-sm tracking-wider text-orange-500 uppercase flex items-center gap-2 mb-3">
              <Building2 className="w-4 h-4 text-orange-500" />
              SARANA MEGA KONSTRUKSI
            </h4>
            
            <p className="text-xs text-zinc-300 leading-relaxed font-medium mb-3">
              {address}
            </p>
            
            <div className="flex flex-col gap-2 font-mono text-[11px] text-zinc-400 mb-4 pb-3 border-b border-zinc-850">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-orange-600 shrink-0" />
                <span>+62 878-3872-7494</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-orange-600 shrink-0" />
                <span>Sleman, D.I. Yogyakarta 55281</span>
              </div>
            </div>

            <a 
              href={plainGoogleMapLink}
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 h-9 text-xs font-bold uppercase tracking-wider text-orange-500 border border-orange-500/50 hover:bg-orange-500/10 hover:border-orange-500 rounded transition-all duration-300"
            >
              <Navigation className="w-3.5 h-3.5 text-orange-500 shrink-0" />
              Petunjuk Arah Rute Google Maps →
            </a>
          </div>

        </div>

      </div>
    </div>
  );
}
