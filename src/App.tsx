import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Building2, 
  Menu, 
  X, 
  Phone, 
  Mail, 
  MapPin, 
  HardHat, 
  Facebook,
  Instagram,
  Youtube,
  ArrowUpRight
} from 'lucide-react';

// Sub Views
import HomeView from './components/home/HomeView';
import ProjectsView from './components/projects/ProjectsView';
import ServicesView from './components/services/ServicesView';
import AboutView from './components/about/AboutView';
import FAQView from './components/faq/FAQView';
import ContactView from './components/contact/ContactView';

// Reusable Globals
import ScrollToTop from './components/ScrollToTop';
import InteractiveMap from './components/InteractiveMap';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Function to navigate and optionally trigger sub-states (like reading an article directly)
  const handleNavigation = (tabName: string) => {
    setActiveTab(tabName);
    setMobileMenuOpen(false);
  };

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'projects', label: 'Projects' },
    { id: 'services', label: 'Services' },
    { id: 'about', label: 'About Us' },
    { id: 'faq', label: 'FAQ & Artikel' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col justify-between selection:bg-orange-650 selection:text-white font-sans antialiased">
      
      {/* 1. SCROLL RESET MODULE TRIGGER ON TAB TRANSITION */}
      <ScrollToTop trigger={activeTab} />

      {/* 2. PREMIUM STICKY TOP NAVIGATION HEADER */}
      <header className="sticky top-0 z-50 w-full bg-zinc-950/90 backdrop-blur-md border-b border-zinc-900/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* Architectural heavy brand logo ("Black Uppercase" themed) */}
            <button 
              onClick={() => handleNavigation('home')}
              className="flex items-center gap-3 group text-left focus:outline-none"
            >
              <div className="h-10 w-10 rounded bg-orange-600 flex items-center justify-center text-white shadow shadow-orange-950 group-hover:scale-105 transition-transform duration-300">
                <HardHat className="w-5 h-5 text-white stroke-[2]" />
              </div>
              <div className="leading-none">
                <h1 className="font-display font-black tracking-wider text-sm sm:text-base text-white uppercase">
                  SARANA MEGA
                </h1>
                <span className="font-display font-bold tracking-widest text-[9px] sm:text-[10px] text-orange-500 uppercase">
                  KONSTRUKSI
                </span>
              </div>
            </button>

            {/* Desktop Navigation Link Group */}
            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavigation(item.id)}
                  className={`px-4 py-2 text-xs font-black uppercase tracking-widest rounded-md transition-all duration-300 focus:outline-none ${
                    activeTab === item.id 
                      ? 'text-orange-500 font-bold' 
                      : 'text-zinc-400 hover:text-white hover:bg-zinc-900/40'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* Desktop Direct Contact Trigger */}
            <div className="hidden lg:block">
              <a
                href="https://wa.me/6287838727494"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-orange-650 hover:bg-orange-600 text-white font-mono text-[10px] font-bold tracking-widest uppercase rounded shadow shadow-orange-950/30 transition-all focus:outline-none hover:translate-y-[-1px] outline-none"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>+62 878-3872-7494</span>
              </a>
            </div>

            {/* Mobile Menu Hamburger button */}
            <div className="flex lg:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded text-zinc-400 hover:text-white hover:bg-zinc-900 focus:outline-none border border-zinc-850"
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Navigation Dropdown view via AnimatePresence */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden border-t border-zinc-900 bg-zinc-950 overflow-hidden font-sans"
            >
              <div className="px-3 py-4 space-y-1">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleNavigation(item.id)}
                    className={`w-full text-left px-4 py-3 text-xs font-black uppercase tracking-widest rounded transition-colors focus:outline-none ${
                      activeTab === item.id 
                        ? 'bg-orange-600/10 text-orange-500 border-l-4 border-orange-550 pl-3' 
                        : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
                
                <div className="pt-4 px-4 pb-2">
                  <a
                    href="https://wa.me/6287838727494"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-3 bg-orange-650 hover:bg-orange-600 text-white font-mono text-[10px] font-bold tracking-widest uppercase rounded shadow focus:outline-none"
                  >
                    <Phone className="w-4 h-4" />
                    <span>+62 878-3872-7494</span>
                  </a>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 3. DYNAMIC VIEWS ROUTER WITH SMOOTH ANIMATION */}
      <main className="flex-1 w-full bg-zinc-950 relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="w-full"
          >
            {activeTab === 'home' && <HomeView onNavigate={handleNavigation} />}
            {activeTab === 'projects' && <ProjectsView onNavigate={handleNavigation} />}
            {activeTab === 'services' && <ServicesView onNavigate={handleNavigation} />}
            {activeTab === 'about' && <AboutView onNavigate={handleNavigation} />}
            {activeTab === 'faq' && <FAQView />}
            {activeTab === 'contact' && <ContactView />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 4. MANDATED INTERACTIVE MAP BLOCK AT BOTTOM OF EVERY VIEW */}
      <InteractiveMap />

      {/* 5. GLOABAL PREMIUM STRUCTURAL FOOTER */}
      <footer className="w-full bg-zinc-950 border-t border-zinc-900 text-left pt-16 pb-12 overflow-hidden relative">
        
        {/* Subtle orange dot decorative overlay */}
        <div className="absolute bottom-0 left-0 w-36 h-36 bg-orange-950 rounded-full filter blur-3xl opacity-20 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-zinc-900">
            
            {/* Left Big Description Box (Column span 4) */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 bg-orange-650 rounded flex items-center justify-center text-white">
                  <HardHat className="w-4 h-4 text-white" />
                </div>
                <h3 className="font-display font-black uppercase text-sm tracking-widest text-white leading-none">
                  SARANA MEGA <span className="text-orange-500">KONSTRUKSI</span>
                </h3>
              </div>
              
              <p className="text-zinc-500 text-xs leading-relaxed font-light">
                Perusahaan kontraktor spesialis pembangunan residensial premium, renovasi struktur masif, arsitektur visual rendering, serta tata ruang interior mewah bergaransi khusus di Yogyakarta.
              </p>

              <div className="flex gap-3 text-zinc-500 pt-1">
                <a 
                  href="#" 
                  className="h-8 w-8 rounded bg-zinc-900 hover:bg-orange-600 hover:text-white border border-zinc-850 flex items-center justify-center transition-colors shadow"
                  aria-label="Facebook Link"
                >
                  <Facebook className="w-3.5 h-3.5" />
                </a>
                <a 
                  href="https://instagram.com/saranamegakonstruksi" 
                  aria-label="Instagram Link"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-8 w-8 rounded bg-zinc-900 hover:bg-orange-600 hover:text-white border border-zinc-850 flex items-center justify-center transition-colors shadow"
                >
                  <Instagram className="w-3.5 h-3.5" />
                </a>
                <a 
                  href="#" 
                  className="h-8 w-8 rounded bg-zinc-900 hover:bg-orange-600 hover:text-white border border-zinc-850 flex items-center justify-center transition-colors shadow"
                  aria-label="Youtube Link"
                >
                  <Youtube className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Quick Links Navigations (Column span 2) */}
            <div className="lg:col-span-2 space-y-4 text-left">
              <h4 className="font-sans font-extrabold text-xs text-white uppercase tracking-wider">
                LAYANAN UTAMA
              </h4>
              <ul className="space-y-2.5 text-xs text-zinc-500 font-medium">
                <li>
                  <button 
                    onClick={() => handleNavigation('services')} 
                    className="hover:text-orange-500 text-left transition-colors font-light"
                  >
                    Bangun Baru Yogyakarta
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => handleNavigation('services')} 
                    className="hover:text-orange-500 text-left transition-colors font-light"
                  >
                    Renovasi Rumah Total
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => handleNavigation('services')} 
                    className="hover:text-orange-500 text-left transition-colors font-light"
                  >
                    Arsitek & Render 3D
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => handleNavigation('services')} 
                    className="hover:text-orange-500 text-left transition-colors font-light"
                  >
                    Sasis Beton & Pengawasan
                  </button>
                </li>
              </ul>
            </div>

            {/* QUICK LINKS SECTION (Column span 2) */}
            <div className="lg:col-span-2 space-y-4 text-left">
              <h4 className="font-sans font-extrabold text-xs text-white uppercase tracking-wider">
                AKSES PINTAS
              </h4>
              <ul className="space-y-2.5 text-xs text-zinc-500 font-medium">
                <li>
                  <button onClick={() => handleNavigation('home')} className="hover:text-orange-500 transition-colors font-light">
                    Halaman Utama
                  </button>
                </li>
                <li>
                  <button onClick={() => handleNavigation('projects')} className="hover:text-orange-500 transition-colors font-light">
                    Daftar Proyek
                  </button>
                </li>
                <li>
                  <button onClick={() => handleNavigation('about')} className="hover:text-orange-500 transition-colors font-light">
                    Tentang Founder
                  </button>
                </li>
                <li>
                  <button onClick={() => handleNavigation('faq')} className="hover:text-orange-500 transition-colors font-light">
                    Tanya Jawab (FAQ)
                  </button>
                </li>
                <li>
                  <button onClick={() => handleNavigation('contact')} className="hover:text-orange-500 transition-colors font-light">
                    Form Konsultasi
                  </button>
                </li>
              </ul>
            </div>

            {/* Direct Contact specs (Column span 4) */}
            <div className="lg:col-span-4 space-y-4 text-left">
              <h4 className="font-sans font-extrabold text-xs text-white uppercase tracking-wider">
                KONTAK PEMBANGUNAN
              </h4>
              
              <ul className="space-y-3.5 text-xs text-zinc-500">
                <li className="flex gap-2.5">
                  <MapPin className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                  <span className="leading-relaxed font-light text-zinc-400">
                    Jl. Wuluh No.6c, Papringan, Caturtunggal, Depok, Sleman, Yogyakarta 55281.
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-orange-600 shrink-0" />
                  <span className="font-mono text-zinc-300 font-bold">+62 878-3872-7494</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-orange-600 shrink-0" />
                  <span className="font-mono text-zinc-400">saranamegakonstruksi@gmail.com</span>
                </li>
              </ul>

              <div className="pt-3">
                <a
                  href="https://wa.me/6287838727494"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[11px] font-bold text-orange-500 uppercase tracking-widest hover:text-white transition-colors"
                >
                  CHAT WHATSAPP SEKARANG VIA WEB <ArrowUpRight className="w-4 h-4 text-orange-500" />
                </a>
              </div>
            </div>

          </div>

          {/* Core copyright line */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-[10px] sm:text-xs text-zinc-600 font-mono">
              © 2026 SARANA MEGA KONSTRUKSI. SEMUA HAK CILAKU DILINDUNGI.
            </p>
            
            <div className="flex gap-4 font-mono text-[10px] text-zinc-600">
              <span className="flex items-center gap-1">
                <HardHat className="w-3.5 h-3.5 text-orange-600" />
                STAFF LOGISTIK: PAPRINGAN DEPOK SLEMAN
              </span>
            </div>
          </div>

        </div>

      </footer>

    </div>
  );
}
