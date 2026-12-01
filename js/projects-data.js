/**
 * Data Terstruktur Proyek & Sertifikasi Resmi
 * Muhammad Faiz Rabbani
 */

const PORTFOLIO_DATA = {
  projects: [
    {
      id: "dwitunggal-portal",
      category: "web",
      statusBadge: "LIVE PRODUCTION",
      context: "PORTAL KORPORAT MULTIBAHASA · 2026",
      title: "Multilingual Corporate Web Portal & Media Pipeline",
      subtitle: "PT Dwi Tunggal Jaya Abadi & LPK Delta Abadi Internasional",
      impact: "Live 3 bahasa (ID/EN/JA) · 10+ halaman · 164 aset media terotomasi via Python & FFmpeg",
      summary: "Portal korporat resmi multi-halaman (10+ halaman) dan sistem pendaftaran online berstandar regulasi dengan lokalisasi 3 bahasa (Indonesia, Inggris, Jepang), SEO JSON-LD Schema.org, serta skrip Python sinkronisasi 164 aset media Google Drive.",
      image: "assets/img/projects/dwitunggal_portal_ui.webp",
      liveUrl: "https://dwideltainternational.com",
      liveUrlLabel: "Kunjungi Situs Live",
      tags: ["HTML5 Semantic", "Multilingual i18n (ID/EN/JA)", "PHP Registration", "Python Media Pipeline", "FFmpeg & WebP", "SEO Schema.org"],
      highlights: [
        "Merancang dan mengembangkan 10+ halaman korporat responsif (Profil, Program, Pelatihan, Destinasi Negara, Government Relations, Galeri, Testimoni) beserta modul pendaftaran kandidat online.",
        "Mengimplementasikan mesin lokalisasi i18n tiga bahasa (Indonesia, Inggris, Jepang) dan structured data JSON-LD Schema.org untuk visibilitas pencarian global.",
        "Membangun 25+ skrip otomasi Python untuk menginventarisasi, mengunduh, dan mengoptimalkan 164 aset media Google Drive (46 video promosi via FFmpeg, 78 poster WebP, dan 39 dokumen)."
      ],
      architecture: "Multilingual i18n JSON Engine (ID/EN/JA) -> Semantic HTML5 & Minified CSS Build -> Schema.org JSON-LD -> Python Google Drive & FFmpeg Asset Pipeline -> Online Registration & WhatsApp Relay."
    },
    {
      id: "multi-country-cv-engine",
      category: ["ai", "web"],
      statusBadge: "INTERNAL SYSTEM",
      context: "OTOMASI DOKUMEN & OCR · 130+ BERKAS",
      title: "Automated Multi-Country CV & OCR Pipeline",
      subtitle: "Pipeline Produksi Dokumen Standar Internasional (Jepang, Dubai, Kuwait & Turki)",
      impact: "Pangkas produksi berhari-hari → menit · 130+ dokumen A4 zero-gap (PDF, DOCX, XLSX)",
      summary: "Pipeline ekstraksi OCR dari berkas CV mentah/fisik dan generator massal CV standar penempatan internasional A4 1-halaman bebas celah berbasis Python, Playwright Chromium, DOCX, dan Excel.",
      image: "assets/img/projects/cv_automation_pipeline.webp",
      tags: ["Python", "Playwright Chromium", "OCR Pipeline", "python-docx", "Excel Automation", "Print CSS"],
      highlights: [
        "Mengotomasi regenerasi 130+ CV standar penempatan internasional secara presisi, mencakup 89 CV batch Dubai/SMK Wikrama, 36 paket CV dwibahasa Jepang, serta batch Turki dan spesialis Pastry.",
        "Membangun pipeline OCR (PowerShell & Python) untuk mengekstrak teks riwayat kerja serta menormalisasi pas foto studio 3:4 dari berkas PDF/fisik tidak terstruktur ke skema JSON terstandarisasi.",
        "Merancang engine render A4 Portrait zero-gap bleed berbasis Playwright Headless Chromium dan multi-exporter DOCX/XLSX yang memangkas penyusunan ratusan CV dari berhari-hari menjadi hitungan menit."
      ],
      architecture: "Raw PDF & Physical CVs -> PowerShell/Python OCR Extractor -> Structured JSON Schema & 3:4 Photo Processor -> Playwright Chromium Zero-Gap A4 Renderer -> PDF, DOCX & XLSX Batch Output."
    },
    {
      id: "turki-audit-sync",
      category: "ai",
      statusBadge: "INTERNAL SYSTEM",
      context: "AUDIT DATA & EXCEL BI · 154 PROFIL",
      title: "Multi-Channel Candidate Audit & 9-Tab Excel Engine",
      subtitle: "Sistem Audit Kelengkapan Legalitas & Sinkronisasi Portal Kerja Internasional",
      impact: "154 profil teraudit otomatis · Workbook reaktif 9+ tab · 100% aman tanpa menimpa input admin",
      summary: "Sistem audit kelengkapan 6 dokumen legalitas dan sinkronisasi multi-channel (Google Drive, Google Forms, & Portal Kerja) berbasis Python serta Master Workbook Excel reaktif 9+ tab.",
      image: "assets/img/projects/turki_audit_engine.webp",
      tags: ["Python", "openpyxl", "Google Drive Sync", "Dynamic Excel Formulas", "Data Auditing"],
      highlights: [
        "Mengaudit dan mengklasifikasikan 154 kandidat perhotelan Turki (termasuk 15 kandidat terpilih Kempinski Hotel) secara otomatis ke dalam 5 kategori skor kelengkapan berkas (6/6 lengkap hingga <=2/6).",
        "Merancang arsitektur Master Workbook Excel 9+ tab reaktif berbasis formula non-array INDEX/MATCH dan chained VLOOKUP yang memfilter progres portal 100% (81 kandidat) dan status keaktifan secara real-time.",
        "Membangun algoritma sinkronisasi non-destruktif (update_all_audit.py) yang memvalidasi ukuran video perkenalan (<=15MB), memetakan 22 posisi hotel resmi, dan menjaga input manual admin 100% aman."
      ],
      architecture: "Google Drive Shared Folders & GForms CSV -> Python Multi-Channel Consolidator -> Non-Destructive State Sync -> 9-Tab Reactive Excel Workbook (INDEX/MATCH) -> Automated Markdown Executive Audit."
    },
    {
      id: "google-flow-video-studio",
      category: ["media", "ai"],
      statusBadge: "PLAYABLE VIDEO",
      context: "GENERATIVE AI VIDEO · GOOGLE FLOW",
      title: "AI Video Production & Recruitment Ad Studio",
      subtitle: "Produksi 40+ Video Iklan Multi-Adegan, Image-to-Video & Brand Motion",
      impact: "40+ video AI siap tayang · 4 kampanye multi-adegan · 4 klip bisa diputar langsung di sini",
      summary: "Produksi 40+ aset video iklan rekrutmen multi-adegan, animasi foto pelatihan (Image-to-Video), dan bumper logo korporat menggunakan Google Flow (Veo), storyboard prompt engineering 3 adegan, serta post-production FFmpeg & VoiceCleaner.",
      image: "assets/img/projects/google_flow_video_studio.webp",
      tags: ["Google Flow (Veo)", "AI Video Prompting", "Image-to-Video", "3-Scene Storyboard", "Audio Voice Cleaning", "FFmpeg"],
      highlights: [
        "Memproduksi 4 kampanye video iklan rekrutmen luar negeri multi-adegan (Arabic Restaurant & Café, Japanese Restaurant, Bakery Kuwait, dan Coffee Barista) dengan arsitektur prompt 3×10 detik lengkap dengan voiceover dan musik latar.",
        "Mengubah dokumentasi foto statis pelatihan Pastry, keberangkatan kandidat, serta identitas logo korporat menjadi video animasi realistis (Image-to-Video & Brand Motion) menggunakan Google Flow.",
        "Mengelola alur pasca-produksi secara end-to-end meliputi kompilasi multi-klip (Video Project 4–7), pembersihan noise audio lapangan (VoiceCleaner), hingga transcoding H.264 siap tayang lintas media sosial & website."
      ],
      architecture: "Brief & Reference Photos -> 3-Scene Storyboard Prompting (Gemini) -> Google Flow / Veo Generation (Text & Image-to-Video) -> VoiceCleaner & Multi-Clip Edit -> FFmpeg H.264 Social & Web Delivery.",
      videos: [
        {
          title: "Bakery & Café Kuwait — Cinematic Ad",
          meta: "9:16 Vertical Reels · 00:36 · 3-Scene Google Flow + VO",
          src: "assets/video/flow_bakery_recruitment.mp4",
          poster: "assets/video/poster_bakery.webp",
          orientation: "portrait"
        },
        {
          title: "Japanese Restaurant & Café — Multi-Scene Ad",
          meta: "9:16 Vertical Reels · 00:47 · Cook Helper & Service Campaign",
          src: "assets/video/flow_japanese_resto_ad.mp4",
          poster: "assets/video/poster_japanese.webp",
          orientation: "portrait"
        },
        {
          title: "Pelatihan Pastry — Image-to-Video",
          meta: "16:9 Landscape · 00:08 · Photo-to-Video + Backsound",
          src: "assets/video/flow_pastry_image_to_video.mp4",
          poster: "assets/video/poster_pastry.webp",
          orientation: "landscape"
        },
        {
          title: "Brand Logo Intro & Closing Motion",
          meta: "16:9 Landscape · 00:08 · Corporate Identity Bumper",
          src: "assets/video/flow_logo_brand_motion.mp4",
          poster: "assets/video/poster_logo.webp",
          orientation: "landscape"
        }
      ]
    },
    {
      id: "chatgpt-flyer-audit-studio",
      category: ["media", "ai"],
      statusBadge: "AUDITED GALLERY",
      context: "GENERATIVE DESIGN & VISUAL QC · 50+ FLYER",
      title: "AI Recruitment Flyer & Professional Visual Audit",
      subtitle: "Desain Kampanye Lintas 6 Negara dengan SOP Audit Kualitas 5-Titik",
      impact: "50+ flyer siap publikasi lintas 6 negara · Lolos Audit QC 5-titik (anti-typo & brand-safe)",
      summary: "Produksi 50+ flyer rekrutmen internasional siap publikasi menggunakan ChatGPT Image Generation yang melewati standar Audit Flyer Profesional 5-titik (anti-typo AI, akurasi gaji & persyaratan, konsistensi dual-logo, hierarki baca mobile, serta validasi CTA resmi).",
      image: "assets/img/projects/chatgpt_flyer_audit_studio.webp",
      tags: ["ChatGPT Image Gen", "Visual Design Prompting", "Professional Flyer Audit", "Brand QC", "Recruitment Marketing", "WebP Optimization"],
      highlights: [
        "Merancang dan memproduksi 50+ flyer rekrutmen lintas sektor & negara (Jerman, Kuwait, Turki, Jepang, hingga Eropa) dengan gaya visual khusus industri: Hospitality, Medis, F&B, Teknik Mekanik, hingga Pastry.",
        "Menerapkan SOP Audit Flyer Profesional 5-titik pada setiap keluaran AI: eliminasi artefak/typo teks, validasi kejernihan dual-logo korporat, verifikasi angka gaji (KWD/TL/EUR) & syarat legalitas, serta keseragaman kontak WhatsApp/Instagram resmi.",
        "Menyesuaikan rasio & keterbacaan tipografi untuk distribusi cepat di WhatsApp Broadcast, Instagram Feed/Story, dan portal korporat dalam format WebP beresolusi tinggi."
      ],
      architecture: "Job Spec Brief & Salary Sheet -> Structured Visual Prompting (ChatGPT Image Gen) -> 5-Point Professional Flyer Audit (Typography, Logo, Facts, Hierarchy, CTA) -> Revision Pass -> High-Res WebP Distribution.",
      gallery: [
        {
          title: "Perhotelan Turki — 36.000 Lira/Bulan",
          meta: "Turki · Hospitality · Housekeeping, Waiter & Receptionist",
          auditNote: "Lolos QC: dual-logo tajam, konversi kurs & rincian fasilitas gratis terstruktur rapi, nol typo teks Indonesia.",
          src: "assets/img/flyers/flyer_turki_hotel.webp"
        },
        {
          title: "Mechanical Assembly Specialist — Jerman",
          meta: "Jerman · Skilled Worker Visa §18a · Montagefachkraft",
          auditNote: "Lolos QC: infografis padat 3-blok (Usia, Anerkennung, 8 Dokumen Visa) terbaca jelas dengan aksen visual Jerman.",
          src: "assets/img/flyers/flyer_jerman_mechanical.webp"
        },
        {
          title: "Registered Nurses — Kuwait (550 KWD)",
          meta: "Kuwait · Medis · S1 Keperawatan & STR Aktif",
          auditNote: "Lolos QC: hierarki judul & badge gaji 550 KWD kontras tinggi, persyaratan STR & bahasa Inggris akurat.",
          src: "assets/img/flyers/flyer_kuwait_nurse.webp"
        },
        {
          title: "Japanese Restaurant & Café — Kuwait & Turki",
          meta: "Kuwait & Turki · F&B · Cook, Cook Helper & Service",
          auditNote: "Lolos QC: tabel perbandingan gaji lintas mata uang (KWD & TL) presisi dengan nuansa tipografi Jepang konsisten.",
          src: "assets/img/flyers/flyer_japanese_resto.webp"
        },
        {
          title: "Female Barista — Kuwait (160 KD/Bulan)",
          meta: "Kuwait · Coffee Specialty · SMA/SMK & Active English",
          auditNote: "Lolos QC: tata letak clean mobile-first, highlight gaji + strip ikon kualifikasi bawah & CTA WA Only valid.",
          src: "assets/img/flyers/flyer_kuwait_barista.webp"
        },
        {
          title: "Pastry Chef — International Hospitality",
          meta: "Hospitality · Culinary · Min. 1 Tahun Pengalaman",
          auditNote: "Lolos QC: palet editorial hangat harmonis, checklist kualifikasi rapi, alamat BSD & media sosial terverifikasi.",
          src: "assets/img/flyers/flyer_pastry_chef.webp"
        }
      ]
    },
    {
      id: "toko-cendera-mata",
      category: ["business", "web"],
      statusBadge: "CLIENT SYSTEM",
      context: "SISTEM RITEL & PAJAK · 2026",
      title: "Sistem Kasir POS & Faktur Pembelian PPN 11%",
      subtitle: "Aplikasi Kasir Ritel Mandiri & Kalkulasi Pajak Real-Time",
      impact: "Zero-dependency PHP POS · Diskon member berjenjang + DPP/PPN 11% real-time siap cetak",
      summary: "Aplikasi kasir digital (POS) & penerbit faktur pembelian interaktif berbasis PHP Native dan JavaScript DOM dengan kalkulasi diskon berjenjang member, DPP, PPN 11%, dan tata letak siap cetak.",
      image: "assets/img/projects/toko_cendera_mata_indah.png",
      tags: ["PHP Native", "JavaScript DOM", "Live Calculation", "Tiered Discount", "PPN 11%", "Print CSS"],
      highlights: [
        "Membangun sistem kasir POS dan penerbitan nota transaksi resmi dengan arsitektur single-file PHP mandiri tanpa dependensi framework eksternal.",
        "Mengembangkan fitur Live Payment Summary yang secara real-time menghitung subtotal, diskon berjenjang member (Non-Member 0% hingga Member 10%), DPP, dan PPN 11%.",
        "Menyediakan validasi formulir terstruktur, penomoran nota transaksi otomatis, serta styling cetak dokumen (@media print) yang bersih dan presisi."
      ],
      architecture: "Single-File Native PHP Architecture -> Real-Time DOM Event Listener -> Dynamic Item & Quantity Aggregator -> Tiered Discount & Tax Engine -> Print-Ready CSS Layout."
    },
    {
      id: "delta-abadi-platform",
      category: "web",
      statusBadge: "INTERNAL SYSTEM",
      context: "FULL-STACK ENTERPRISE · NEXT.JS 16",
      title: "Enterprise Candidate & Compliance Platform",
      subtitle: "Platform Manajemen Kandidat & Verifikasi Legalitas Terkontainerisasi",
      impact: "Arsitektur Full-Stack Docker (Next.js 16 + Express 5 + Prisma) · Auth JWT & validasi Zod",
      summary: "Platform manajemen kandidat magang luar negeri terintegrasi berbasis Next.js 16 (App Router), React 19, Express 5, dan Prisma ORM dengan verifikasi dokumen paspor, visa, dan sertifikat bahasa.",
      image: "assets/img/projects/lpk_platform.jpg",
      tags: ["Next.js 16", "React 19", "Express 5", "Prisma ORM", "Tailwind CSS v4", "Docker"],
      highlights: [
        "Membangun arsitektur full-stack terkontainerisasi Docker dengan pemisahan frontend Next.js 16 App Router dan backend RESTful API Express 5.",
        "Mendesain sistem pelacakan dokumen legalitas kandidat (Paspor, Visa, Sertifikat N4/N5 bahasa Jepang) dengan validasi schema Zod dan autentikasi JWT.",
        "Menyediakan dashboard interaktif analitik pendaftaran dan kehadiran pelatihan menggunakan Recharts dan Redux Toolkit."
      ],
      architecture: "Next.js 16 (App Router) + Tailwind CSS v4 -> Express 5 API Service + JWT Auth -> Prisma ORM -> PostgreSQL / Cloud Storage."
    },
    {
      id: "cert-id-poster-engine",
      category: ["ai", "media"],
      statusBadge: "INTERNAL SYSTEM",
      context: "BATCH PRINT & DOCUMENT ENGINE · 2026",
      title: "PBK Certificate, Katakana ID & Job Poster Suite",
      subtitle: "Generator Sertifikat Pemerintah, ID Card 300 DPI & Master Poster Lowongan",
      impact: "60+ sertifikat Disnaker + ID Card Katakana 300 DPI + master poster 2.684 kuota otomatis",
      summary: "Suite produksi dokumen pelatihan resmi dan publikasi rekrutmen berbasis Python: generator 60+ sertifikat PBK Disnaker Tangerang Selatan, aplikasi ID Card Katakana N4 (300 DPI), dan renderer poster lowongan.",
      image: "assets/img/projects/cert_poster_suite.webp",
      tags: ["Python", "python-pptx", "HTML-to-PNG", "Print 300 DPI", "Katakana N4"],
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
      statusBadge: "INTERNAL SYSTEM",
      context: "EXECUTIVE BI & ANALYTICS · 2026",
      title: "Recruitment Funnel & TikTok Live BI Analytics",
      subtitle: "Dashboard Konversi Leads, Retensi Peserta & Performa 17 Sesi Live",
      impact: "Workbook KPI 7-sheet · Analitik 17 sesi Live (86,6K+ likes) & matriks beban kerja 9 PIC",
      summary: "Sistem pelaporan eksekutif yang memetakan conversion funnel pendaftar hingga kontrak kerja luar negeri, evaluasi akar masalah retensi peserta, serta analitik 17 sesi kampanye Live TikTok.",
      image: "assets/img/projects/cpmi_marketing_analytics.webp",
      tags: ["Funnel Analytics", "Python OpenPyXL", "Executive KPI", "Retention Analysis", "Campaign BI"],
      highlights: [
        "Membangun Master Workbook eksekutif 7-sheet yang melacak konversi 61 inbound leads, seleksi SLIK OJK/BI Checking, 26 siswa aktif kelas Jepang & Inggris, hingga keberhasilan kontrak kerja resmi di Kuwait.",
        "Menganalisis performa 17 sesi siaran kampanye Live TikTok (durasi 17+ jam, 1.792 penonton unik, dan 86.602+ likes dengan rekor 40,5K likes/sesi) guna mengoptimalkan akuisisi calon kandidat.",
        "Menyusun Root Cause Analysis retensi peserta beserta matriks beban kerja 9 PIC pembina, serta mengotomasi pembersihan/styling data sosialisasi Disnaker Tangsel & program SMK Go Global."
      ],
      architecture: "Inbound Leads & TikTok LIVE Center Metrics -> Python Data Cleansing & OpenPyXL Styling -> 7-Sheet Executive KPI & PIC Matrix -> Conversion Funnel & Retention Strategy Report."
    },
    {
      id: "danatowa",
      category: ["business", "ai"],
      statusBadge: "CLIENT SYSTEM",
      context: "OTOMASI PEMBAYARAN UMKM · ANDROID",
      title: "DanaToWA — Real-Time Payment Relay",
      subtitle: "Otomatisasi Konfirmasi Pembayaran DANA ke WhatsApp Pelanggan",
      impact: "Eliminasi cek bukti transfer manual · Kirim struk otomatis via Webhook WhatsApp",
      summary: "Aplikasi Android pendeteksi mutasi notifikasi pembayaran DANA secara otomatis yang meneruskan struk konfirmasi pesanan ke nomor WhatsApp pelanggan melalui webhook.",
      image: "assets/img/projects/danatowa_editorial.webp",
      tags: ["Android", "Kotlin", "Webhook Relay", "WhatsApp API", "Automation"],
      highlights: [
        "Mendeteksi mutasi dan notifikasi pembayaran e-wallet DANA secara otomatis dari perangkat kasir tanpa intervensi manual.",
        "Mengirim struk dan konfirmasi pesanan ke nomor WhatsApp pembeli secara instan melalui integrasi webhook.",
        "Memangkas antrean verifikasi bukti transfer manual pada operasional harian mitra UMKM."
      ],
      architecture: "Notification Listener Service (Android) -> Webhook Relay Dispatcher -> WhatsApp Automation Engine -> Struk Digital Generator."
    },
    {
      id: "dwitunggal-cv",
      category: "web",
      statusBadge: "INTERNAL SYSTEM",
      context: "WEB APPLICATION · REACT 19",
      title: "Bilingual CV Builder & Career Hub",
      subtitle: "Aplikasi Web Pengisian Profil & Ekspor Rirekisho Dwibahasa",
      impact: "Ekspor langsung DOCX, ExcelJS & PDF dari browser · Backend Neon Serverless PostgreSQL",
      summary: "Aplikasi web mandiri berbasis React 19, TypeScript, dan Neon Serverless PostgreSQL untuk pengisian profil dan ekspor Rirekisho dwibahasa (Indonesia & Jepang) peserta pemagangan.",
      image: "assets/img/projects/dwitunggal_cv_ui.webp",
      tags: ["React 19", "TypeScript", "Tailwind CSS", "Neon PostgreSQL", "Docx Engine"],
      highlights: [
        "Membangun aplikasi web production-ready dengan arsitektur modern TypeScript, Vite, dan React 19 untuk input profil peserta secara mandiri.",
        "Menyediakan fitur ekspor dokumen langsung dari browser ke format DOCX standar Jepang, ExcelJS, dan PDF.",
        "Mengintegrasikan penyimpanan cloud serverless menggunakan Neon PostgreSQL dengan deployment di Vercel."
      ],
      architecture: "React 19 + Vite -> Tailwind CSS v4 -> Neon Serverless PostgreSQL -> Client/Server Docx & Excel Templater."
    },
    {
      id: "smk-absensi",
      category: "web",
      statusBadge: "CLIENT SYSTEM",
      context: "SISTEM INFORMASI SEKOLAH · 2024",
      title: "Sistem Absensi, Evaluasi Siswa & Rekap VA BNI",
      subtitle: "SMK Penerbangan Dirghantara",
      impact: "Otomasi rekonsiliasi tagihan VA BNI, rapor PSKK & algoritma ranking siswa berprestasi",
      summary: "Sistem informasi absensi harian berbasis web, pengolahan data tagihan Virtual Account BNI, rekapitulasi rapor PSKK, serta algoritma pemeringkatan siswa berprestasi.",
      image: "assets/img/projects/smk_login.png",
      tags: ["Web Information System", "Data Automation", "Ranking Algorithm", "VA BNI Bridge"],
      highlights: [
        "Membangun dan mengimplementasikan sistem pencatatan absensi digital dan evaluasi akademik siswa berbasis web.",
        "Mengembangkan algoritma pembobotan nilai presensi dan akademik untuk penentuan peringkat siswa berprestasi secara objektif.",
        "Mengotomasi rekonsiliasi data tagihan Virtual Account BNI dan rekapitulasi nilai rapor PSKK sekolah."
      ],
      architecture: "Web Application Interface -> Relational Attendance & Grading Store -> Weighted Ranking Engine -> BNI Virtual Account Data Bridge."
    },
    {
      id: "iot-pet-feeder",
      category: "business",
      statusBadge: "HARDWARE PROTOTYPE",
      context: "EMBEDDED IOT SYSTEM · ESP32",
      title: "Smart Automated Pet Feeder with Telegram Bot",
      subtitle: "ESP32 Embedded Automation System",
      impact: "Kendali jarak jauh via Telegram Bot · Telemetri ultrasonik HC-SR04 & servo terkalibrasi",
      summary: "Dispenser pakan otomatis berbasis mikrokontroler ESP32 terintegrasi Telegram Bot API, sensor ultrasonik HC-SR04 pemantau sisa stok pakan, dan aktuator motor servo.",
      image: "assets/img/projects/iot_pet_feeder.jpg",
      tags: ["ESP32", "Arduino C++", "Telegram Bot API", "HC-SR04", "IR Sensor", "Servo Motor"],
      highlights: [
        "Kendali pemberian pakan jarak jauh melalui perintah Telegram Bot (/feed untuk porsi manual, /status untuk telemetri sensor).",
        "Sensor ultrasonik HC-SR04 mengukur ketinggian sisa pakan pada wadah dan mengirim peringatan otomatis saat stok menipis.",
        "Mekanisme bukaan katup motor servo terkalibrasi dengan jeda pengaman guna menjaga takaran porsi tetap konsisten."
      ],
      architecture: "ESP32 WiFi Microcontroller -> UniversalTelegramBot Client -> HC-SR04 & IR Sensor Reading -> Servo Dispenser Actuator."
    },
    {
      id: "bank-sampah",
      category: "web",
      statusBadge: "WEB PLATFORM",
      context: "PLATFORM KOMUNITAS · PHP MVC",
      title: "Bank Sampah Indonesia Web Platform",
      subtitle: "Sistem Manajemen Setoran Sampah & Buku Besar Nasabah",
      impact: "Kalkulator konversi timbangan ke saldo Rupiah · Buku besar nasabah & grafik Chart.js",
      summary: "Aplikasi web pengelolaan bank sampah terpadu dengan kalkulator konversi timbangan otomatis, buku besar tabungan nasabah, visualisasi grafik setoran, dan penukaran poin.",
      image: "assets/img/projects/bank_sampah.jpg",
      tags: ["PHP MVC", "MySQL", "Chart.js", "Bootstrap 5", "Financial Ledger"],
      highlights: [
        "Kalkulator dinamis untuk menghitung konversi berat sampah per kategori ke saldo rupiah dan perolehan poin nasabah.",
        "Dashboard nasabah yang menyajikan riwayat transaksi dan grafik pertumbuhan setoran bulanan menggunakan Chart.js.",
        "Modul penukaran saldo/poin serta panel administrasi untuk audit buku besar keluar-masuk transaksi."
      ],
      architecture: "PHP MVC Architecture -> MySQL Relational Database -> Chart.js Visualizer Engine -> Points & Cashout Transaction Ledger."
    },
    {
      id: "nlp-sentiment-analysis",
      category: "ai",
      statusBadge: "DATA SCIENCE",
      context: "MACHINE LEARNING & NLP · PYTHON",
      title: "NLP Sentiment Analysis on App Reviews",
      subtitle: "Indonesian Text Classification Pipeline",
      impact: "Akurasi uji 94,2% pada ribuan ulasan Bahasa Indonesia · Pipeline Sastrawi & TF-IDF",
      summary: "Pipeline pengolahan bahasa alami (NLP) bahasa Indonesia untuk klasifikasi sentimen ribuan ulasan aplikasi Google Play Store menggunakan Python, Sastrawi, dan TF-IDF.",
      image: "assets/img/projects/nlp_sentiment.jpg",
      tags: ["Python", "Scikit-Learn", "NLP Sastrawi", "TF-IDF", "Data Science"],
      highlights: [
        "Tahapan text preprocessing bahasa Indonesia menyeluruh meliputi case folding, normalisasi kata baku, stopword removal, dan stemming Sastrawi.",
        "Pembobotan fitur kata kunci menggunakan Term Frequency-Inverse Document Frequency (TF-IDF).",
        "Evaluasi model klasifikasi dengan akurasi uji 94,2% disertai analisis Confusion Matrix dan distribusi topik keluhan pengguna."
      ],
      architecture: "Google Play Scraper -> NLP Text Preprocessing (Sastrawi/NLTK) -> TF-IDF Vectorizer -> Supervised Classification Model -> Evaluation Report."
    },
    {
      id: "kopi-kenangan",
      category: ["business", "web"],
      statusBadge: "WEB COMMERCE",
      context: "WEB COMMERCE · ALPINE.JS",
      title: "Kedai Kopi Kenangan Senja",
      subtitle: "Katalog Produk & Pemesanan Langsung WhatsApp",
      impact: "Keranjang belanja reaktif tanpa reload (Alpine.js) · Checkout terformat otomatis ke WhatsApp",
      summary: "Antarmuka pemesanan kedai kopi dengan pengelolaan keranjang belanja reaktif berbasis Alpine.js dan pengiriman rincian pesanan terformat langsung ke WhatsApp kasir.",
      image: "assets/img/projects/kopi_kenangan.jpg",
      tags: ["Alpine.js", "Semantic HTML5", "Custom CSS3", "WhatsApp Order Flow"],
      highlights: [
        "Pengelolaan state keranjang belanja (tambah, ubah kuantitas, hitung subtotal Rupiah) secara ringan menggunakan Alpine.js.",
        "Validasi formulir pelanggan dan pratinjau rincian item sebelum melakukan checkout.",
        "Pemformatan pesan pesanan otomatis yang langsung diteruskan ke nomor WhatsApp operasional kedai."
      ],
      architecture: "HTML5 Semantic -> Custom CSS3 -> Alpine.js Reactive Store -> WhatsApp Order Gateway."
    },
    {
      id: "faya-wedding",
      category: "web",
      statusBadge: "FRONTEND UI",
      context: "INTERACTIVE FRONTEND · WEB",
      title: "Faya Wedding — Digital Invitation",
      subtitle: "Undangan Acara Responsif & Buku Tamu",
      impact: "Desain mobile-first responsif · Countdown real-time, navigasi peta & RSVP terintegrasi",
      summary: "Halaman undangan acara berbasis mobile-first dengan penghitung waktu mundur real-time, integrasi navigasi lokasi, kontrol audio latar, dan konfirmasi kehadiran (RSVP).",
      image: "assets/img/projects/wedding_bg.webp",
      tags: ["HTML5", "CSS3", "JavaScript", "Countdown Engine", "Mobile-First UI"],
      highlights: [
        "Tata letak responsif mobile-first dengan tipografi editorial dan penghitung mundur jadwal acara secara real-time.",
        "Kontrol pemutar audio latar ramah kebijakan browser serta tautan langsung ke penunjuk arah peta lokasi.",
        "Formulir konfirmasi kehadiran (RSVP) terintegrasi untuk pencatatan jumlah tamu secara akurat."
      ],
      architecture: "Mobile-First Semantic Layout -> CSS Transitions -> Event Countdown Engine -> RSVP Data Handler."
    }
  ],

  certificates: [
    {
      id: "cert-toefl",
      featured: true,
      badge: "Sertifikasi Bahasa Resmi",
      title: "Official English Proficiency Certification (TOEFL)",
      issuer: "Lembaga Bahasa Universitas Pamulang",
      year: "2024",
      pdf: "assets/docs/certs/SERTIFIKAT_TOEFL_260810080787_MUHAMMAD FAIZ RABBANI.PDF"
    },
    {
      id: "cert-1",
      badge: "Rekayasa Sistem & AI",
      title: "Implementation of Artificial Intelligence in System Engineering 5.0",
      issuer: "Seminar Nasional Teknik Informatika UNPAM",
      year: "2024",
      pdf: "assets/docs/certs/SERTIFIKAT_1_SEMINAR TEKNIK INFORMATIKA The Implementation of Artificial Intelligence in System Engineering and Technology in Industrial Revolution 5.0.pdf"
    },
    {
      id: "cert-8",
      badge: "Etika & Informatika",
      title: "Ethical Artificial Intelligence & Critical Thinking in Informatics",
      issuer: "Fakultas Ilmu Komputer UNPAM",
      year: "2024",
      pdf: "assets/docs/certs/SERTIFIKAT_8_PROFESSIONAL DISCIPLINE FOR ETHICAL ARTIFICIAL INTELLIGENCE AND CRITICAL THINKING IN INFORMATICS.pdf"
    },
    {
      id: "cert-6",
      badge: "Rekayasa Web",
      title: "Masa Depan Web Development: Programmer Andal & Berdaya Saing",
      issuer: "Seminar Nasional Web Development UNPAM",
      year: "2024",
      pdf: "assets/docs/certs/SERTIFIKAT_6_SEMINAR NASIONAL TEKNIK INFORMATIKA  Masa Depan Web Development - Membangun Generasi Programmer Yang Andal, Kreatif, dan Berdaya Saing.pdf"
    },
    {
      id: "cert-5",
      badge: "Solusi AI Terapan",
      title: "Artificial Intelligence as Smart Solutions for Indonesia's Future",
      issuer: "Seminar Nasional AI UNPAM",
      year: "2024",
      pdf: "assets/docs/certs/SERTIFIKAT_5_SEMINAR ARTIFICIAL INTELLIGENCE AS SMART SOLUTIONS FOR INDONESIA'S FUTURE.pdf"
    },
    {
      id: "cert-7",
      badge: "Kepemimpinan Teknologi",
      title: "Leadership, Creativity & Digital Personal Branding in the Era of AI",
      issuer: "Universitas Pamulang",
      year: "2024",
      pdf: "assets/docs/certs/SERTIFIKAT_7_SEMINAR BEYOND TECHNICAL SKILLS LEADERSHIP, CREATIVITY, AND DIGITAL PERSONAL BRANDING IN THE ERA OF ARTIFICIAL INTELLIGENCE.pdf"
    }
  ]
};
