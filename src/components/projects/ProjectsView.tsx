import { motion } from 'motion/react';
import { 
  Wrench, 
  Layers, 
  MapPin, 
  Calendar, 
  Tag, 
  ExternalLink,
  ShieldCheck,
  Check,
  HardHat
} from 'lucide-react';
import { IMAGES } from '../../constants/images';
import BeforeAfterSlider from '../BeforeAfterSlider';
import ProjectCarousel from '../ProjectCarousel';

// Static comprehensive projects definition matching the schema
const PROJECTS_DATA = [
  {
    id: "proj-1",
    title: "REHABILITASI TOTAL VILLA ELEGAN MINIMALIS",
    location: "Sleman, D.I. Yogyakarta",
    year: "2026",
    tag: "RESIDENSIAL PREMIUM",
    beforeImage: IMAGES.projects.project1.before,
    afterImage: IMAGES.projects.project1.after,
    gallery: IMAGES.projects.project1.gallery,
    italicChallenge: "Tantangan: Struktur awal tanah lapuk dan pondasi miring yang rawan ambruk akibat kontur aliran air bawah tanah.",
    italicSolution: "Solusi: Cor sloof beton bertulang kompresi tinggi serta pemakuan pancang baja mikro agar tahan gempa teruji.",
    specifications: [
      { label: "Luas Bangunan", value: "240 m²" },
      { label: "Waktu Pengerjaan", value: "120 Hari Kerja" },
      { label: "Material Utama", value: "Beton K-300 & Kusen Alumunium Powder Coating" }
    ],
    features: [
      "Struktur Beton Bertulang Kolom Diperkuat Ganda",
      "Pemasangan Granit Tile Polished Bebas Noda",
      "Plafon Drop Ceiling dengan LED Downlight hangat"
    ]
  },
  {
    id: "proj-2",
    title: "TRANSFORMASI INTERIOR CAFE & WORKSPACE MODERN",
    location: "Papringan, Depok, Sleman",
    year: "2025",
    tag: "KOMERSIAL",
    beforeImage: IMAGES.projects.project2.before,
    afterImage: IMAGES.projects.project2.after,
    gallery: IMAGES.projects.project2.gallery,
    italicChallenge: "Tantangan: Ruang terbatas dengan pencahayaan minim yang terkesan sumpek, pengap, dan lembab.",
    italicSolution: "Solusi: Pembuatan void sirkulasi udara open-ventilation menggunakan atap transparan spandek pasir peredam bising.",
    specifications: [
      { label: "Luas Area", value: "180 m²" },
      { label: "Waktu Pengerjaan", value: "90 Hari Kerja" },
      { label: "Material Utama", value: "Baja Welded, Wood Panel & Kaca Tempered 10mm" }
    ],
    features: [
      "Sistem Sirkulasi Alami dengan Void Tinggi",
      "Aksen Dinding Terbuka Industrial Minimalis",
      "Instalasi Kelistrikan Aman Tersembunyi (Concealed MEP)"
    ]
  },
  {
    id: "proj-3",
    title: "PENINGKATAN RUMAH TINGGAL KLASIK TAHAN GEMPA",
    location: "Caturtunggal, Sleman",
    year: "2025",
    tag: "REHABILITASI STRUKTUR",
    beforeImage: IMAGES.projects.project3.before,
    afterImage: IMAGES.projects.project3.after,
    gallery: IMAGES.projects.project3.gallery,
    italicChallenge: "Tantangan: Pembagian partisi ruangan rumah tua berantakan disertai atap bocor parah yang merusak dinding bata.",
    italicSolution: "Solusi: Pembongkaran sekat masif diganti balok kantilever kokoh serta instalasi atap bitumen anti-asbes.",
    specifications: [
      { label: "Luas Bangunan", value: "320 m²" },
      { label: "Waktu Pengerjaan", value: "150 Hari Kerja" },
      { label: "Material Utama", value: "Baja Ringan Bluescope & Genteng Bitumen Aspal" }
    ],
    features: [
      "Optimalisasi Tata Letak Open-space Mewah",
      "Waterproofing Solid Multi-layer Garansi 5 Tahun",
      "Finishing Daun Pintu Kayu Jati Godean Finishing Melamine"
    ]
  }
];

interface ProjectsViewProps {
  onNavigate: (tab: string) => void;
}

export default function ProjectsView({ onNavigate }: ProjectsViewProps) {
  return (
    <div className="w-full">
      
      {/* 1. HERO HEADER WITH FULL ORANGE BACKGROUND & BLUR DECORATIVE EFFECT */}
      <section className="relative w-full bg-gradient-to-r from-orange-600 to-orange-800 py-20 overflow-hidden">
        
        {/* Blur Decorative Orbs */}
        <div className="absolute -top-12 -left-12 w-64 h-64 bg-orange-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" />
        <div className="absolute -bottom-12 -right-12 w-80 h-80 bg-orange-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30" />
        
        {/* Grid Overlay */}
        <div className="absolute inset-0 opacity-10" style={{ 
          backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
          backgroundSize: '30px 30px' 
        }} />

        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          
          <div className="inline-flex items-center gap-2 mb-3 bg-zinc-950/70 py-1.5 px-4 rounded-full border border-orange-500/20 backdrop-blur-md">
            <Wrench className="w-4 h-4 text-orange-500" />
            <span className="text-[10px] sm:text-xs font-mono font-bold tracking-widest text-orange-400 uppercase leading-none">
              Portofolio Konstruksi Yogyakarta
            </span>
          </div>

          <h2 className="font-sans text-2xl sm:text-4xl lg:text-5xl font-black uppercase text-white tracking-widest mb-4">
            DAFTAR MAHAKARYA PEMBANGUNAN KAMI
          </h2>

          <p className="text-orange-100 text-xs sm:text-sm font-medium tracking-wide max-w-2xl mx-auto italic">
            "Kumpulan rekayasa struktur yang kokoh, berpresisi tinggi, dan dikerjakan penuh tanggung jawab dari Sleman untuk generasi mendatang."
          </p>

        </div>
      </section>

      {/* 2. SPECIFIC PROJECT SECTION LIST (Left Info, Right Visual/Slider + Carousel) */}
      <section className="w-full bg-zinc-950 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-32">
          
          {PROJECTS_DATA.map((proj, idx) => (
            <div 
              key={proj.id}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-start ${
                idx % 2 !== 0 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              
              {/* Left Column: Project Info (Desktop) / Top Section (Mobile) */}
              <div className={`lg:col-span-5 text-left ${
                idx % 2 !== 0 ? 'lg:order-last' : ''
              }`}>
                
                {/* Meta details */}
                <div className="flex flex-wrap gap-2.5 items-center mb-4">
                  <span className="px-3 py-1 bg-orange-600/10 text-orange-500 border border-orange-500/20 font-mono text-[10px] font-bold tracking-wider rounded uppercase">
                    {proj.tag}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs text-zinc-500 font-mono">
                    <MapPin className="w-3.5 h-3.5 text-orange-600" />
                    <span>{proj.location}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-zinc-500 font-mono">
                    <Calendar className="w-3.5 h-3.5 text-orange-600" />
                    <span>{proj.year}</span>
                  </div>
                </div>

                <h3 className="font-sans font-black text-lg sm:text-2xl text-white uppercase tracking-wider mb-4 leading-tight">
                  {proj.title}
                </h3>
                
                <div className="w-16 h-1 bg-orange-600 mb-6" />

                {/* Challenges & Solutions (Mandated Italic block) */}
                <div className="bg-zinc-900 border-l-4 border-orange-600 p-4 rounded-r-lg mb-6 shadow">
                  <p className="text-zinc-300 text-xs leading-relaxed italic font-light mb-2.5">
                    {proj.italicChallenge}
                  </p>
                  <p className="text-orange-500 text-xs leading-relaxed italic font-bold">
                    {proj.italicSolution}
                  </p>
                </div>

                {/* Grid of basic specs */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6 bg-zinc-900/60 p-4 rounded-lg border border-zinc-850/60">
                  {proj.specifications.map((spec, sIdx) => (
                    <div key={sIdx} className="text-left">
                      <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-wider">{spec.label}</p>
                      <p className="text-xs text-zinc-200 font-bold mt-0.5">{spec.value}</p>
                    </div>
                  ))}
                </div>

                {/* Premium points check */}
                <div className="space-y-2 mb-6">
                  {proj.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-orange-500 shrink-0 stroke-[2.5]" />
                      <span className="text-xs sm:text-sm text-zinc-300 font-medium">{feat}</span>
                    </div>
                  ))}
                </div>

              </div>

              {/* Right Column: Visual (Desktop) - Before-After Slider & Carousel beneath */}
              <div className="lg:col-span-7 space-y-6">
                
                {/* 1. Before After Slider */}
                <div className="p-2 border border-zinc-800 rounded-xl bg-zinc-900/40">
                  <BeforeAfterSlider 
                    beforeImage={proj.beforeImage}
                    afterImage={proj.afterImage}
                    beforeLabel="FOTO AWAL"
                    afterLabel="PASCA AKHIR (SMK)"
                  />
                </div>

                {/* 2. Detail Gallery Slideshow */}
                <div className="pt-2">
                  <p className="text-[10px] text-zinc-500 font-mono tracking-widest uppercase font-bold text-center mb-4 flex items-center justify-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-orange-500" />
                    GALERI DETAIL PEKERJAAN PROGRESIF (AUTO-SLIDE 3 DETIK)
                  </p>
                  <ProjectCarousel images={proj.gallery} />
                </div>

              </div>

            </div>
          ))}

        </div>
      </section>

      {/* 3. BOTTOM PAGE CTA FOR PROJECTS PAGE */}
      <section className="w-full bg-zinc-900 py-16 border-t border-zinc-850 text-center">
        <div className="max-w-4xl mx-auto px-4">
          
          <div className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-orange-950/60 border border-orange-500/20 text-orange-500 mb-4 animate-bounce">
            <HardHat className="w-6 h-6 text-orange-500" />
          </div>

          <h3 className="font-sans font-black text-xl md:text-2xl text-white uppercase tracking-wider mb-3 leading-snug">
            INGIN MEWUJUDKAN PROYEK IMPIAN ANDA SEKARANG?
          </h3>

          <p className="text-zinc-400 text-xs md:text-sm leading-relaxed max-w-xl mx-auto mb-8 font-light">
            Kami siap memandu konsultasi, survey pengukuran detail lokasi Anda di Yogyakarta, dan presentasi opsi RAB secara gratis tanpa ikatan awal apapun.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <a
              href="https://wa.me/6287838727494?text=Halo%20Sarana%20Mega%20Konstruksi,%20saya%20tertarik%20dengan%20proyek%20portofolio%20Anda."
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs uppercase tracking-widest border border-orange-500 transition-all font-sans"
            >
              KONSULTASI WA LANGSUNG
            </a>
            <button
              onClick={() => onNavigate('contact')}
              className="px-6 py-3 rounded bg-zinc-950 border border-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-900 font-bold text-xs uppercase tracking-widest transition-all font-sans"
            >
              ISI FORM PROPOSAL PROYEK
            </button>
          </div>

        </div>
      </section>

    </div>
  );
}
