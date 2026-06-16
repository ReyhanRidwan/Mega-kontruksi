import { motion } from 'motion/react';
import { 
  Building2, 
  Layers, 
  Compass, 
  HardHat, 
  ArrowRight, 
  ShieldCheck, 
  CheckCircle2, 
  Timer, 
  CircleDollarSign,
  HeartHandshake
} from 'lucide-react';
import { IMAGES } from '../../constants/images';
import OptimizedImage from '../OptimizedImage';

interface ServicesViewProps {
  onNavigate: (tab: string) => void;
}

export default function ServicesView({ onNavigate }: ServicesViewProps) {
  
  const servicesList = [
    {
      id: "ser-1",
      title: "BANGUN RUMAH BARU DARI NOL",
      description: "Layanan pembangunan residensial mewah dan minimalis yang menyeluruh. Kami menangani seluruh tahapan konstruksi rill dari pematangan lahan awal hingga penyerahan kunci.",
      image: IMAGES.services.bangunBaru,
      icon: Building2,
      features: [
        "Sondir penyelidikan daya dukung tanah keras gratis di Yogyakarta.",
        "Pembuatan Gambar Kerja Arsitektur & Sipil (DED) lengkap.",
        "Rekayasa struktur beton bertulang K-300 yang tahan gempa.",
        "Pengawasan harian berkala oleh Insinyur Sipil profesional.",
        "Pelaporan grafik S-curve berkala sehingga pengerjaan tepat waktu."
      ],
      timeframe: "Pengerjaan 4 - 7 Bulan",
      warranty: "Garansi Struktur Permanen 365 Hari"
    },
    {
      id: "ser-2",
      title: "RENOVASI DAN REHABILITASI TOTAL",
      description: "Ubah rumah tua yang usang, lembab, atau bocor menjadi hunian bergaya minimalis modern yang benderang, bersih, serta kokoh secara struktural.",
      image: IMAGES.services.renovasi,
      icon: Layers,
      features: [
        "Pembongkaran sekat ruang sumpek dng teknologi balok gantung.",
        "Perbaikan total atap bocor menggunakan waterproofing membran bakar.",
        "Pengerjaan peninggian dinding cor dak beton lantai tambahan.",
        "Pemasangan keramik, granit tile, & marmer dng jaminan lurus presisi.",
        "Pembenahan sistem kelistrikan & perpipaan air kotor (MEP) menyeluruh."
      ],
      timeframe: "Pengerjaan 1 - 3 Bulan",
      warranty: "Garansi Kebocoran Atap 180 Hari"
    },
    {
      id: "ser-3",
      title: "DESAIN ARSITEKTUR & PENATAAN INTERIOR",
      description: "Padukan estetika visual futuristik dengan fungsionalitas ruang yang efisien. Kami melahirkan layout tata cahaya dan mebel yang memicu kenyamanan optimal.",
      image: IMAGES.services.arsitektur,
      icon: Compass,
      features: [
        "Visualisasi 3D Rendering photorealistic berkualitas rendering tinggi.",
        "Pemilihan palet warna cat & material sesuai suasana (Mood Board).",
        "Kustomisasi kitchen set, wardrobe, backdrop TV kayu jati/multiplex HPL.",
        "Tata lampu indirect drop ceiling bergaya hangat elegan.",
        "Optimalisasi mebel multifungsi untuk konsep rumah minimalis."
      ],
      timeframe: "Pengerjaan 2 - 4 Minggu",
      warranty: "Garansi Kualitas Presisi Furnitur"
    },
    {
      id: "ser-4",
      title: "MANAJEMEN & PENGAWASAN SIPIL",
      description: "Bagi Anda yang ingin mengasuransikan kelancaran proyek mandiri. Jasa audit teknis lapangan independen untuk menjamin kesesuaian mutu material.",
      image: IMAGES.services.manajemen,
      icon: HardHat,
      features: [
        "Audit berkala kualitas pembesian, pembengkokan sengkang & ketebalan cor.",
        "Pengujian material semen, besi tulangan SNI, dan kualitas aspal.",
        "Manajemen rantai pasokan bahan bangunan demi mencegah inflasi/markup.",
        "Inspeksi serah terima akhir (Handover Checklist) mencakup 150+ titik.",
        "Pendampingan perizinan IMB / PBG (Persetujuan Bangunan Gedung) Sleman."
      ],
      timeframe: "Durasi Sesuai Kontrak Lapangan",
      warranty: "Jaminan Mutu Manajemen Konstruksi"
    }
  ];

  return (
    <div className="w-full">
      
      {/* 1. COMPACT ELEGANT SERVICES HEADER */}
      <section className="relative w-full bg-zinc-950 py-20 border-b border-zinc-900 text-center">
        
        {/* Architectural drafting background style */}
        <div className="absolute inset-0 opacity-10" style={{ 
          backgroundImage: `radial-gradient(#EA580C 1px, transparent 1px), linear-gradient(to right, #ffffff05 1px, transparent 1px), linear-gradient(to bottom, #ffffff05 1px, transparent 1px)`,
          backgroundSize: '20px 20px, 40px 40px, 40px 40px' 
        }} />

        <div className="relative z-10 max-w-4xl mx-auto px-4">
          
          <span className="text-orange-500 font-mono tracking-widest text-xs uppercase font-extrabold block mb-2">
            KOMPETENSI SPESIFIK SMK
          </span>
          
          <h2 className="font-sans text-2xl sm:text-4xl font-black uppercase text-white tracking-widest mb-4">
            SOLUSI SPESIALIS KONSTRUKSI INTEGRITAS
          </h2>
          
          <div className="w-20 h-1 bg-orange-600 mx-auto mt-4 mb-6" />

          <p className="text-zinc-400 text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed font-light italic">
            "Kami menyinergikan ketepatan gambar rancangan arsitek dengan disiplin ilmu rekayasa sipil lapangan untuk menghadirkan kualitas terbaik."
          </p>

        </div>
      </section>

      {/* 2. SERVICES GRID: 2 COLUMNS WITH EXTRA SHADOW HOVER EFFECT */}
      <section className="w-full bg-zinc-950 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {servicesList.map((ser) => {
              const IconComp = ser.icon;
              return (
                <motion.div
                  key={ser.id}
                  whileHover={{ y: -8 }}
                  className="bg-zinc-900 border border-zinc-850 rounded-xl overflow-hidden shadow-md hover:shadow-2xl hover:shadow-orange-950/15 duration-300 text-left flex flex-col justify-between"
                >
                  <div>
                    {/* Header Image for Service */}
                    <div className="relative aspect-video overflow-hidden">
                      <OptimizedImage 
                        src={ser.image} 
                        alt={ser.title}
                        wrapperClassName="w-full h-full h-56"
                        imgClassName="w-full h-full object-cover"
                      />
                      
                      {/* Floating Indicator with Label and icon */}
                      <div className="absolute top-4 left-4 bg-zinc-950/90 backdrop-blur-sm p-3.5 rounded-lg border border-zinc-800 flex items-center justify-center text-orange-500">
                        <IconComp className="w-6 h-6 text-orange-500 stroke-[1.5]" />
                      </div>
                    </div>

                    {/* Card Content body */}
                    <div className="p-6 md:p-8">
                      <h3 className="font-sans font-black text-base md:text-lg text-white uppercase tracking-wider mb-3">
                        {ser.title}
                      </h3>
                      
                      <p className="text-zinc-400 text-xs md:text-sm leading-relaxed font-light mb-6">
                        {ser.description}
                      </p>

                      <div className="w-12 h-1 bg-orange-600 mb-6" />

                      <h4 className="text-[10px] text-zinc-500 font-mono tracking-widest uppercase font-bold mb-4">
                        CAKUPAN SPESIFIK & FITUR UTAMA:
                      </h4>

                      {/* Bullet points feature list */}
                      <ul className="space-y-3 mb-8">
                        {ser.features.map((feat, fIdx) => (
                          <li key={fIdx} className="flex items-start gap-2.5">
                            <span className="text-orange-500 shrink-0 text-xs mt-1">
                              ✔
                            </span>
                            <span className="text-xs sm:text-sm text-zinc-300 font-medium leading-relaxed">
                              {feat}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Card Bottom Meta Specs */}
                  <div className="p-6 md:px-8 border-t border-zinc-850/80 bg-zinc-950/40 flex flex-wrap gap-4 items-center justify-between font-mono text-[11px]">
                    <div className="flex items-center gap-1.5 text-zinc-400">
                      <Timer className="w-4 h-4 text-orange-600" />
                      <span>{ser.timeframe}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-zinc-400">
                      <ShieldCheck className="w-4 h-4 text-orange-600" />
                      <span className="font-semibold text-orange-400">{ser.warranty}</span>
                    </div>
                  </div>

                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 3. CORE BENEFITS WITH LARGE ANIMATION FEEL */}
      <section className="w-full bg-zinc-900 py-20 border-t border-zinc-850">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-orange-500 font-mono tracking-widest text-xs uppercase font-extrabold block mb-2">
              JAMINAN KUALITAS KAMI
            </span>
            <h2 className="text-2xl md:text-3xl font-black uppercase text-white tracking-widest">
              JANJI INTEGRITAS SARANA MEGA KONSTRUKSI
            </h2>
            <div className="w-20 h-1 bg-orange-600 mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="p-6 bg-zinc-950 rounded-lg border border-zinc-850 text-left">
              <CircleDollarSign className="w-10 h-10 text-orange-500 mb-4 stroke-[1.5]" />
              <h3 className="font-sans font-extrabold text-sm text-white uppercase tracking-wider mb-2">
                Sistem Transparansi RAB
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed font-light">
                Dokumen RAB detail dan terbuka (Open Book). Semua merk semen, tipe besi, merk cat, dan tarif borongan dirinci jelas tanpa ada biaya tersembunyi apa pun.
              </p>
            </div>

            <div className="p-6 bg-zinc-950 rounded-lg border border-zinc-850 text-left">
              <ShieldCheck className="w-10 h-10 text-orange-500 mb-4 stroke-[1.5]" />
              <h3 className="font-sans font-extrabold text-sm text-white uppercase tracking-wider mb-2">
                Garansi Pemeliharaan Rill
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed font-light">
                Setiap pengerjaan dilindungi garansi tertulis resmi berstempel dan bermaterai 10.000, memberikan jaminan kelayakan struktur jika ada kelalaian teknis.
              </p>
            </div>

            <div className="p-6 bg-zinc-950 rounded-lg border border-zinc-850 text-left">
              <HeartHandshake className="w-10 h-10 text-orange-500 mb-4 stroke-[1.5]" />
              <h3 className="font-sans font-extrabold text-sm text-white uppercase tracking-wider mb-2">
                Insinyur & Pengawas Sertifikasi
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed font-light">
                Seluruh pengawasan ditangani mandiri oleh lulusan Teknik Sipil berpengalaman berlisensi SKA yang paham hukum kekuatan gempa Yogyakarta.
              </p>
            </div>

          </div>

          <div className="mt-16 text-center">
            <button
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs uppercase tracking-widest px-8 py-3.5 rounded-lg border border-orange-500 transition-all font-sans focus:outline-none"
            >
              Mulai Konsultasi & Survey Lokasi Gratis →
            </button>
          </div>

        </div>
      </section>

    </div>
  );
}
