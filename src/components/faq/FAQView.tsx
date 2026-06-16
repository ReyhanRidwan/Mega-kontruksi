import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  HelpCircle, 
  HelpCircle as HelpIcon, 
  ChevronDown, 
  BookOpen, 
  Calendar, 
  User, 
  Clock, 
  ArrowLeft,
  Share2,
  Bookmark
} from 'lucide-react';
import { ARTICLES, Article } from '../../constants/articles';

interface FAQViewProps {
  initialSelectedArticleSlug?: string;
}

export default function FAQView({ initialSelectedArticleSlug }: FAQViewProps) {
  // Tabs: FAQ Accordion or Articles List
  const [activeSubTab, setActiveSubTab] = useState<'faq' | 'articles'>('faq');
  
  // FAQ accordion category selection state
  const [activeCategory, setActiveCategory] = useState<'layanan' | 'biaya' | 'waktu'>('layanan');
  const [faqOpenState, setFaqOpenState] = useState<number | null>(null);

  // Articles reading states
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(
    initialSelectedArticleSlug 
      ? ARTICLES.find(a => a.slug === initialSelectedArticleSlug) || null 
      : null
  );

  const faqData = {
    layanan: [
      {
        q: "Apakah Sarana Mega Konstruksi melayani pengurusan IMB / PBG?",
        a: "Ya. Setiap pembangunan baru bersama kami sudah mencakup pembuatan paket gambar arsitektural lengkap, gambar teknis struktur, serta dukungan teknis penandatanganan berkas bermeterai arsitek / insinyur sipil guna kelancaran pengurusan Persetujuan Bangunan Gedung (PBG-IMB) di Sleman atau Bantul."
      },
      {
        q: "Apakah SMK menerima proyek skala renovasi kecil (seperti pasang keramik kamar mandi)?",
        a: "Fokus utama tim konstruksi sipil kami adalah pembangunan rumah tinggal dari nol, renovasi total sasis bangunan, perombakan ruko komersial, peningkatan lantai (dak gantung), serta pengerjaan interior skala menengah-keatas. Untuk itu kami menerapkan nilai minimum kontrak volume proyek."
      },
      {
        q: "Dapatkah pengerjaan fisik dilakukan di luar Daerah Istimewa Yogyakarta?",
        a: "Hingga saat ini, pengerjaan konstruksi fisik sipil kami fokuskan 100% di wilayah Yogyakarta (Sleman, Bantul, Kota Yogya, Gunungkidul, Kulonprogo) demi menjaga kerapatan kontrol kualitas harian oleh pengawas utama. Namun untuk pengerjaan paket desain arsitektur visual 3D, kami melayani daring ke seluruh penjuru Nusantara."
      }
    ],
    biaya: [
      {
        q: "Bagaimanakah sistem pembayaran yang disepakati bersama?",
        a: "Pembayaran dibagi transparan menjadi 4 atau 5 Termin berdasarkan target fisik riil pengerjaan di lapangan yang diverifikasi bersama arsitek Anda. Mulai dari pembayaran DP awal pengerjaan bowplank, disusul termin pengecoran tiang sasis kolom, penyelesaian atap plafon, hingga termin finishing handover kunci utama."
      },
      {
        q: "Apakah harga kontrak di awal mengikat 100% bebas dari tipuan markup di jalan?",
        a: "Mengikat penuh secara hukum. Biaya dalam Surat Perjanjian Pengerjaan (SPK) bermeterai mengikat 100% tanpa perubahan harga, terkecuali jika klien mengajukan addendum perubahan spesifikasi secara tertulis di tengah jalan seperti penggantian merk lantai keramik ke granit marmer slab mewah."
      },
      {
        q: "Bagaimana jika harga material konstruksi pasar melambung drastis saat berjalan?",
        a: "Itu sepenuhnya menjadi risiko operasional kami di Sarana Mega Konstruksi. Kami sudah mengantisipasi risiko fluktuasi komoditas baja pasir dng mematok kontrak persetujuan langsung ke agen distributor semen resmi di Sleman di awal waktu penandatanganan."
      }
    ],
    waktu: [
      {
        q: "Berapa lama rata-rata penyelesaian pengerjaan rumah tinggal?",
        a: "Rumah tinggal standard 1 lantai memakan waktu sekitar 90 s.d 120 Hari Kerja. Rumah tinggal berlantai 2 atau 3 dng pengerjaan dak sasis beton kompresi madya umumnya rampung dalam jangka 150 s.d 210 Hari Kerja s/d handover."
      },
      {
        q: "Apakah ada denda resmi jika pengerjaan terlambat dari tanggal limit di SPK?",
        a: "Tentu ada. Untuk menjamin rasa aman serta rasa tanggung jawab, kami mencantumkan klausa denda keterlambatan per hari harian proporsional dari nilai sisa kontrak jika terjadi keterlambatan karena kesalahan murni taktis di tim internal lapangan kami."
      },
      {
        q: "Bagaimanakah pengerjaan proyek saat musim hujan ekstrem di Jogja?",
        a: "Kami menjadwalkan pekerjaan inti struktural galian semen & pengecoran balok kolom di musim kemarau atau dng mendirikan tenda atap terpal pelindung khusus di atas area cor-coran sasis utama. Kami sangat patuh dng durasi pelepasan bekisting beton minimal 14 hingga 21 hari guna menjamin mutu kekerasan beton yang matang."
      }
    ]
  };

  const handleArticleClick = (art: Article) => {
    setSelectedArticle(art);
    setActiveSubTab('articles');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToArticles = () => {
    setSelectedArticle(null);
    setActiveSubTab('articles');
  };

  return (
    <div className="w-full">
      
      {/* 1. HERO HEADER BANNER WITH GRADIENT ORANGE BLUR ACCENTS */}
      <section className="relative w-full bg-zinc-950 py-20 border-b border-zinc-900 overflow-hidden text-center">
        <div className="absolute inset-0 opacity-10" style={{ 
          backgroundImage: `linear-gradient(to right, #ffffff05 1px, transparent 1px), linear-gradient(to bottom, #ffffff05 1px, transparent 1px)`,
          backgroundSize: '40px 40px' 
        }} />

        <div className="relative z-10 max-w-4xl mx-auto px-4">
          
          <span className="text-orange-500 font-mono tracking-widest text-xs uppercase font-extrabold block mb-2">
            PUSAT INFORMASI & PENGETAHUAN
          </span>

          <h2 className="font-sans text-2xl sm:text-4xl font-black uppercase text-white tracking-widest mb-4">
            FAQ & WAWASAN KONSTRUKSI TRANSFASIL
          </h2>

          <div className="w-20 h-1 bg-orange-600 mx-auto mt-4 mb-6" />

          {/* Sub Tab selector */}
          <div className="inline-flex p-1 bg-zinc-900 rounded-lg border border-zinc-800 shrink-0 font-sans text-xs">
            <button
              onClick={() => { setActiveSubTab('faq'); setSelectedArticle(null); }}
              className={`px-5 py-2.5 rounded font-black tracking-wider uppercase transition-all duration-300 ${
                activeSubTab === 'faq' && !selectedArticle
                  ? 'bg-orange-650 text-white shadow-md' 
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Pertanyaan Umum (FAQ)
            </button>
            <button
              onClick={() => setActiveSubTab('articles')}
              className={`px-5 py-2.5 rounded font-black tracking-wider uppercase transition-all duration-300 ${
                activeSubTab === 'articles' || selectedArticle
                  ? 'bg-orange-650 text-white shadow-md' 
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Artikel & Wawasan Sipil ({ARTICLES.length})
            </button>
          </div>

        </div>
      </section>

      {/* 2. MAIN ACTIVE VIEW RENDERER SECTION */}
      <section className="w-full bg-zinc-950 py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">

          {/* RENDERING THE DETAIL READ ARTICLE VIEW */}
          {selectedArticle ? (
            <div className="text-left bg-zinc-900 rounded-xl border border-zinc-805 p-6 md:p-10 shadow-2xl">
              
              <button
                onClick={handleBackToArticles}
                className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-wider text-orange-500 hover:text-white mb-8 border border-orange-500/30 hover:border-white px-4 py-2 rounded bg-zinc-950 transition-all uppercase"
              >
                <ArrowLeft className="w-4 h-4" />
                Kembali ke Seluruh Panduan
              </button>

              <div className="flex flex-wrap gap-2.5 items-center mb-4">
                {selectedArticle.tags.map((tg, idx) => (
                  <span 
                    key={idx}
                    className="px-2.5 py-1 bg-orange-600/10 text-orange-500 border border-orange-500/20 text-[10px] font-bold font-mono tracking-wider rounded uppercase"
                  >
                    {tg}
                  </span>
                ))}
              </div>

              <h1 className="font-sans font-black text-xl sm:text-3xl text-white uppercase tracking-wider mb-5 leading-tight">
                {selectedArticle.title}
              </h1>

              {/* Author description line */}
              <div className="flex flex-wrap gap-4 items-center text-xs text-zinc-400 font-mono pb-6 border-b border-zinc-800 mb-8">
                <span className="flex items-center gap-1.5">
                  <User className="w-4 h-4 text-orange-500" />
                  Ditulis Oleh: <strong className="text-zinc-200">{selectedArticle.author}</strong>
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-orange-500" />
                  Rilis: {selectedArticle.date}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-orange-500" />
                  Estimasi: {selectedArticle.readTime}
                </span>
              </div>

              {/* Rich featured illustration */}
              <div className="rounded-xl overflow-hidden mb-8 border border-zinc-800 shadow">
                <img 
                  src={selectedArticle.image} 
                  alt={selectedArticle.title}
                  className="w-full h-auto max-h-[380px] object-cover"
                />
              </div>

              {/* Parsed Text Content Paragraphs */}
              <div className="space-y-6 text-zinc-350 text-xs sm:text-sm leading-relaxed font-light">
                {selectedArticle.content.map((para, pIdx) => (
                  <p key={pIdx}>
                    {para}
                  </p>
                ))}
              </div>

              {/* Call to action card embedded internally */}
              <div className="mt-12 p-6 bg-zinc-950 rounded-lg border border-zinc-800 flex flex-col md:flex-row gap-6 items-center justify-between shadow-inner">
                <div>
                  <h4 className="font-sans font-bold text-sm text-white uppercase tracking-wide mb-1.5">
                    Konsultasikan Topik Panduan Ini Bebas Biaya
                  </h4>
                  <p className="text-zinc-500 text-xs font-light">
                    Insinyur Sipil kami siap menjabarkan saran teknis rill untuk properti pribadi Anda.
                  </p>
                </div>
                
                <a 
                  href={`https://wa.me/6287838727494?text=Halo%20Admin%20SMK,%20saya%20membaca%20artikel%20"${encodeURIComponent(selectedArticle.title)}"%20dan%20ingin%20berkonsultasi.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 px-5 inline-flex items-center justify-center rounded bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs uppercase tracking-widest transition-all whitespace-nowrap"
                >
                  Konsultasikan Topik Ini →
                </a>
              </div>

            </div>
          ) : activeSubTab === 'faq' ? (
            
            /* RENDERING THE ACCORDION FAQ PACK */
            <div className="text-left space-y-10">
              
              {/* Category buttons tabs */}
              <div className="flex justify-center gap-3 font-mono text-xs max-w-md mx-auto">
                <button
                  onClick={() => { setActiveCategory('layanan'); setFaqOpenState(null); }}
                  className={`flex-1 py-3 px-1 rounded-lg border text-center transition-all duration-300 font-bold uppercase ${
                    activeCategory === 'layanan' 
                      ? 'border-orange-500 bg-orange-600/10 text-orange-500 shadow-md shadow-orange-950/10' 
                      : 'border-zinc-850 bg-zinc-900 text-zinc-400 hover:text-white'
                  }`}
                >
                  🛠 Jasa Layanan
                </button>
                <button
                  onClick={() => { setActiveCategory('biaya'); setFaqOpenState(null); }}
                  className={`flex-1 py-3 px-1 rounded-lg border text-center transition-all duration-300 font-bold uppercase ${
                    activeCategory === 'biaya' 
                      ? 'border-orange-500 bg-orange-600/10 text-orange-500 shadow-md shadow-orange-950/10' 
                      : 'border-zinc-850 bg-zinc-900 text-zinc-400 hover:text-white'
                  }`}
                >
                  💰 Anggaran Biaya
                </button>
                <button
                  onClick={() => { setActiveCategory('waktu'); setFaqOpenState(null); }}
                  className={`flex-1 py-3 px-1 rounded-lg border text-center transition-all duration-300 font-bold uppercase ${
                    activeCategory === 'waktu' 
                      ? 'border-orange-500 bg-orange-600/10 text-orange-500 shadow-md shadow-orange-950/10' 
                      : 'border-zinc-850 bg-zinc-900 text-zinc-400 hover:text-white'
                  }`}
                >
                  ⏳ Durasi Waktu
                </button>
              </div>

              {/* Accordion container */}
              <div className="space-y-4 max-w-4xl mx-auto pt-6">
                {faqData[activeCategory].map((faq, idx) => (
                  <div 
                    key={idx}
                    className="bg-zinc-900 rounded-xl border border-zinc-805 overflow-hidden transition-all duration-300 hover:border-zinc-700 shadow"
                  >
                    <button
                      type="button"
                      onClick={() => setFaqOpenState(faqOpenState === idx ? null : idx)}
                      className="w-full text-left p-5 sm:p-6 flex items-center justify-between text-white font-bold font-sans text-xs sm:text-sm hover:bg-zinc-850/40 transition-colors focus:outline-none"
                    >
                      <span className="pr-4 uppercase tracking-wide leading-relaxed">{faq.q}</span>
                      <ChevronDown className={`w-4 h-4 text-orange-500 transition-transform duration-300 shrink-0 ${
                        faqOpenState === idx ? 'rotate-180' : ''
                      }`} />
                    </button>

                    <AnimatePresence>
                      {faqOpenState === idx && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <div className="p-6 pt-0 text-xs sm:text-sm text-zinc-400 leading-relaxed border-t border-zinc-850/40 bg-zinc-950/45 font-light">
                            {faq.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>

            </div>
          ) : (
            
            /* RENDERING ALL 5 ARTICLES BLOG POSTS */
            <div className="text-left space-y-8 max-w-4xl mx-auto">
              {ARTICLES.map((art) => (
                <div 
                  key={art.id}
                  className="bg-zinc-900 rounded-xl overflow-hidden border border-zinc-805 flex flex-col md:flex-row hover:border-orange-500/25 duration-300 shadow group cursor-pointer"
                  onClick={() => handleArticleClick(art)}
                >
                  {/* Left Column side image */}
                  <div className="md:w-1/3 aspect-video md:aspect-auto md:h-52 overflow-hidden bg-zinc-800 shrink-0">
                    <img 
                      src={art.image} 
                      alt={art.title} 
                      className="w-full h-full object-cover group-hover:scale-103 duration-500"
                    />
                  </div>

                  {/* Right Column side body */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Tags row */}
                      <div className="flex gap-1.5 items-center mb-2 text-[10px] text-zinc-500 font-mono">
                        <Bookmark className="w-3.5 h-3.5 text-orange-500" />
                        <span className="uppercase tracking-wider font-semibold text-orange-500">{art.tags[0]}</span>
                        <span>•</span>
                        <span>{art.date}</span>
                      </div>

                      <h3 className="font-sans font-black text-sm text-white uppercase tracking-wider mb-2 leading-snug group-hover:text-orange-500 transition-colors line-clamp-2">
                        {art.title}
                      </h3>

                      <p className="text-zinc-400 text-xs leading-relaxed line-clamp-2 mb-4 font-light">
                        {art.excerpt}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-zinc-850 text-xs font-mono text-zinc-500">
                      <span>By Insinyur SMK</span>
                      <span className="text-orange-600 font-bold group-hover:text-orange-500 flex items-center gap-1">
                        BACA SEKARANG <BookOpen className="w-4 h-4 ml-0.5" />
                      </span>
                    </div>

                  </div>

                </div>
              ))}
            </div>

          )}

        </div>
      </section>

      {/* 3. FOOTER QUESTION CTA SECTION */}
      <section className="w-full bg-zinc-900 py-16 border-t border-zinc-850 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <HelpIcon className="w-12 h-12 text-orange-600/30 mx-auto mb-4" />
          
          <h3 className="font-sans font-black text-xl md:text-2xl text-white uppercase tracking-widest mb-3 leading-snug">
            MAU BERTANYA MASALAH LAINNYA?
          </h3>

          <p className="text-zinc-400 text-xs md:text-sm leading-relaxed max-w-md mx-auto mb-8 font-light">
            Tim layanan dan insinyur lapangan kami selalu siap menanggapi pertanyaan seputar konstruksi bangunan Anda melalui layanan pesan WhatsApp aktif 24/7.
          </p>

          <a
            href="https://wa.me/6287838727494?text=Halo%2520Admin%20Sarana%20Mega%20Konstruksi,%20saya%20ingin%20mengajukan%2520pertanyaan."
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3.5 rounded bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs uppercase tracking-widest border border-orange-500 transition-all font-sans focus:outline-none"
          >
            TANYA JAWAB LIVE CHAT WHATSAPP →
          </a>
        </div>
      </section>

    </div>
  );
}
