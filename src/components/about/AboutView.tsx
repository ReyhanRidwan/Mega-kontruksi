import { motion } from 'motion/react';
import { 
  Quote, 
  Target, 
  Sparkles, 
  Clock, 
  Building, 
  Compass, 
  ShieldCheck, 
  HardHat, 
  CheckCircle2, 
  UserSquare2
} from 'lucide-react';
import { IMAGES } from '../../constants/images';
import OptimizedImage from '../OptimizedImage';

interface AboutViewProps {
  onNavigate: (tab: string) => void;
}

export default function AboutView({ onNavigate }: AboutViewProps) {
  
  // Framer motion variants for staggered lists
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -15 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: 'easeOut' } }
  };

  const missionPoints = [
    {
      title: "PRESTASI MUTU STRUKTURAL",
      desc: "Menjamin tingkat mutu cor semen instan K-300 serta baja struktural berlabel SNI penuh untuk daya tahan gempa tektonik aktif Yogyakarta.",
      icon: ShieldCheck
    },
    {
      title: "TRANSPARANSI KONTRAK SEPENUHNYA",
      desc: "Menerapkan sistem Open-Book RAB contracting. Menutup rapat celah fiktif atau markup semen siluman demi ketenangan klien dan mitra.",
      icon: Target
    },
    {
      title: "PEMBERDAYAAN TUKANG ARSITEKTUR KELAS SELEKTIF",
      desc: "Bekerja eksklusif dengan pengrajin jati lokal dan tukang batu Yogyakarta pilihan untuk membuahkan hasil finishing detail yang presisi lancar.",
      icon: Compass
    },
    {
      title: "GARANSI KOMITMEN PASCA SERAH TERIMA",
      desc: "Memberikan pendampingan langsung uji kebocoran air serta rembesan hingga 180 hari setelah kunci utama diserahterimakan.",
      icon: HardHat
    }
  ];

  return (
    <div className="w-full">
      
      {/* 1. HERO DESCRIPTION SPLIT SECTION */}
      <section className="relative w-full bg-zinc-950 py-16 md:py-24 border-b border-zinc-900 overflow-hidden">
        
        {/* Background draft style blueprint lines */}
        <div className="absolute inset-x-0 bottom-0 h-40 opacity-5" style={{ 
          backgroundImage: `linear-gradient(to right, #ffffff08 1px, transparent 1px), linear-gradient(to bottom, #ffffff08 1px, transparent 1px)`,
          backgroundSize: '30px 30px' 
        }} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 text-left">
              <span className="text-orange-500 font-mono tracking-widest text-xs uppercase font-extrabold block mb-2">
                ENTITAS UTAMA SMK
              </span>
              <h2 className="font-sans text-2xl md:text-3xl lg:text-4xl font-black uppercase text-white tracking-widest mb-6">
                SARANA MEGA KONSTRUKSI
              </h2>
              
              <div className="w-16 h-1 bg-orange-600 mb-6" />

              <p className="text-zinc-350 text-xs sm:text-sm leading-relaxed mb-4">
                Didirikan dengan visi melahirkan struktur bangunan yang tidak sekadar mewah di atas kertas miring, tetapi benar-benar kokoh berdiri melewati pergantian generasi. Kami berpengalaman memetakan, mengujicobakan, serta melaksanakan ratusan renovasi sedang hingga besar di wilayah Daerah Istimewa Yogyakarta.
              </p>

              <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed mb-6 font-light">
                Sebagai entitas jasa konstruksi modern berciri personal, kami meyakini bahwa pondasi kokoh adalah fondasi kejujuran kontrak kerja. Di bawah naungan manajemen yang solid, kami memastikan setiap pesanan bata dan semen bermerk rill sesuai surat spesifikasi kontrak.
              </p>
              
              {/* Brief Quick Stats Panel */}
              <div className="grid grid-cols-3 gap-4 py-4 border-y border-zinc-850 bg-zinc-900/30 p-4 rounded-lg">
                <div className="text-center md:text-left">
                  <p className="text-xl md:text-2xl font-black text-orange-500 font-mono">100%</p>
                  <p className="text-[10px] text-zinc-500 font-mono uppercase">TRANSPARAN</p>
                </div>
                <div className="text-center md:text-left">
                  <p className="text-xl md:text-2xl font-black text-orange-500 font-mono">150+</p>
                  <p className="text-[10px] text-zinc-500 font-mono uppercase">PROYEK RILL</p>
                </div>
                <div className="text-center md:text-left">
                  <p className="text-xl md:text-2xl font-black text-orange-500 font-mono">5TH+</p>
                  <p className="text-[10px] text-zinc-500 font-mono uppercase">PENGALAMAN</p>
                </div>
              </div>

            </div>

            <div className="lg:col-span-6">
              <div className="p-2 border border-zinc-800 rounded-xl bg-zinc-900">
                <OptimizedImage 
                  src={IMAGES.about.team} 
                  alt="Sarana Mega Konstruksi Team"
                  wrapperClassName="aspect-video w-full rounded"
                  imgClassName="w-full h-full object-cover transition-transform duration-300"
                />
                
                {/* Image caption line */}
                <div className="flex items-center gap-1.5 mt-3 justify-center text-[10px] text-zinc-500 font-mono uppercase">
                  <Clock className="w-3.5 h-3.5 text-orange-500" />
                  <span>Teknisi & Tim Pengawas Sipil Aktif di Yogyakarta</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. SPECIFIC FOUNDER SECTION FOCUS WITH ARTISTIC VIEW AND QUOTE */}
      <section className="w-full bg-zinc-900 py-20 border-t border-zinc-850">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left side artistic portrait image of Founder */}
            <div className="lg:col-span-5 relative">
              <div className="p-2.5 border border-zinc-800 rounded bg-zinc-950/80 shadow-2xl relative">
                
                <OptimizedImage 
                  src={IMAGES.about.founder} 
                  alt="Ir. Hendra Wijaya"
                  wrapperClassName="aspect-[3/4] w-full"
                  imgClassName="w-full h-full object-cover rounded-sm grayscale contrast-110 shadow-inner hover:grayscale-0 duration-500"
                />
                
                {/* Abstract overlay frame or badge for premium accent */}
                <span className="absolute bottom-6 right-6 bg-zinc-950/95 text-white py-2 px-3.5 rounded border border-zinc-800 font-mono text-xs tracking-widest font-black uppercase">
                  SMK FOUNDER & CEO
                </span>
              </div>
            </div>

            {/* Right side text of quote details */}
            <div className="lg:col-span-7 text-left space-y-6">
              
              <div className="inline-flex items-center gap-2">
                <UserSquare2 className="w-4 h-4 text-orange-500" />
                <span className="text-orange-500 font-mono tracking-widest text-xs uppercase font-extrabold">
                  DIRIGENT UTAMA PERUSAHAAN
                </span>
              </div>

              <h2 className="font-sans text-2xl md:text-3xl lg:text-4xl font-black uppercase text-white tracking-widest mt-1">
                IR. HENDRA WIJAYA
              </h2>
              
              <p className="text-xs text-zinc-400 font-mono uppercase tracking-widest border-b border-zinc-800 pb-3">
                LULUSAN TEKNIK SIPIL DENGAN REKAM JEJAK PENUH INTEGRITAS
              </p>

              {/* Personal quote block with large open quote */}
              <div className="relative pt-6">
                <Quote className="absolute -left-1 -top-2 w-12 h-12 text-orange-600/10 stroke-[2] select-none" />
                <blockquote className="font-sans text-zinc-200 text-sm md:text-base leading-relaxed italic pr-6 font-medium">
                  "Sebuah bangunan adalah saksi bisu dari pertanggungjawaban moral seorang kontraktor. Tidak ada jalan pintas untuk kekuatan struktur cor beton atau kualitas anyaman pembesian struktural. Kami di Sarana Mega Konstruksi berdiri teguh di atas prinsip presisi teknik sipil demi keselamatan dan kebahagiaan sejati hunian jangka panjang Anda."
                </blockquote>
              </div>

              <div className="space-y-3 pt-6 text-xs text-zinc-300">
                <p className="font-light leading-relaxed">
                  Dibimbing oleh cinta pada seni tata arsitektur modern berpadu kepatuhan ketat ilmu teknik struktur, Ir. Hendra Wijaya merintis Sarana Mega Konstruksi untuk menjadi pelapis rasa was-was masyarakat akan kontraktor abal-abal yang gemar meninggalkan proyek mangkrak.
                </p>
                
                <p className="font-bold text-orange-500 font-mono uppercase tracking-widest">
                  — KOMITMEN PROFESIONAL YANG KONSISTEN.
                </p>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 3. VISION & MISSI WITH STAGGERED MOTION ANIMATION WITH STYLISH ICONS */}
      <section className="w-full bg-zinc-950 py-20 border-t border-zinc-900 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mx-auto mb-16">
            <span className="text-orange-500 font-mono tracking-widest text-xs uppercase font-extrabold block mb-2">
              ARAH & STRATEGI PROGRES
            </span>
            <h2 className="text-2xl md:text-3xl font-black uppercase text-white tracking-widest">
              VISI & MISI PEMBANGUNAN
            </h2>
            <div className="w-20 h-1 bg-orange-600 mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start text-left">
            
            {/* Vision Container */}
            <div className="lg:col-span-4 bg-zinc-900 border border-zinc-805 rounded-xl p-8 shadow-xl">
              <div className="h-12 w-12 rounded bg-orange-600 flex items-center justify-center text-white mb-6">
                <Sparkles className="w-6 h-6 stroke-[1.5]" />
              </div>
              
              <h3 className="font-sans font-black text-sm tracking-wider uppercase text-white mb-4">
                VISI UTAMA KAMI
              </h3>
              
              <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed font-light">
                “Menjadi institusi jasa konstruksi swasta terpercaya dan mumpuni di Daerah Istimewa Yogyakarta, konsisten mengedepankan presisi perhitungan rekat struktural, keterbukaan biaya kontrak, dan estetika arsitektur berkelas tinggi.”
              </p>
            </div>

            {/* Mission Container utilizing Framer-Motion Staggered Entrance Variants */}
            <div className="lg:col-span-8 space-y-6">
              
              <h3 className="font-sans font-black text-sm tracking-wider uppercase text-zinc-400 mb-6 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-orange-500" />
                MISI INTERAKSI LAPANGAN (ANIMATED STAGGERED):
              </h3>

              <motion.div 
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-6"
              >
                {missionPoints.map((mis, mIdx) => {
                  const MisIcon = mis.icon;
                  return (
                    <motion.div 
                      key={mIdx} 
                      variants={itemVariants}
                      className="p-5 rounded-lg bg-zinc-900/60 border border-zinc-850 group hover:border-orange-500/30 transition-all duration-300"
                    >
                      <div className="w-10 h-10 rounded-full bg-zinc-950 flex items-center justify-center text-orange-500 mb-4 border border-zinc-805 group-hover:bg-orange-600 group-hover:text-white transition-colors duration-300">
                        <MisIcon className="w-5 h-5 stroke-[1.8]" />
                      </div>
                      
                      <h4 className="text-[10px] md:text-xs font-black uppercase text-white tracking-wider mb-2">
                        {mis.title}
                      </h4>
                      
                      <p className="text-[11px] text-zinc-400 leading-relaxed font-light">
                        {mis.desc}
                      </p>
                    </motion.div>
                  );
                })}
              </motion.div>

            </div>

          </div>

        </div>
      </section>

      {/* 4. FOOTER CALL-TO-ACTION FOR ABOUT US */}
      <section className="w-full bg-zinc-900 py-16 border-t border-zinc-850 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <p className="text-orange-500 font-mono tracking-widest text-xs uppercase font-extrabold mb-2 text-center">
            MEWUJUDKAN KEBETAHAN KELUARGA
          </p>
          
          <h3 className="font-sans font-black text-xl md:text-2xl text-white uppercase tracking-wider mb-4 leading-normal">
            MULAI PROYEK INTEGRITAS ANDA BERSAMA KAMI BUMI YOGYA
          </h3>
          
          <p className="text-zinc-400 text-xs md:text-sm leading-relaxed max-w-lg mx-auto mb-8 font-light">
            Silakan ajukan jadwal temu survey dengan CEO Ir. Hendra Wijaya secara pribadi untuk membahas perencanaan properti Anda.
          </p>

          <a
            href="https://wa.me/6287838727494?text=Halo%20Pak%20Hendra,%20saya%20ingin%20jadwal%20konsultasi%20mengenai%20properti."
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3.5 rounded bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs uppercase tracking-widest border border-orange-500 transition-all font-sans focus:outline-none shadow-lg hover:shadow-orange-950/20"
          >
            JADWAL SURVEY & TEMU PROYEK BERSAMA CEO →
          </a>
        </div>
      </section>

    </div>
  );
}
