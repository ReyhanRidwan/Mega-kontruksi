export interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string[];
  date: string;
  author: string;
  tags: string[];
  image: string;
  readTime: string;
}

export const ARTICLES: Article[] = [
  {
    id: "art-1",
    title: "MENCARI LAHAN STRATEGIS DI YOGYAKARTA: TIP SEBELUM MEMBANGUN RUMAH",
    slug: "tips-lahan-jogja",
    excerpt: "Panduan lengkap memilih lokasi tanah yang bebas jalur rawan bencana, aman secara legalitas, dan memiliki nilai investasi tinggi di wilayah Sleman, Bantul, dan Kota Yogyakarta.",
    content: [
      "Membangun rumah impian di Daerah Istimewa Yogyakarta membutuhkan kejelian tersendiri. Sebagai wilayah yang kaya akan budaya sekaligus memiliki kontur geografis bervariasi—mulai dari lereng Gunung Merapi di utara hingga pesisir pantai di selatan—pemilihan lahan menjadi fondasi terpenting sebelum proses konstruksi dimulai.",
      "Langkah pertama yang mutlak dilakukan adalah memverifikasi status legalitas sertifikat tanah. Pastikan tanah tersebut berstatus Sertifikat Hak Milik (SHM) dan berada di luar zona hijau pertanian basah. Anda dapat memvalidasinya langsung ke Badan Pertanahan Nasional (BPN) setempat atau melalui instansi tata kota (DPUTR) di area Kabupaten Sleman atau Bantul.",
      "Aspek kontur tanah juga sangat mempengaruhi besaran anggaran Rancangan Anggaran Biaya (RAB) dasar pembangunan. Tanah uruk baru biasanya membutuhkan masa konsolidasi material yang cukup lama dan pembuatan fondasi dalam yang kuat seperti footplat atau cakar ayam ganda untuk mencegah keretakan dinding di masa depan.",
      "Ketersediaan sumber daya air bersih dan aspek zonasi sosial juga tidak boleh dikesampingkan. Di area perkotaan padat seperti Depok atau Condongcatur, pastikan jarak lubang pembuangan (septic tank) tetangga bernilai proporsional untuk menjaga kualitas sumur gali maupun pasokan air tanah hunian Anda."
    ],
    date: "12 Juni 2026",
    author: "Ir. Hendra Wijaya",
    tags: ["Panduan Lahan", "Yogyakarta", "Investasi"],
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=600",
    readTime: "5 menit baca"
  },
  {
    id: "art-2",
    title: "MEMAHAMI STRUKTUR TAHAN GEMPA KHAS BANGUNAN MODERN JAWA",
    slug: "struktur-tahan-gempa",
    excerpt: "Bagaimana cara mensinergikan rekayasa struktur beton bertulang dengan kearifan lokal joglo untuk melahirkan gedung kokoh dan fleksibel.",
    content: [
      "Yogyakarta berada pada ring of fire yang aktif, sehingga setiap proyek konstruksi wajib didesain dengan teknik tahan gempa yang superior. Kami di Sarana Mega Konstruksi menerapkan standar SNI Gempa terbaru dalam setiap perhitungan struktural beton bertulang.",
      "Filosofi bangunan tahan gempa sebenarnya telah diwariskan secara turun-temurun melalui arsitektur rumah tradisional Joglo. Sistem tumpang sari dan celah sambungan kayu yang fleksibel terbukti mampu menyerap energi gempa vertikal maupun horizontal tanpa membuat seluruh atap runtuh seketika.",
      "Untuk arsitektur modern minimalis, adaptasi ini diwujudkan melalui sistem daktilitas beton tingkat tinggi, pembesian simetris, serta pemasangan angkur pengikat yang presisi antara kolom struktural dengan dinding pemisah. Penggunaan bata ringan modern (hebel) yang diikat dengan semen mortar khusus juga membantu mereduksi beban total gedung.",
      "Melalui kombinasi perencanaan matang, material berkualitas tinggi, dan pengerjaan yang teliti, bangunan hunian tidak hanya menjadi asri secara visual tetapi juga memberikan jaminan perlindungan mutlak bagi seluruh anggota keluarga."
    ],
    date: "05 Juni 2026",
    author: "Ir. Hendra Wijaya",
    tags: ["Rekayasa Sipil", "Tahan Gempa", "Teknologi"],
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=600",
    readTime: "6 menit baca"
  },
  {
    id: "art-3",
    title: "TREN INTERIOR MINIMALIS NYAMAN DENGAN AKSEN JOGLO KLASIK",
    slug: "arsitektur-interior-skandinavia-jawa",
    excerpt: "Menggabungkan ornamen ukiran dan kayu jati solid tradisional ke dalam furnitur ruangan bergaya modern Skandinavia atau Industrial.",
    content: [
      "Menghubungkan dua masa arsitektur yang kontras kini menjadi tren populer di kalangan milenial Yogyakarta. Desain ini sering disebut dengan konsep Japandi-Javanese atau Modern - Etnik. Konsep ini menonjolkan kenyamanan fungsional minimalis berpadu hangatnya material kayu jati pusaka.",
      "Penerapan paling sederhana dapat diwujudkan melalui focal point di ruang tamu, seperti memasang partisi kayu bermotif gebyok Jawa klasik sebagai sekat ruang multifungsi tanpa mengorbankan kesan luas bangunan minimalis.",
      "Gunakan cat dinding netral berpalet off-white, light beige, atau charcoal yang dipadukan dengan sorot lampu hangat (warm white) tersembunyi (downlight) untuk mengaksentuasi serat alami soko jati atau furnitur lokal.",
      "Aksen interior ini tidak sekadar mempercantik ruangan, tetapi juga melestarikan warisan budaya luhur Yogyakarta di dalam naungan kehidupan modern Anda."
    ],
    date: "28 Mei 2026",
    author: "Ir. Hendra Wijaya",
    tags: ["Desain Interior", "Minimalis", "Etnis Modern"],
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=600",
    readTime: "4 menit baca"
  },
  {
    id: "art-4",
    title: "MENGHINDARI SALAH PERHITUNGAN RAB YANG MEMBUAT PROYEK MANGKRAK",
    slug: "kesalahan-rab-konstruksi",
    excerpt: "Ketahui apa saja biaya tidak terduga dalam konstruksi sipil dan bagaimana membuat estimasi rencana anggaran biaya (RAB) pengerjaan bangunan yang transparan.",
    content: [
      "Masalah terbesar yang sering dialami oleh pemilik rumah saat membangun mandiri adalah pembengkakan anggaran di tengah jalan yang berujung pada berhentinya pengerjaan (proyek mangkrak). Hal ini terjadi karena dokumen RAB awal dibuat secara tidak detail atau hanya didasarkan pada harga perkiraan kasar secara serampangan.",
      "RAB konstruksi yang profesional wajib memberikan rincian harga untuk setiap tahapan pekerjaan—dari pembersihan lahan, pemasangan fondasi bowplank, pekerjaan struktur inti beton, pengerjaan dinding-atap, hingga instalasi mekanikal-elektrikal (MEP) dan finishing akhir.",
      "Kami menyarankan pemilik rumah untuk selalu menyisihkan dana kontingensi darurat sebesar 5% hingga 10% dari nilai kontrak proyek penuh untuk mengantisipasi gejolak fluktuasi harga material di pasar atau penyesuaian fungsional ruangan di lapangan.",
      "Di Sarana Mega Konstruksi, kami menjaga kepercayaan klien dengan menerapkan sistem Open Book RAB Contracting, di mana spesifikasi material dan upah harian tukang dirinci secara presisi tanpa ada markup biaya siluman."
    ],
    date: "14 Mei 2026",
    author: "Ir. Hendra Wijaya",
    tags: ["RAB", "Manajemen Proyek", "Biaya"],
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=600",
    readTime: "7 menit baca"
  },
  {
    id: "art-5",
    title: "CARA MEMILIH ATAP YANG COCOK DAN SEJUK UNTUK IKLIM TROPIS BASAH",
    slug: "atap-rumah-tropis",
    excerpt: "Analisis perbandingan ketahanan dan tingkat penyerapan panas material atap aspal bitumin, genteng tanah liat tradisional, spandek pasir, dan beton flat.",
    content: [
      "Sebagai wilayah beriklim tropis basah dengan curah hujan tahunan yang tinggi disertai panas terik menyengat di siang hari, pemilihan penutup atap rumah di Yogyakarta wajib direncanakan dengan cerdas untuk menjamin kenyamanan termal penghuni.",
      "Genteng tanah liat tradisional buatan lokal (seperti sentra pengrajin Godean Sleman) tetap menjadi primadona terbaik karena sifat alaminya yang lambat menghantarkan panas matahari serta memiliki sirkulasi udara mikro yang sangat baik dibanding material metal.",
      "Bagi hunian modern beratap datar (flat roof), wajib dilengkapi dengan sistem waterproofing yang solid multi-layer serta dak beton dengan kemiringan talang air yang presisi minimal 2-3 derajat guna mencegah genangan air penyebab kebocoran plafon.",
      "Material atap baja berlapis pasir (spandek pasir) juga bisa dijadikan opsi hemat biaya dengan pemasangan cepat, namun membutuhkan instalasi peredam glasswool atau bubble foil berkualitas tinggi di bawah reng baja ringan guna mengisolasi suara bising gemericik air hujan."
    ],
    date: "02 Mei 2026",
    author: "Ir. Hendra Wijaya",
    tags: ["Material Atap", "Iklim Tropis", "Tahan Cuaca"],
    image: "https://images.unsplash.com/photo-1628744448840-55412bea47ce?auto=format&fit=crop&q=80&w=600",
    readTime: "5 menit baca"
  }
];
