/**
 * Data Terstruktur Proyek, Sertifikasi & Pengalaman
 * Muhammad Faiz Rabbani
 */

const PORTFOLIO_DATA = {
  projects: [
    {
      id: "dwitunggal-portal",
      category: "web",
      title: "Corporate Web Portal & Multilingual P3MI Ecosystem",
      subtitle: "PT Dwi Tunggal Jaya Abadi & LPK Delta Abadi Internasional",
      summary: "Portal korporat resmi multi-halaman (10+ halaman) dan sistem pendaftaran online berstandar SIP3MI Kemenaker RI dengan arsitektur multibahasa (Indonesia, Inggris, Jepang), optimasi SEO JSON-LD Schema.org, serta pipeline Python sinkronisasi 164 aset media Google Drive.",
      image: "assets/img/projects/dwitunggal_portal.webp",
      liveUrl: "https://dwideltainternational.com",
      tags: ["HTML5 Semantic", "Multilingual i18n (ID/EN/JA)", "PHP Registration", "Python Media Pipeline", "FFmpeg & WebP", "SEO Schema.org", "WhatsApp Gateway"],
      highlights: [
        "Merancang dan mengembangkan 10+ halaman korporat responsif (Profil, Program, Pelatihan, Destinasi Negara, Government Relations, Galeri, Testimoni) beserta modul pendaftaran kandidat online.",
        "Mengimplementasikan mesin lokalisasi i18n tiga bahasa (Indonesia, Inggris, Jepang) dan structured data JSON-LD Schema.org untuk memaksimalkan visibilitas pencarian global.",
        "Membangun 25+ skrip otomasi Python untuk menginventarisasi, mengunduh, dan mengoptimalkan 164 aset media Google Drive (46 video promosi via FFmpeg, 78 poster WebP, dan 39 dokumen)."
      ],
      architecture: "Multilingual i18n JSON Engine (ID/EN/JA) -> Semantic HTML5 & Minified CSS Build -> Schema.org JSON-LD -> Python Google Drive & FFmpeg Asset Pipeline -> Online Registration & WhatsApp Relay."
    },
    {
      id: "multi-country-cv-engine",
      category: ["ai", "web"],
      title: "Automated Multi-Country CV & OCR Pipeline",
      subtitle: "PT Dwi Tunggal Jaya Abadi (Jepang, Dubai, Kuwait & Turki)",
      summary: "Pipeline otomasi ekstraksi OCR dari berkas CV mentah/fisik dan generator massal CV standar internasional A4 1-halaman bebas celah (zero-gap bleed) berbasis Python, Playwright Chromium, DOCX, dan Excel untuk 130+ kandidat luar negeri.",
      image: "assets/img/projects/cv_automation_pipeline.webp",
      tags: ["Python", "Playwright Chromium", "OCR Pipeline", "python-docx", "Excel Automation", "HTML/CSS Print", "Batch Processing"],
      highlights: [
        "Mengotomasi regenerasi 130+ CV standar penempatan internasional secara presisi, mencakup 89 CV batch Dubai/SMK Wikrama, 36 paket CV dwibahasa LPK Jepang, serta batch Turki dan spesialis Pastry.",
        "Membangun pipeline OCR (PowerShell & Python) untuk mengekstrak teks riwayat kerja serta menormalisasi pas foto studio 3:4 dari berkas PDF/fisik tidak terstruktur ke skema JSON terstandarisasi.",
        "Merancang engine render A4 Portrait zero-gap bleed berbasis Playwright Headless Chromium dan multi-exporter DOCX/XLSX yang memangkas penyusunan ratusan CV dari berhari-hari menjadi hitungan menit."
      ],
      architecture: "Raw PDF & Physical CVs -> PowerShell/Python OCR Extractor -> Structured JSON Schema & 3:4 Photo Processor -> Playwright Chromium Zero-Gap A4 Renderer -> PDF, DOCX & XLSX Batch Output."
    },
    {
      id: "turki-audit-sync",
      category: "ai",
      title: "International Candidate Audit & Portal Sync Engine",
      subtitle: "Program Penempatan Perhotelan Turki (154 Kandidat)",
      summary: "Sistem audit kelengkapan 6 dokumen legalitas dan sinkronisasi multi-channel (Google Drive, Google Forms, & Portal Kerja Turki) berbasis Python serta arsitektur Master Workbook Excel reaktif 9+ tab untuk 154 kandidat hospitality.",
      image: "assets/img/projects/turki_audit_engine.webp",
      tags: ["Python", "openpyxl", "Google Drive Sync", "Dynamic Excel Formulas", "Data Auditing", "Hospitality Placement"],
      highlights: [
        "Mengaudit dan mengklasifikasikan 154 kandidat perhotelan Turki (termasuk 15 kandidat terpilih Kempinski Hotel) secara otomatis ke dalam 5 kategori skor kelengkapan berkas (6/6 lengkap hingga <=2/6).",
        "Merancang arsitektur Master Workbook Excel 9+ tab reaktif berbasis formula non-array INDEX/MATCH dan chained VLOOKUP yang memfilter progres portal 100% (81 kandidat) dan status keaktifan secara real-time.",
        "Membangun algoritma sinkronisasi non-destruktif (update_all_audit.py) yang memvalidasi ukuran video perkenalan (<=15MB), memetakan 22 posisi hotel resmi portal Turki, dan menjaga input manual admin 100% aman."
      ],
      architecture: "Google Drive Shared Folders & GForms CSV -> Python Multi-Channel Consolidator -> Non-Destructive State Sync -> 9-Tab Reactive Excel Workbook (INDEX/MATCH) -> Automated Markdown Executive Audit."
    },
    {
      id: "cert-id-poster-engine",
      category: "ai",
      title: "PBK Certificate, Katakana ID & Job Poster Suite",
      subtitle: "LPK Delta Abadi Internasional & Disnaker Tangsel",
      summary: "Suite otomasi produksi dokumen pelatihan resmi dan materi publikasi rekrutmen berbasis Python, meliputi generator 60+ sertifikat PBK Disnaker Tangerang Selatan, aplikasi cetak ID Card bilingual Jepang (Katakana N4), dan renderer poster lowongan.",
      image: "assets/img/projects/cert_poster_suite.webp",
      tags: ["Python", "python-pptx", "HTML-to-PNG Renderer", "Print Layout 300 DPI", "Katakana N4", "Data-Driven Design"],
      highlights: [
        "Mengotomasi pembuatan 60+ sertifikat resmi Pelatihan Berbasis Kompetensi (PBK) Disnaker Kota Tangerang Selatan 2026 bidang Housekeeping dan Waiter/Waitress dari database Excel ke PPTX & PDF siap cetak.",
        "Membangun aplikasi web interaktif dan batch generator Python untuk pencetakan ID Card vertikal bilingual (Indonesia–Katakana Jepang Level N4) beresolusi 300 DPI dalam tata letak HVS A4 (ukuran B2 & B3).",
        "Mengembangkan skrip parser Excel-ke-HTML/PNG (1080x1920 High-Res) yang merender otomatis poster master 47 posisi aktif dan 2.684 kuota kerja internasional di Kuwait, Jepang, serta Turki."
      ],
      architecture: "Master Excel & CSV Datasets -> Python Typography & Template Engine (python-pptx / Headless Browser) -> High-Res 1080x1920 Social Posters & 300 DPI A4 Print-Ready PDFs."
    },
    {
      id: "cpmi-funnel-analytics",
      category: "ai",
      title: "CPMI Recruitment Funnel & TikTok Live Analytics",
      subtitle: "Digital Marketing & Executive BI — LPK Delta Abadi",
      summary: "Sistem pelaporan eksekutif dan intelijen pemasaran rekrutmen PMI terpadu yang memetakan conversion funnel pendaftar hingga kontrak kerja luar negeri, analisis akar masalah retensi siswa, serta performa 17 sesi kampanye Live TikTok.",
      image: "assets/img/projects/cpmi_marketing_analytics.webp",
      tags: ["Marketing Analytics", "Funnel BI", "Python Styling", "Advanced Excel KPI", "Root Cause Analysis", "TikTok LIVE"],
      highlights: [
        "Membangun Master Workbook eksekutif 7-sheet yang melacak konversi 61 inbound leads, seleksi SLIK OJK/BI Checking, 26 siswa aktif kelas Jepang & Inggris, hingga keberhasilan kontrak kerja resmi di Kuwait.",
        "Menganalisis performa 17 sesi siaran kampanye Live TikTok (durasi 17+ jam, 1.792 penonton unik, dan 86.602+ likes dengan rekor 40,5K likes/sesi) guna mengoptimalkan akuisisi calon kandidat.",
        "Menyusun Root Cause Analysis retensi peserta beserta matriks beban kerja 9 PIC pembina, serta mengotomasi pembersihan/styling data sosialisasi Disnaker Tangsel & program SMK Go Global."
      ],
      architecture: "Inbound Leads & TikTok LIVE Center Metrics -> Python Data Cleansing & OpenPyXL Styling -> 7-Sheet Executive KPI & PIC Matrix -> Conversion Funnel & Retention Strategy Report."
    },
    {
      id: "delta-abadi-platform",
      category: "web",
      title: "Enterprise LPK Candidate Management",
      subtitle: "LPK Delta Abadi Internasional",
      summary: "Platform manajemen kandidat magang luar negeri terintegrasi berbasis Next.js 16 (App Router), React 19, Express 5, dan Prisma ORM dengan fitur verifikasi dokumen paspor, visa, dan sertifikat bahasa.",
      image: "assets/img/projects/lpk_platform.jpg",
      tags: ["Next.js 16", "React 19", "Express 5", "Prisma ORM", "Tailwind CSS v4", "Docker", "Redux Toolkit"],
      highlights: [
        "Membangun arsitektur full-stack terkontainerisasi Docker dengan pemisahan frontend Next.js 16 App Router dan backend RESTful API Express 5.",
        "Mendesain sistem pelacakan dokumen legalitas kandidat (Paspor, Visa, Sertifikat N4/N5 bahasa Jepang) dengan validasi schema Zod dan autentikasi JWT.",
        "Menyediakan dashboard interaktif analitik pendaftaran dan kehadiran pelatihan menggunakan Recharts dan Redux Toolkit."
      ],
      architecture: "Next.js 16 (App Router) + Tailwind CSS v4 -> Express 5 API Service + JWT Auth -> Prisma ORM -> PostgreSQL / Cloud Storage."
    },
    {
      id: "dwitunggal-cv",
      category: "web",
      title: "LPK CV Builder & Bilingual Career Hub",
      subtitle: "PT Dwi Tunggal Jaya Abadi",
      summary: "Aplikasi web interaktif berbasis React 19, TypeScript, dan Neon Serverless PostgreSQL untuk penyusunan mandiri CV dwibahasa (Indonesia & Jepang) peserta pemagangan.",
      image: "assets/img/projects/dwitunggal_logo.png",
      tags: ["React 19", "TypeScript", "Tailwind CSS", "Framer Motion", "Neon PostgreSQL", "Docx Engine"],
      highlights: [
        "Membangun aplikasi web production-ready dengan arsitektur modern TypeScript, Vite, dan React 19 untuk input profil peserta secara mandiri.",
        "Menyediakan fitur ekspor dokumen langsung dari browser ke format DOCX standar Jepang, ExcelJS, dan PDF.",
        "Mengintegrasikan penyimpanan cloud serverless menggunakan Neon PostgreSQL dengan deployment di Vercel."
      ],
      architecture: "React 19 + Vite -> Tailwind CSS v4 + Framer Motion -> Neon Serverless PostgreSQL -> Client/Server Docx & Excel Templater."
    },
    {
      id: "toko-cendera-mata",
      category: ["ecommerce", "web"],
      title: "Sistem Kasir POS & Nota Pembelian Digital",
      subtitle: "TOKO CENDERA MATA INDAH (Studi Kasus UNPAM)",
      summary: "Aplikasi kasir digital (POS) & generator faktur nota pembelian interaktif berbasis PHP Native dan JavaScript DOM dengan kalkulasi estimasi real-time, diskon berjenjang member, faktur PPN 11%, dan layout siap cetak (print-ready).",
      image: "assets/img/projects/toko_cendera_mata_indah.png",
      liveUrl: "http://127.0.0.1:8000/Muhammad_faiz_Rabbani.php",
      liveUrlLabel: "Buka Sistem POS",
      tags: ["PHP Native", "JavaScript DOM", "Single-File Architecture", "Live Calculation", "Tiered Discount", "PPN 11%", "Print Media CSS"],
      highlights: [
        "Membangun sistem kasir POS dan penerbitan nota transaksi resmi dengan arsitektur single-file PHP mandiri tanpa dependensi framework eksternal.",
        "Mengembangkan fitur Live Payment Summary yang secara real-time menghitung subtotal, diskon berjenjang member (Non-Member 0%, Silver 2.5%, Gold 5%, Platinum 7.5%, Member Standar 10%), DPP, dan PPN 11%.",
        "Menyediakan validasi formulir cerdas, penomoran nomor nota transaksi otomatis (readonly), serta styling cetak dokumen (@media print) yang bersih dan presisi."
      ],
      architecture: "Single-File Native PHP Architecture -> Real-Time DOM Event Listener -> Dynamic Item & Quantity Aggregator -> Tiered Discount & Tax Engine -> Print-Ready CSS Layout."
    },
    {
      id: "danatowa",
      category: "ai",
      title: "DanaToWA - AI WhatsApp Automation",
      subtitle: "Bot Otomatisasi Transaksi & Notifikasi Pembayaran",
      summary: "Aplikasi otomatisasi bot WhatsApp yang terintegrasi dengan deteksi notifikasi pembayaran DANA secara real-time untuk mempercepat operasional UMKM.",
      image: "assets/img/projects/danatowa_screen.png",
      tags: ["Android", "Kotlin", "Webhook", "WhatsApp API", "Stitch UI", "Automation"],
      highlights: [
        "Mendeteksi mutasi dan notifikasi pembayaran e-wallet DANA secara otomatis tanpa intervensi manual.",
        "Mengirim struk dan konfirmasi pesanan ke nomor pembeli WhatsApp secara instan (real-time webhook).",
        "Didesain dengan antarmuka modern elegan berbasis Stitch Kinetic Forge untuk kemudahan konfigurasi pedagang."
      ],
      architecture: "Notification Listener Service (Android) -> Webhook Relay Dispatcher -> WhatsApp Automation Engine -> Struk Digital Generator."
    },
    {
      id: "iot-pet-feeder",
      category: "iot",
      title: "Smart Automated Pet Feeder with Telegram Bot",
      subtitle: "ESP32 Embedded IoT Automation System",
      summary: "Sistem dispenser pakan hewan otomatis berbasis mikrokontroler ESP32 terintegrasi Telegram Bot API, sensor jarak ultrasonik HC-SR04 untuk monitoring sisa pakan, dan sensor inframerah.",
      image: "assets/img/projects/iot_pet_feeder.jpg",
      tags: ["ESP32", "Arduino C++", "Telegram Bot API", "HC-SR04", "IR Sensor", "Servo Motor", "IoT"],
      highlights: [
        "Kontrol pakan jarak jauh melalui pesan chat Telegram Bot (/feed untuk manual, /status untuk cek kondisi pakan dan sensor alat).",
        "Sensor ultrasonik HC-SR04 memantau sisa volume wadah pakan dan mengirim notifikasi otomatis ke smartphone saat stok menipis.",
        "Mekanisme motor servo presisi dengan proteksi jeda makan otomatis untuk memastikan kuantitas porsi pakan yang akurat."
      ],
      architecture: "ESP32 WiFi Microcontroller -> UniversalTelegramBot Client -> HC-SR04 & IR Sensor Reading -> Servo Dispenser Actuator."
    },
    {
      id: "smk-absensi",
      category: "web",
      title: "Sistem Absensi & Penilaian Siswa",
      subtitle: "SMK Penerbangan Dirghantara",
      summary: "Sistem informasi absensi online, integrasi data Virtual Account BNI, rekapitulasi rapor PSKK, dan algoritma penentuan siswa berprestasi.",
      image: "assets/img/projects/smk_login.png",
      tags: ["Antigravity IDE", "Vibe Coding", "Web System", "Logika Data Excel", "VA BNI"],
      highlights: [
        "Membangun dan mengimplementasikan sistem absensi digital dan evaluasi siswa berbasis web.",
        "Mengembangkan algoritma ranking penentuan siswa terbaik berdasarkan bobot presensi dan nilai akademik.",
        "Mengotomasi pengolahan data tagihan VA BNI dan rekapitulasi nilai rapor PSKK menggunakan kombinasi logika data dan AI-assisted coding."
      ],
      architecture: "Antigravity IDE Vibe Coding -> Web Application Interface -> Database Absensi & Penilaian -> BNI Virtual Account Data Bridge."
    },
    {
      id: "bank-sampah",
      category: "web",
      title: "Bank Sampah Indonesia Web Platform",
      subtitle: "Sistem Manajemen Sampah & Reward Digital",
      summary: "Aplikasi web pengelolaan sampah digital terpadu dengan kalkulator timbangan dinamis, tracking poin nasabah, katalog penukaran reward, dan buku besar transaksi keuangan.",
      image: "assets/img/projects/bank_sampah.jpg",
      tags: ["PHP MVC", "MySQL", "Chart.js", "Bootstrap 5", "Financial Ledger", "Dynamic Calculator"],
      highlights: [
        "Kalkulator dinamis untuk penghitungan otomatis konversi berat sampah ke nilai rupiah dan perolehan poin nasabah secara instan.",
        "Dashboard member interaktif menampilkan grafik perkembangan setoran sampah dan saldo tabungan nasabah secara visual.",
        "Modul penukaran reward (sembako, voucher belanja, saldo tunai) serta panel admin untuk audit buku besar setoran sampah."
      ],
      architecture: "PHP MVC Architecture -> MySQL Relational Database -> Chart.js Visualizer Engine -> Points & Cashout Transaction Ledger."
    },
    {
      id: "nlp-sentiment-analysis",
      category: "ai",
      title: "NLP Sentiment Analysis on App Reviews",
      subtitle: "Data Science & Machine Learning Pipeline",
      summary: "Pipeline pengolahan bahasa alami (NLP) untuk menganalisis sentimen ribuan ulasan aplikasi Google Play Store menggunakan Python, TF-IDF, dan pemodelan klasifikasi Machine Learning.",
      image: "assets/img/projects/nlp_sentiment.jpg",
      tags: ["Python", "NLP", "Scikit-Learn", "NLTK", "TF-IDF", "Data Science", "Machine Learning"],
      highlights: [
        "Pipeline text preprocessing komprehensif bahasa Indonesia (case folding, tokenization, stopword removal, dan stemming Sastrawi).",
        "Ekstraksi fitur kata kunci dominan dengan Term Frequency-Inverse Document Frequency (TF-IDF).",
        "Evaluasi model klasifikasi machine learning dengan akurasi 94.2% serta visualisasi Confusion Matrix dan Word Cloud sentimen."
      ],
      architecture: "Google Play Scraper -> NLP Text Preprocessing (Sastrawi/NLTK) -> TF-IDF Vectorizer -> ML Classification Model -> Sentiment Insight Dashboard."
    },
    {
      id: "kopi-kenangan",
      category: "ecommerce",
      title: "Kedai Kopi Kenangan Senja",
      subtitle: "E-Commerce & Smart Order System",
      summary: "Platform pemesanan online coffee shop dengan keranjang belanja dinamis berbasis Alpine.js dan direct WhatsApp order format.",
      image: "assets/img/projects/kopi_kenangan.jpg",
      tags: ["Alpine.js", "Vanilla CSS", "JavaScript", "WhatsApp API", "Responsive UI"],
      highlights: [
        "State management keranjang belanja interaktif yang cepat tanpa framework berat.",
        "Modal dialog rincian produk, validasi form checkout otomatis, dan penghitungan harga total dalam Rupiah.",
        "Pesan pesanan diformat otomatis dan langsung dikirim ke chat WhatsApp kasir/barista."
      ],
      architecture: "HTML5 Semantic -> Custom CSS3 -> Alpine.js Store Management -> WhatsApp Order Gateway."
    },
    {
      id: "faya-wedding",
      category: "web",
      title: "Faya Wedding - Digital Invitation",
      subtitle: "Platform Undangan Digital Responsif",
      summary: "Website undangan pernikahan interaktif modern dengan hitung mundur waktu nyata (countdown timer), pemutar musik, dan buku tamu online.",
      image: "assets/img/projects/wedding_bg.webp",
      tags: ["HTML5", "CSS3", "JavaScript", "SimplyCountdown", "Audio API"],
      highlights: [
        "Desain responsif estetik dengan live countdown ceremony waktu acara.",
        "Fitur autoplay background music berizin pengguna dan integrasi peta lokasi navigasi acara.",
        "Form konfirmasi kehadiran (RSVP) serta penyampaian doa/ucapan selamat dari para tamu."
      ],
      architecture: "Mobile-First Semantic Layout -> CSS Keyframe Animations -> Event Countdown Engine -> RSVP Data Handler."
    }
  ],

  certificates: [
    {
      id: "cert-1",
      title: "The Implementation of Artificial Intelligence in System Engineering and Technology in Industrial Revolution 5.0",
      issuer: "Universitas Pamulang - Seminar Nasional TI",
      year: "2024",
      pdf: "assets/docs/certs/SERTIFIKAT_1_SEMINAR TEKNIK INFORMATIKA The Implementation of Artificial Intelligence in System Engineering and Technology in Industrial Revolution 5.0.pdf"
    },
    {
      id: "cert-5",
      title: "Artificial Intelligence as Smart Solutions for Indonesia's Future",
      issuer: "Universitas Pamulang - Seminar Nasional AI",
      year: "2024",
      pdf: "assets/docs/certs/SERTIFIKAT_5_SEMINAR ARTIFICIAL INTELLIGENCE AS SMART SOLUTIONS FOR INDONESIA'S FUTURE.pdf"
    },
    {
      id: "cert-6",
      title: "Masa Depan Web Development - Membangun Generasi Programmer Yang Andal, Kreatif, dan Berdaya Saing",
      issuer: "Universitas Pamulang - Seminar Web Development",
      year: "2024",
      pdf: "assets/docs/certs/SERTIFIKAT_6_SEMINAR NASIONAL TEKNIK INFORMATIKA  Masa Depan Web Development - Membangun Generasi Programmer Yang Andal, Kreatif, dan Berdaya Saing.pdf"
    },
    {
      id: "cert-7",
      title: "Beyond Technical Skills: Leadership, Creativity, and Digital Personal Branding in the Era of AI",
      issuer: "Universitas Pamulang",
      year: "2024",
      pdf: "assets/docs/certs/SERTIFIKAT_7_SEMINAR BEYOND TECHNICAL SKILLS LEADERSHIP, CREATIVITY, AND DIGITAL PERSONAL BRANDING IN THE ERA OF ARTIFICIAL INTELLIGENCE.pdf"
    },
    {
      id: "cert-8",
      title: "Professional Discipline for Ethical Artificial Intelligence and Critical Thinking in Informatics",
      issuer: "Universitas Pamulang",
      year: "2024",
      pdf: "assets/docs/certs/SERTIFIKAT_8_PROFESSIONAL DISCIPLINE FOR ETHICAL ARTIFICIAL INTELLIGENCE AND CRITICAL THINKING IN INFORMATICS.pdf"
    },
    {
      id: "cert-toefl",
      title: "Official English Proficiency Certification (TOEFL)",
      issuer: "Lembaga Bahasa Universitas Pamulang",
      year: "2024",
      pdf: "assets/docs/certs/SERTIFIKAT_TOEFL_260810080787_MUHAMMAD FAIZ RABBANI.PDF"
    }
  ]
};
