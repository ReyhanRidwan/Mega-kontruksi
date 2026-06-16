import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Building2, 
  ArrowRight, 
  Calculator, 
  Quote, 
  ChevronRight, 
  CheckCircle2, 
  ShieldCheck, 
  HardHat, 
  Compass, 
  Calendar,
  Layers,
  User,
  ExternalLink
} from 'lucide-react';
import { IMAGES } from '../../constants/images';
import { ARTICLES } from '../../constants/articles';
import BeforeAfterSlider from '../BeforeAfterSlider';
import OptimizedImage from '../OptimizedImage';

interface HomeViewProps {
  onNavigate: (tab: string, articleSlug?: string) => void;
}

export default function HomeView({ onNavigate }: HomeViewProps) {
  // 1. Hero Auto-fade slider
  const [heroIndex, setHeroIndex] = useState(0);
  const heroSlides = [
    {
      image: IMAGES.home.heroSlide1,
      title: "Wujudkan Rumah Impian Anda dari Nol Hingga Sempurna."
    },
    {
      image: IMAGES.home.heroSlide2,
      title: "Solusi Konstruksi Kokoh dengan Presisi Teknik Tinggi."
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // 2. RAB Calculator State
  const [luasBangunan, setLuasBangunan] = useState<number>(100);
  const [jumlahLantai, setJumlahLantai] = useState<number>(1);
  const [kualitasMaterial, setKualitasMaterial] = useState<'standar' | 'medium' | 'premium'>('medium');
  const [rabResult, setRabResult] = useState({
    total: 0,
    fondasi: 0,
    dindingStruktur: 0,
    atapPlafon: 0,
    finishing: 0,
    mep: 0
  });

  // Calculate RAB
  useEffect(() => {
    let ratePerMeter = 4500000; // medium
    if (kualitasMaterial === 'standar') ratePerMeter = 3500000;
    if (kualitasMaterial === 'premium') ratePerMeter = 6000000;

    // Floor structural complexity multiplier
    let floorMultiplier = 1.0;
    if (jumlahLantai === 2) floorMultiplier = 1.05;
    if (jumlahLantai === 3) floorMultiplier = 1.12;

    const baseCost = luasBangunan * ratePerMeter * floorMultiplier;
    
    setRabResult({
      total: baseCost,
      fondasi: baseCost * 0.15,
      dindingStruktur: baseCost * 0.35,
      atapPlafon: baseCost * 0.20,
      finishing: baseCost * 0.20,
      mep: baseCost * 0.10
    });
  }, [luasBangunan, jumlahLantai, kualitasMaterial]);

  // Format money to Indonesian Rupiah
  const formatIDR = (value: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(value);
  };

  // 3. Mini Accordion FAQ for Home
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  const homeFAQs = [
    {
      question: "Apakah Sarana Mega Konstruksi menyediakan garansi pasca-konstruksi?",
      answer: "Tentu saja. Kami berkomitmen menjaga kualitas setiap bangunan. Kami memberikan Garansi Pemeliharaan Struktur hingga 180 hari setelah pemasangan kunci untuk merawat rembesan, keretakan minor, atau fungsi MEP."
    },
    {
      question: "Berapa lama perkiraan waktu pembangunan satu unit rumah lantai 2?",
      answer: "Untuk rumah lantai 2 dengan luas sekitar 150m², pengerjaan umumnya berlangsung antara 5 hingga 7 bulan, bergantung pada kompleksitas struktur tanah dan model arsitektur yang direncanakan."
    },
    {
      question: "Bagaimanakah sistem pembayaran jasa pembangunan?",
      answer: "Kami menggunakan skema pencapaian (Termin Pembayaran) yang sangat adil dan aman serta disepakati bersama dalam SPK tertulis. Berawal dari uang muka awal (DP), disusul termin pengerjaan fondasi, struktur dak, finishing, hingga serah terima kunci."
    }
  ];

  return (
    <div className="w-full">
      {/* 1. HERO SECTION WITH FADE CAROUSEL */}
      <section className="relative w-full h-[65vh] md:h-[80vh] flex items-center justify-center overflow-hidden bg-zinc-950">
        
        {/* Background images with smooth fade transitions */}
        <div className="absolute inset-0 z-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={heroIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <img 
                src={heroSlides[heroIndex].image} 
                alt="Sarana Mega Konstruksi Banner" 
                className="w-full h-full object-cover origin-center scale-102"
              />
            </motion.div>
          </AnimatePresence>
          {/* Black high transparency overlay to make text highly legible */}
          <div className="absolute inset-0 bg-zinc-950/70 backdrop-brightness-[0.8]" />
        </div>

        {/* Hero Contents */}
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center flex flex-col items-center">
          
          {/* Upper Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-5 inline-block"
          >
            <div className="px-4 py-1.5 rounded-full bg-zinc-950/80 backdrop-blur-md border border-zinc-700/60 shadow-xl">
              <span className="text-[10px] md:text-xs font-mono font-black uppercase text-orange-500 tracking-widest leading-none">
                KOKOH, PRESISI, DAN DIBANGUN UNTUK GENERASI.
              </span>
            </div>
          </motion.div>

          {/* Main Title Headings (Clean display Montserrat sized specifically for premium feeling) */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-sans text-2xl md:text-4xl lg:text-5xl font-black uppercase leading-tight tracking-wider text-white max-w-3xl mb-4"
          >
            “{heroSlides[heroIndex].title}”
          </motion.h1>

          {/* Sub-description (small italic and gray) */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-zinc-300 italic text-[11px] md:text-sm max-w-2xl font-light leading-relaxed mb-8"
          >
            Kami percaya struktur yang kuat berawal dari perencanaan yang matang. Dari bangun baru hingga renovasi total, kami hadir memastikan setiap sudut hunian Anda kokoh, fungsional, dan bernilai tinggi.
          </motion.p>

          {/* Capsule Button with thin border and delicate hover */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <button
              onClick={() => onNavigate('contact')}
              className="px-8 py-3.5 rounded-full border border-white text-white text-xs md:text-sm font-bold uppercase tracking-widest bg-transparent transition-all duration-300 hover:border-orange-500 hover:text-orange-500 hover:bg-orange-500/5 focus:outline-none hover:shadow-lg hover:shadow-orange-950/20"
            >
              Mulai Konsultasi Proyek →
            </button>
          </motion.div>

        </div>

        {/* Carousel indicators */}
        <div className="absolute bottom-6 flex gap-3 z-10">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => setHeroIndex(i)}
              className={`w-3.5 h-1.5 transition-all duration-300 ${
                heroIndex === i ? 'w-10 bg-orange-600' : 'bg-white/40'
              } rounded-full`}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      </section>

      {/* 2. SERVICES HIGHLIGHT GRID */}
      <section className="w-full bg-zinc-950 py-20 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-orange-500 font-mono tracking-widest text-xs uppercase font-extrabold block mb-2">
              LAYANAN INTEGRASI KAMI
            </span>
            <h2 className="text-2xl md:text-3xl font-black uppercase text-white tracking-widest">
              KEAHLIAN KONSTRUKSI TERPERCAYA
            </h2>
            <div className="w-20 h-1 bg-orange-600 mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <motion.div 
              whileHover={{ y: -6 }}
              className="bg-zinc-900 border border-zinc-805 p-6 rounded-lg shadow-lg group transition-all"
            >
              <div className="h-12 w-12 rounded-lg bg-orange-950/60 border border-orange-700/40 flex items-center justify-center text-orange-500 mb-5 group-hover:bg-orange-600 group-hover:text-white transition-all">
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-extrabold uppercase text-white tracking-wider mb-2 font-sans">
                Bangun Baru
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed font-light">
                Konstruksi gedung & rumah pribadi dari awal fondasi tanah keras hingga serah terima kunci dengan pengawasan insinyur profesional.
              </p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -6 }}
              className="bg-zinc-900 border border-zinc-805 p-6 rounded-lg shadow-lg group transition-all"
            >
              <div className="h-12 w-12 rounded-lg bg-orange-950/60 border border-orange-700/40 flex items-center justify-center text-orange-500 mb-5 group-hover:bg-orange-600 group-hover:text-white transition-all">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-extrabold uppercase text-white tracking-wider mb-2 font-sans">
                Renovasi Total
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed font-light">
                Optimalisasi atau perombakan fisik bangunan usang menjadi segar, kokoh, kedap rembesan air, serta bernilai estetika premium.
              </p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -6 }}
              className="bg-zinc-900 border border-zinc-805 p-6 rounded-lg shadow-lg group transition-all"
            >
              <div className="h-12 w-12 rounded-lg bg-orange-950/60 border border-orange-700/40 flex items-center justify-center text-orange-500 mb-5 group-hover:bg-orange-600 group-hover:text-white transition-all">
                <Compass className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-extrabold uppercase text-white tracking-wider mb-2 font-sans">
                Arsitektur & Interior
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed font-light">
                Pembuatan gambar kerja DED, visual rendering 3D photorealistic, dan penataan tata letak furniture ruangan bernuansa elegan.
              </p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -6 }}
              className="bg-zinc-900 border border-zinc-805 p-6 rounded-lg shadow-lg group transition-all"
            >
              <div className="h-12 w-12 rounded-lg bg-orange-950/60 border border-orange-700/40 flex items-center justify-center text-orange-500 mb-5 group-hover:bg-orange-600 group-hover:text-white transition-all">
                <HardHat className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-extrabold uppercase text-white tracking-wider mb-2 font-sans">
                Manajemen Sipil
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed font-light">
                Inspeksi berkala dan pengendalian kualitas bahan cor beton, pemantauan jadwal harian teknisi, dan pelaporan progres yang akurat.
              </p>
            </motion.div>

          </div>

          <div className="text-center mt-12">
            <button
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2 text-xs font-bold text-orange-500 tracking-widest uppercase hover:text-white transition-all focus:outline-none"
            >
              Lihat Seluruh Detail Jasa Layanan Kami <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </section>

      {/* 3. PROJECT SHORTCUT & BEFORE-AFTER SLIDER */}
      <section className="w-full bg-zinc-900 py-20 border-t border-zinc-850">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left side text and action info */}
            <div className="lg:col-span-5 text-left">
              <span className="text-orange-500 font-mono tracking-widest text-xs uppercase font-extrabold block mb-2">
                STUDI KASUS KARYA REYHAN PAPRINGAN
              </span>
              <h2 className="text-2xl md:text-3xl font-black uppercase text-white tracking-widest mb-4">
                BUKTI NYATA RESTORASI KOKOH & ESTETIK
              </h2>
              <div className="w-16 h-1 bg-orange-600 mb-6" />
              
              <p className="text-zinc-300 text-xs md:text-sm leading-relaxed font-light mb-6">
                Kami bangga menyajikan hasil transformasi fisik rumah tinggal terbengkalai di Yogyakarta menjadi villa hunian eksklusif bergaya Skandinavia yang modern. Geser slider pembatas di samping kanan untuk menyaksikan perbandingan detail dari kualitas pekerjaan lapangan kami.
              </p>

              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0" />
                  <span className="text-xs md:text-sm text-zinc-200 font-medium">Struktur Beton Kolom Diperkuat Ganda</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0" />
                  <span className="text-xs md:text-sm text-zinc-200 font-medium">Waterproofing Waterproofing Tahan Iklim Basah</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0" />
                  <span className="text-xs md:text-sm text-zinc-200 font-medium">Material Keramik Premium Bergaransi</span>
                </div>
              </div>

              <button
                onClick={() => onNavigate('projects')}
                className="inline-flex items-center gap-2 bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs uppercase tracking-widest px-6 py-3 rounded-lg border border-orange-500 transition-all font-sans"
              >
                Lihat Semua Portofolio Proyek <ExternalLink className="w-4 h-4 ml-1" />
              </button>
            </div>

            {/* Right side before after container */}
            <div className="lg:col-span-7">
              <div className="p-2 border border-zinc-800 rounded-xl bg-zinc-950/80 shadow-2xl">
                <BeforeAfterSlider 
                  beforeImage={IMAGES.home.portfolioBefore} 
                  afterImage={IMAGES.home.portfolioAfter}
                  beforeLabel="SEBELUM REHABILITASI"
                  afterLabel="PASCA KONSTRUKSI (SMK)"
                />
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 4. RAB HOUSE GENERATOR CALCULATOR */}
      <section className="w-full bg-zinc-950 py-20 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-orange-500 font-mono tracking-widest text-xs uppercase font-extrabold block mb-2">
              ESTIMATER INSTAN SMK
            </span>
            <h2 className="text-2xl md:text-3xl font-black uppercase text-white tracking-widest">
              KALKULATOR RAB BIAYA BANGUN PERKIRAAN
            </h2>
            <div className="w-20 h-1 bg-orange-600 mx-auto mt-4" />
            <p className="text-zinc-400 text-xs mt-3 italic">
              *Dapatkan anggaran kasar transparan secara cepat untuk pembangunan hunian daerah Istimewa Yogyakarta.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Input form controller cards */}
            <div className="lg:col-span-5 bg-zinc-900 p-8 rounded-xl border border-zinc-805 shadow-xl text-left">
              <div className="flex items-center gap-2.5 mb-6 pb-4 border-b border-zinc-800">
                <Calculator className="w-5 h-5 text-orange-500" />
                <h3 className="font-sans font-extrabold text-sm text-white uppercase tracking-wider">
                  Kriteria Luas & Kualitas Rumah
                </h3>
              </div>

              {/* Slider Input - Luas Bangunan */}
              <div className="mb-6">
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-xs text-zinc-300 font-semibold tracking-wide">Luas Bangunan (m²)</span>
                  <span className="text-sm font-mono text-orange-500 font-bold bg-zinc-950 px-2.5 py-0.5 rounded border border-zinc-850">
                    {luasBangunan} m²
                  </span>
                </div>
                <input 
                  type="range" 
                  min="36" 
                  max="500"
                  value={luasBangunan}
                  onChange={(e) => setLuasBangunan(Number(e.target.value))}
                  className="w-full accent-orange-600 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-zinc-500 mt-1 font-mono">
                  <span>Mulai 36 m² (Tipe Minimalis)</span>
                  <span>Maksimal 500 m²</span>
                </div>
              </div>

              {/* Selector - Jumlah Lantai */}
              <div className="mb-6">
                <label className="text-xs text-zinc-300 font-semibold tracking-wide block mb-2">Jumlah Lantai Bangunan</label>
                <div className="grid grid-cols-3 gap-2">
                  {[1, 2, 3].map((floor) => (
                    <button
                      key={floor}
                      type="button"
                      onClick={() => setJumlahLantai(floor)}
                      className={`py-2 px-3 text-xs font-bold rounded border transition-all duration-300 ${
                        jumlahLantai === floor 
                          ? 'border-orange-500 bg-orange-600/10 text-orange-500' 
                          : 'border-zinc-800 bg-zinc-950 text-zinc-400 hover:text-white'
                      }`}
                    >
                      {floor} Lantai
                    </button>
                  ))}
                </div>
              </div>

              {/* Selector - Kualitas Akhir Material */}
              <div className="mb-6">
                <label className="text-xs text-zinc-300 font-semibold tracking-wide block mb-2">Spesifikasi Material Finishing</label>
                <div className="space-y-2">
                  {[
                    { id: 'standar', name: 'Standar Pro', desc: 'Semen padat, keramik lokal berkualitas, cat dinding halus dan rapi. (Rp 3.5 Juta/m²)' },
                    { id: 'medium', name: 'Premium Medium', desc: 'Granit tile, cat anti-noda, kusen alumunium, atap metal pasir solid. (Rp 4.5 Juta/m²)' },
                    { id: 'premium', name: 'Luxury Mahakarya', desc: 'Granit slab slab lebar, cat weathershield impor, pilar khusus, finishing jati. (Rp 6.0 Juta/m²)' }
                  ].map((mat) => (
                    <button
                      key={mat.id}
                      type="button"
                      onClick={() => setKualitasMaterial(mat.id as any)}
                      className={`w-full text-left p-3 rounded border text-xs leading-normal transition-all duration-300 ${
                        kualitasMaterial === mat.id 
                          ? 'border-orange-500 bg-orange-600/10 text-orange-500' 
                          : 'border-zinc-800 bg-zinc-950 text-zinc-400 hover:border-zinc-700'
                      }`}
                    >
                      <p className="font-bold uppercase tracking-wider">{mat.name}</p>
                      <p className="text-[11px] text-zinc-500 mt-0.5">{mat.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Results breakdown cards columns */}
            <div className="lg:col-span-7 bg-zinc-900 border border-zinc-805 rounded-xl shadow-xl p-8 text-left">
              <div className="flex items-center gap-2 mb-6 pb-4 border-b border-zinc-800">
                <ShieldCheck className="w-5 h-5 text-orange-500" />
                <h3 className="font-sans font-extrabold text-sm text-white uppercase tracking-wider">
                  Hasil Rincian Anggaran Kasar Proyek 
                </h3>
              </div>

              <div className="bg-zinc-950/80 border border-zinc-850 p-6 rounded-lg text-center mb-6">
                <p className="text-[10px] font-mono tracking-widest text-zinc-500 font-bold uppercase mb-1">
                  ESTIMASI TOTAL INVESTASI KONSTRUKSI
                </p>
                <h4 className="text-2xl md:text-3xl font-black text-orange-500 tracking-wider">
                  {formatIDR(rabResult.total)}
                </h4>
                <p className="text-[11px] text-zinc-400 mt-2">
                  *RAB ini mencakup garansi pasca-pemasangan kunci & garansi struktur permanen.
                </p>
              </div>

              <h4 className="text-xs font-extrabold text-zinc-300 tracking-wider uppercase mb-3">
                Rangkuman Pembagian Biaya Terperinci:
              </h4>

              <div className="space-y-3 font-mono text-xs">
                
                <div className="flex justify-between items-center py-2 border-b border-zinc-850/60">
                  <span className="text-zinc-400 flex items-center gap-1.5 font-sans">
                    <span className="w-2 h-2 rounded-full bg-orange-600 shrink-0" />
                    Pondasi & Penggalian Tanah (15%)
                  </span>
                  <span className="text-white font-semibold font-mono">{formatIDR(rabResult.fondasi)}</span>
                </div>

                <div className="flex justify-between items-center py-2 border-b border-zinc-850/60">
                  <span className="text-zinc-400 flex items-center gap-1.5 font-sans">
                    <span className="w-2 h-2 rounded-full bg-zinc-400 shrink-0" />
                    Struktur Beton Ganda & Bata (35%)
                  </span>
                  <span className="text-white font-semibold font-mono">{formatIDR(rabResult.dindingStruktur)}</span>
                </div>

                <div className="flex justify-between items-center py-2 border-b border-zinc-850/60">
                  <span className="text-zinc-400 flex items-center gap-1.5 font-sans">
                    <span className="w-2 h-2 rounded-full bg-zinc-400 shrink-0" />
                    Atap & Plafon Gypsum (20%)
                  </span>
                  <span className="text-white font-semibold font-mono">{formatIDR(rabResult.atapPlafon)}</span>
                </div>

                <div className="flex justify-between items-center py-2 border-b border-zinc-850/60">
                  <span className="text-zinc-400 flex items-center gap-1.5 font-sans">
                    <span className="w-2 h-2 rounded-full bg-zinc-400 shrink-0" />
                    Pekerjaan Lantai & Finishing Cat (20%)
                  </span>
                  <span className="text-white font-semibold font-mono">{formatIDR(rabResult.finishing)}</span>
                </div>

                <div className="flex justify-between items-center py-2">
                  <span className="text-zinc-400 flex items-center gap-1.5 font-sans">
                    <span className="w-2 h-2 rounded-full bg-zinc-400 shrink-0" />
                    Sistem Perpipaan & Elektrikal MEP (10%)
                  </span>
                  <span className="text-white font-semibold font-mono">{formatIDR(rabResult.mep)}</span>
                </div>

              </div>

              <div className="mt-8 pt-6 border-t border-zinc-800 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => onNavigate('contact')}
                  className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs uppercase tracking-wider py-3 px-6 rounded transition-all duration-300 font-sans"
                >
                  Ajukan Draft RAB Ini ke Admin WA →
                </button>
                <a
                  href={`https://wa.me/6287838727494?text=Halo%20Sarana%20Mega%20Konstruksi,%20saya%20ingin%20berkonsultasi%20mengenai%20pembangunan%20rumah%20seluas%20${luasBangunan}%20m²%20${jumlahLantai}%20lantai%20dengan%20kualitas%20${kualitasMaterial}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-zinc-950 border border-zinc-850 text-zinc-300 hover:text-white hover:bg-zinc-900 font-bold text-xs uppercase tracking-wider py-3 px-6 rounded transition-all duration-300 font-sans"
                >
                  Konsultasi Langsung WhatsApp
                </a>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 5. BRAND TESTIMONIALS (3 VERTICAL ON MOBILE AS MANDATED) */}
      <section className="w-full bg-zinc-900 py-20 border-t border-zinc-850">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-orange-500 font-mono tracking-widest text-xs uppercase font-extrabold block mb-2">
              APRESIASI KLIEN YOGYAKARTA
            </span>
            <h2 className="text-2xl md:text-3xl font-black uppercase text-white tracking-widest">
              TESTIMONAL MITRA KELUARGA SMK
            </h2>
            <div className="w-20 h-1 bg-orange-600 mx-auto mt-4" />
          </div>

          {/* Testimonial stack - vertical on mobile, clean grid on tablet/desktop */}
          <div className="flex flex-col md:grid md:grid-cols-3 gap-8">
            
            <div className="bg-zinc-950 p-6 md:p-8 rounded-xl border border-zinc-850/80 shadow-md relative group hover:border-orange-500/40 transition-all duration-300">
              <Quote className="absolute right-4 top-4 w-10 h-10 text-orange-600/10 shrink-0 select-none group-hover:text-orange-600/30 transition-colors" />
              <div className="flex gap-1 text-orange-500 text-sm mb-4">
                {"★★★★★".split("").map((str, i) => <span key={i}>{str}</span>)}
              </div>
              <p className="text-xs md:text-sm text-zinc-300 italic leading-relaxed font-light mb-6">
                "Ketika berencana merenovasi cafe kami di Sleman, kami awalnya khawatir akan estimasi pengerjaan yang lambat. Namun Sarana Mega Konstruksi membuktikannya sebaliknya. Tim insinyurnya sangat andal dan hasil daktilitas finishing kayu gebyok interior sangat memukau!"
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-zinc-850">
                <div className="w-10 h-10 rounded-full bg-orange-600 text-white font-extrabold flex items-center justify-center font-sans text-xs">
                  AN
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white font-sans uppercase">Aria Nugroho</h4>
                  <p className="text-[10px] text-zinc-500 font-mono">Owner Java Cafe, Sleman</p>
                </div>
              </div>
            </div>

            <div className="bg-zinc-950 p-6 md:p-8 rounded-xl border border-zinc-850/80 shadow-md relative group hover:border-orange-500/40 transition-all duration-300">
              <Quote className="absolute right-4 top-4 w-10 h-10 text-orange-600/10 shrink-0 select-none group-hover:text-orange-600/30 transition-colors" />
              <div className="flex gap-1 text-orange-500 text-sm mb-4">
                {"★★★★★".split("").map((str, i) => <span key={i}>{str}</span>)}
              </div>
              <p className="text-xs md:text-sm text-zinc-300 italic leading-relaxed font-light mb-6">
                "Pembangunan villa keluarga dari nol hingga sempurna diselesaikan tepat waktu bahkan lebih cepat dari perkiraan SPK tertulis. Spek semen instan cor kokoh sekali. Sangat direkomendasikan untuk jasa bangun rumah baru di Yogyakarta."
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-zinc-850">
                <div className="w-10 h-10 rounded-full bg-orange-600 text-white font-extrabold flex items-center justify-center font-sans text-xs">
                  DK
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white font-sans uppercase">Dr. Kusuma</h4>
                  <p className="text-[10px] text-zinc-500 font-mono">Ketua Yayasan Lansia, Bantul</p>
                </div>
              </div>
            </div>

            <div className="bg-zinc-950 p-6 md:p-8 rounded-xl border border-zinc-850/80 shadow-md relative group hover:border-orange-500/40 transition-all duration-300">
              <Quote className="absolute right-4 top-4 w-10 h-10 text-orange-600/10 shrink-0 select-none group-hover:text-orange-600/30 transition-colors" />
              <div className="flex gap-1 text-orange-500 text-sm mb-4">
                {"★★★★★".split("").map((str, i) => <span key={i}>{str}</span>)}
              </div>
              <p className="text-xs md:text-sm text-zinc-300 italic leading-relaxed font-light mb-6">
                "Kalkulator RAB di web ini sangat mendekati harga rill saat mengajukan proposal ke lapangan. Transparansi seperti ini yang melahirkan ketenangan. Saya tidak ragu bermitra kembali dengan Pak Hendra di proyek berikutnya."
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-zinc-850">
                <div className="w-10 h-10 rounded-full bg-orange-600 text-white font-extrabold flex items-center justify-center font-sans text-xs">
                  RS
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white font-sans uppercase">Rina Susanti</h4>
                  <p className="text-[10px] text-zinc-500 font-mono">Ibu Rumah Tangga, Bantul</p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 6. FAQ SECTIONS - MINI ACCORDION */}
      <section className="w-full bg-zinc-950 py-20 border-t border-zinc-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          
          <div className="text-center mb-12">
            <span className="text-orange-500 font-mono tracking-widest text-xs uppercase font-extrabold block mb-2">
              KONSULTASI SOLUTIF
            </span>
            <h2 className="text-2xl md:text-3xl font-black uppercase text-white tracking-widest">
              PERTANYAAN UMUM CALON KLIEN
            </h2>
            <div className="w-20 h-1 bg-orange-600 mx-auto mt-4" />
          </div>

          <div className="space-y-4">
            {homeFAQs.map((faq, idx) => (
              <div 
                key={idx}
                className="bg-zinc-900 rounded-lg border border-zinc-850 overflow-hidden transition-all duration-300"
              >
                <button
                  type="button"
                  onClick={() => setFaqOpen(faqOpen === idx ? null : idx)}
                  className="w-full text-left p-5 flex items-center justify-between text-white font-semibold font-sans text-xs sm:text-sm hover:bg-zinc-850/60 transition-colors focus:outline-none"
                >
                  <span className="pr-4 uppercase tracking-wide leading-relaxed font-bold">{faq.question}</span>
                  <span className={`text-orange-500 text-lg font-bold shrink-0 transition-transform duration-300 ${faqOpen === idx ? 'rotate-45' : ''}`}>
                    ＋
                  </span>
                </button>
                
                <AnimatePresence>
                  {faqOpen === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="p-5 pt-0 text-xs text-zinc-400 leading-relaxed border-t border-zinc-850/40 bg-zinc-950/40">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <button
              onClick={() => onNavigate('faq')}
              className="inline-flex items-center gap-1 text-xs text-orange-500 font-mono tracking-wider hover:text-white uppercase font-bold focus:outline-none"
            >
              Lihat Seluruh FAQ & Aturan Pengerjaan <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>
      </section>

      {/* 7. HOME ARTICLES SECTION (UP TO 3) */}
      <section className="w-full bg-zinc-900 py-20 border-t border-zinc-850">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="text-orange-500 font-mono tracking-widest text-xs uppercase font-extrabold block mb-2">
                INSIGHT KONSTRUKSI
              </span>
              <h2 className="text-2xl md:text-3xl font-black uppercase text-white tracking-widest">
                ARTIKEL & PANDUAN REKAYASA
              </h2>
            </div>
            
            <button
              onClick={() => onNavigate('faq')} // FAQ and articles listed
              className="mt-4 md:mt-0 inline-flex items-center gap-1.5 text-xs text-orange-500 font-bold uppercase tracking-widest hover:text-white"
            >
              Baca Seluruh Artikel Sipil →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {ARTICLES.slice(0, 3).map((art) => (
              <article 
                key={art.id}
                className="bg-zinc-950 rounded-lg overflow-hidden border border-zinc-850/55 flex flex-col h-full group hover:border-orange-500/30 transition-all duration-300 shadow-md"
              >
                {/* Embedded Blog Image */}
                <div className="relative aspect-video overflow-hidden">
                  <OptimizedImage 
                    src={art.image} 
                    alt={art.title}
                    wrapperClassName="w-full h-full"
                    imgClassName="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 h-48"
                  />
                  
                  {/* Category Pill Tag */}
                  <div className="absolute top-3 left-3 bg-orange-600 text-white font-mono text-[9px] font-bold px-2.5 py-1 rounded">
                    {art.tags[0]}
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 text-[10px] text-zinc-500 font-mono mb-3">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-orange-600" />
                        {art.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <User className="w-3.5 h-3.5 text-orange-600" />
                        By {art.author.split(' ').slice(-1)[0]}
                      </span>
                    </div>

                    <h3 className="font-sans font-extrabold text-sm text-white uppercase tracking-wider mb-2.5 leading-snug group-hover:text-orange-500 transition-colors line-clamp-2">
                      {art.title}
                    </h3>

                    <p className="text-zinc-450 text-[11px] leading-relaxed line-clamp-3 mb-4">
                      {art.excerpt}
                    </p>
                  </div>

                  <button
                    onClick={() => onNavigate('faq')} // Articles are hosted in FAQ view or a rich drawer
                    className="self-start inline-flex items-center gap-1 text-[11px] font-bold uppercase font-sans text-orange-500 hover:text-white tracking-widest"
                  >
                    BACA SELENGKAPNYA →
                  </button>
                </div>

              </article>
            ))}
          </div>

        </div>
      </section>

      {/* 8. HOME GLOBAL CTA BANNER */}
      <section className="w-full bg-gradient-to-br from-orange-600 to-orange-850 py-16 text-center text-white relative overflow-hidden">
        
        {/* Abstract background graphics representing building grid */}
        <div className="absolute inset-0 opacity-10" style={{ 
          backgroundImage: `linear-gradient(to right, #000 2px, transparent 2px), linear-gradient(to bottom, #000 2px, transparent 2px)`,
          backgroundSize: '40px 40px' 
        }} />

        <div className="relative z-10 max-w-4xl mx-auto px-4 flex flex-col items-center">
          
          <h3 className="font-sans font-black uppercase text-xl md:text-3xl tracking-widest leading-tight max-w-2xl mb-4">
            SIAP MEMBANGUN KARYA STRUKTURAL UTAMA ANDA?
          </h3>
          
          <p className="text-orange-100 text-xs md:text-sm font-medium tracking-wide max-w-xl mb-8 leading-relaxed">
            Dapatkan sesi survey lapangan gratis dan draft proposal RAB terperinci tanpa biaya komitmen awal bagi 5 pendaftar pertama bulan ini di wilayah Yogyakarta.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="https://wa.me/6287838727494?text=Halo%20Sarana%20Mega%20Konstruksi,%20saya%20ingin%2520konsultasi%20mengenai%20proyek%20pembangunan."
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 rounded bg-zinc-950 text-white font-bold text-xs uppercase tracking-widest border border-zinc-950 transition-all hover:bg-zinc-900 shadow-xl"
            >
              HUBUNGI ADMIN INSTAN VIA WA
            </a>
            <button
              onClick={() => onNavigate('contact')}
              className="px-8 py-3.5 rounded bg-transparent border border-white text-white font-bold text-xs uppercase tracking-widest transition-all hover:bg-white/10"
            >
              ISI FORM KONSULTASI ONLINE
            </button>
          </div>

        </div>
      </section>

    </div>
  );
}
