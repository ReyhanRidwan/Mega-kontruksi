import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle,
  Building, 
  ShieldCheck,
  Compass,
  HardHat
} from 'lucide-react';
import { IMAGES } from '../../constants/images';

export default function ContactView() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    nama: '',
    phone: '',
    luas: '100',
    jenis: 'Bangun Baru',
    pesan: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nama || !formData.phone) {
      alert("Silakan isi nama dan No WhatsApp/Telp terlebih dahulu.");
      return;
    }
    
    // Redirect to real WhatsApp API draft message!
    const waText = `Halo Sarana Mega Konstruksi, saya *${formData.nama}* (telp: ${formData.phone}). Saya ingin berkonsultasi mengenai proyek *${formData.jenis}* dengan kisaran luas bangunan *${formData.luas} m²*.\n\nDetail Kebutuhan:\n"${formData.pesan || 'Consul awal'}"`;
    const waUrl = `https://wa.me/6287838727494?text=${encodeURIComponent(waText)}`;
    
    setFormSubmitted(true);
    setTimeout(() => {
      window.open(waUrl, '_blank');
      setFormSubmitted(false);
    }, 1500);
  };

  const plainGoogleMapLink = "https://maps.google.com/?q=Jl.+Wuluh+No.6c,+Papringan,+Caturtunggal,+Kec.+Depok,+Sleman,+Yogyakarta";

  return (
    <div className="w-full">
      
      {/* 1. HERO DESCRIPTION CONTACT */}
      <section className="relative w-full bg-zinc-950 py-16 text-center border-b border-zinc-900">
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <span className="text-orange-500 font-mono tracking-widest text-xs uppercase font-extrabold block mb-2">
            GERBANG KONSULTASI AKTIF
          </span>
          <h2 className="font-sans text-2xl sm:text-4xl font-black uppercase text-white tracking-widest mb-4">
            MULAI DISKUSI DAN SURVEY PROPERTI
          </h2>
          <div className="w-20 h-1 bg-orange-600 mx-auto mt-4 mb-4" />
          <p className="text-zinc-400 text-xs sm:text-sm font-light max-w-2xl mx-auto italic">
            "Sampaikan impian hunian Anda. Tim insinyur lapangan kami siap meninjau lokasi, menghitung estimasi RAB, dan mempresentasikan rancangan tanpa dipungut biaya awal."
          </p>
        </div>
      </section>

      {/* 2. TWO COLUMN LAYOUT: LEFT CONTACS INFO BOX, RIGHT CLEAN INPUT FORM */}
      <section className="w-full bg-zinc-950 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            
            {/* Left Column: Contacts Info in Elegant Zinc-900 Box */}
            <div className="lg:col-span-5 bg-zinc-900 border border-zinc-805 rounded-xl p-8 flex flex-col justify-between text-left shadow-xl relative overflow-hidden">
              {/* Blur decorative light background accent */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-orange-650 rounded-full mix-blend-multiply filter blur-3xl opacity-5" />
              
              <div>
                <h3 className="font-sans font-black text-sm tracking-wider uppercase text-orange-500 mb-6 flex items-center gap-2">
                  <Building className="w-4 h-4 text-orange-500" />
                  KANTOR PUSAT KOORDINASI
                </h3>

                <h4 className="font-sans font-black text-lg md:text-xl text-white uppercase tracking-wider mb-2">
                  SARANA MEGA KONSTRUKSI
                </h4>
                
                <p className="text-zinc-400 text-xs leading-relaxed font-light mb-8 pb-6 border-b border-zinc-850">
                  Layanan konstruksi sipil mandiri berasas presisi tinggi dan transparansi rill di wilayah Daerah Istimewa Yogyakarta. Upah pengerjaan teratur dan spek material terjamin.
                </p>

                {/* Contacts Row items list */}
                <div className="space-y-6">
                  
                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded bg-zinc-950 border border-zinc-805 flex items-center justify-center text-orange-500 shrink-0">
                      <Phone className="w-4 h-4 text-orange-500" />
                    </div>
                    <div>
                      <h5 className="text-[10px] text-zinc-500 font-mono tracking-widest uppercase font-bold">WHATSAPP / TELEPON DIRECT</h5>
                      <p className="text-sm font-bold text-white font-mono mt-0.5">+62 878-3872-7494</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded bg-zinc-950 border border-zinc-805 flex items-center justify-center text-orange-500 shrink-0">
                      <Mail className="w-4 h-4 text-orange-500" />
                    </div>
                    <div>
                      <h5 className="text-[10px] text-zinc-500 font-mono tracking-widest uppercase font-bold">EMAIL KORESPONDENSI</h5>
                      <p className="text-sm font-bold text-white font-mono mt-0.5">saranamegakonstruksi@gmail.com</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded bg-zinc-950 border border-zinc-805 flex items-center justify-center text-orange-500 shrink-0">
                      <MapPin className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                    </div>
                    <div>
                      <h5 className="text-[10px] text-zinc-500 font-mono tracking-widest uppercase font-bold">ALAMAT KANTOR UTAMA</h5>
                      <p className="text-xs text-zinc-300 leading-relaxed font-medium mt-0.5">
                        Jl. Wuluh No.6c, RT.14/RW.05, Papringan, Caturtunggal, Kec. Depok, Kabupaten Sleman, Daerah Istimewa Yogyakarta 55281
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded bg-zinc-950 border border-zinc-805 flex items-center justify-center text-orange-500 shrink-0">
                      <Clock className="w-4 h-4 text-orange-500" />
                    </div>
                    <div>
                      <h5 className="text-[10px] text-zinc-500 font-mono tracking-widest uppercase font-bold">JAM OPERASIONAL KANTOR</h5>
                      <p className="text-xs text-zinc-350 mt-0.5 font-medium">Senin - Sabtu: 08.30 - 17.00 WIB</p>
                      <p className="text-[10px] text-orange-500 italic mt-0.5 font-semibold">Hari Minggu & Libur Nasional Tutup</p>
                    </div>
                  </div>

                </div>
              </div>

              <div className="mt-12 pt-6 border-t border-zinc-850 font-mono text-[10px] text-zinc-500 text-left">
                SURVEY LAPANGAN PROYEK DIY CO-OP 2026
              </div>

            </div>

            {/* Right Column: Clean Input Form of Proposal Construction */}
            <div className="lg:col-span-7 bg-zinc-900 border border-zinc-805 rounded-xl p-8 text-left shadow-xl">
              
              <div className="flex items-center gap-2.5 mb-6 pb-4 border-b border-zinc-800">
                <Send className="w-5 h-5 text-orange-500" />
                <h3 className="font-sans font-black text-sm text-white uppercase tracking-wider">
                  DRAF RENCANA KONSULTASI ONLINE (WA DIRECT)
                </h3>
              </div>

              {formSubmitted ? (
                <div className="h-[300px] flex flex-col items-center justify-center text-center p-4">
                  <div className="w-16 h-16 rounded-full bg-orange-600/10 border border-orange-500 flex items-center justify-center mb-4">
                    <CheckCircle className="w-8 h-8 text-orange-500 animate-pulse" />
                  </div>
                  <h4 className="font-sans font-black text-sm text-white uppercase tracking-wider mb-2">
                    DRAf PROPOSAL DIKEMAS SUKSES!
                  </h4>
                  <p className="text-zinc-400 text-xs leading-relaxed max-w-sm">
                    Sistem sedang menghubungkan Anda ke WhatsApp Admin Sarana Mega Konstruksi dengan draf proposal rill terlampir...
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] text-zinc-400 font-mono uppercase tracking-wider font-bold mb-1.5">
                        NAMA LENGKAP ANDA *
                      </label>
                      <input 
                        type="text"
                        required
                        placeholder="Contoh: Reyhan Ridwan"
                        value={formData.nama}
                        onChange={(e) => setFormData({...formData, nama: e.target.value})}
                        className="w-full bg-zinc-950 border border-zinc-805 rounded-lg p-3 text-xs text-white focus:outline-none focus:border-orange-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-zinc-400 font-mono uppercase tracking-wider font-bold mb-1.5">
                        NO WHATSAPP ATAU TELP *
                      </label>
                      <input 
                        type="tel"
                        required
                        placeholder="Contoh: 0812345678"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        className="w-full bg-zinc-950 border border-zinc-805 rounded-lg p-3 text-xs text-white focus:outline-none focus:border-orange-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] text-zinc-400 font-mono uppercase tracking-wider font-bold mb-1.5">
                        PRAKIRAAN LUAS BANGUNAN (m²)
                      </label>
                      <input 
                        type="number"
                        placeholder="Contoh: 120"
                        value={formData.luas}
                        onChange={(e) => setFormData({...formData, luas: e.target.value})}
                        className="w-full bg-zinc-950 border border-zinc-805 rounded-lg p-3 text-xs text-white focus:outline-none focus:border-orange-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-zinc-400 font-mono uppercase tracking-wider font-bold mb-1.5">
                        KATEGORI KEBUTUHAN JASA
                      </label>
                      <select 
                        value={formData.jenis}
                        onChange={(e) => setFormData({...formData, jenis: e.target.value})}
                        className="w-full bg-zinc-950 border border-zinc-805 rounded-lg p-3 text-xs text-white focus:outline-none focus:border-orange-500 transition-colors"
                      >
                        <option value="Bangun Baru">Pembangunan Rumah Baru</option>
                        <option value="Renovasi Total">Renovasi Bangunan Total</option>
                        <option value="Desain Interior">Desain Arsitektur & Interior</option>
                        <option value="Manajemen Pengawasan">Konsultan & Pengawasan Sipil</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] text-zinc-400 font-mono uppercase tracking-wider font-bold mb-1.5">
                      DETAIL PESAN ATAU SPESIFIKASI TAMBAHAN
                    </label>
                    <textarea 
                      rows={5}
                      placeholder="Jelaskan kebutuhan pembangunan hunian Anda secara ringkas (contoh: renovasi atap tinggi 2 lantai, pemasangan keramik teras jati)..."
                      value={formData.pesan}
                      onChange={(e) => setFormData({...formData, pesan: e.target.value})}
                      className="w-full bg-zinc-950 border border-zinc-805 rounded-lg p-3 text-xs text-white focus:outline-none focus:border-orange-500 transition-colors resize-none leading-relaxed"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full py-4 rounded-lg bg-orange-650 hover:bg-orange-600 text-white font-bold text-xs uppercase tracking-widest transition-all duration-300 focus:outline-none hover:shadow-lg hover:shadow-orange-950/20"
                    >
                      Kirim Draf Proposal Ke WhatsApp Admin →
                    </button>
                  </div>

                  <p className="text-[10px] text-zinc-500 italic mt-3 text-center">
                    *Membuka jendela baru menuju WhatsApp API Client dng otomatis. Bebas biaya konsultasi.
                  </p>

                </form>
              )}

            </div>

          </div>

        </div>
      </section>

      {/* 3. PLACEHOLDER GOOGLE MAP USING STATIC IMAGE WITH INTERACTIVE PIN OVERLAY */}
      <section className="w-full bg-zinc-900 py-16 border-t border-zinc-850">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          <div className="max-w-3xl mx-auto mb-12">
            <span className="text-orange-500 font-mono tracking-widest text-xs uppercase font-extrabold block mb-2">
              SKEMA PRE-VISUALISASI LOKASI
            </span>
            <h3 className="font-sans text-xl md:text-2xl font-black uppercase text-white tracking-wider">
              PETA LOKASI KANTOR (BLUEPRINT PLACEMENT)
            </h3>
            <div className="w-16 h-1 bg-orange-600 mx-auto mt-3" />
          </div>

          {/* Map Mockup wrapper with clean image and interacting elements */}
          <div className="relative max-w-4xl mx-auto rounded-xl overflow-hidden border border-zinc-805 shadow-2xl bg-zinc-950">
            
            {/* Background image map using the premium landscape */}
            <div className="aspect-[21/9] w-full min-h-[220px] bg-zinc-900 relative">
              <img 
                src={IMAGES.about.placeholderMap} 
                alt="Yogyakarta Blueprint grid map" 
                className="w-full h-full object-cover opacity-15 grayscale touch-none pointer-events-none"
              />
              
              {/* Overlay architectural draft grid circles with CSS pure */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-48 h-48 rounded-full border border-orange-500/10 border-dashed animate-spin-slow" />
                <div className="w-80 h-80 rounded-full border border-orange-500/5 absolute border-dashed" />
              </div>

              {/* Centered Interactive Pulsating Pin element */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                
                <motion.div 
                  className="relative z-10 flex flex-col items-center"
                  initial={{ scale: 0.9 }}
                  animate={{ scale: [0.95, 1.05, 0.95] }}
                  transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
                >
                  <span className="absolute h-12 w-12 rounded-full bg-orange-600/30 animate-ping" />
                  
                  {/* Pin Circle */}
                  <a 
                    href={plainGoogleMapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-12 w-12 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 text-white flex items-center justify-center shadow-lg border border-orange-300 pointer-events-auto cursor-pointer"
                    title="Klik Untuk Membuka Google Maps Rill"
                  >
                    <MapPin className="w-6 h-6 stroke-[2]" />
                  </a>

                  {/* Bubble popup */}
                  <div className="mt-2.5 bg-zinc-950 p-2.5 rounded-lg border border-zinc-800 text-center max-w-xs shadow-xl font-sans">
                    <p className="text-[9px] font-mono font-bold tracking-widest text-orange-500 uppercase">KANTOR SMK JOGJA</p>
                    <p className="text-[11px] text-zinc-100 font-semibold truncate mt-0.5">Jl. Wuluh No. 6c, Caturtunggal</p>
                    <p className="text-[10px] text-zinc-500 mt-0.5 underline">Klik Pin untuk Rute Rill →</p>
                  </div>
                </motion.div>

              </div>

            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
