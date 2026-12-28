export type ProjectCategory =
  | 'Semua'
  | 'Cloud & Sistem'
  | 'Web & Real-Time'
  | 'AI & Data'
  | 'IoT & 3D'
  | 'IT GRC & Riset';

export interface ProjectMedia {
  src: string;
  alt: string;
  caption: string;
  watermarkLabel?: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  role: string;
  category: Exclude<ProjectCategory, 'Semua'>;
  period: string;
  summary: string;
  context: string;
  highlights: string[];
  stack: string[];
  image: string;
  imageAlt: string;
  imageFit?: 'cover' | 'contain';
  watermarkLabel?: string;
  gallery?: ProjectMedia[];
  featured?: boolean;
  repoUrl?: string;
  repoLabel?: string;
  metricsLabel?: string;
}

export interface CapabilityDomain {
  id: string;
  index: string;
  title: string;
  description: string;
  items: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  description: string;
  credential?: string;
  certId?: string;
}

export interface CommitteeItem {
  title: string;
  event: string;
  period: string;
  certId?: string;
}

export interface ExperiencePhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  event: string;
  period: string;
  orientation?: 'landscape' | 'portrait';
}

export type CertCategory =
  | 'Semua'
  | 'Teknis & Mentoring'
  | 'Seminar & AI'
  | 'Bahasa & Manajemen'
  | 'Organisasi & Panitia';

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  period: string;
  category: Exclude<CertCategory, 'Semua'>;
  detail?: string;
  image?: string;
  imageAlt?: string;
}

export const PROFILE = {
  fullName: 'Muhammad Ramadhan',
  shortName: 'Rama',
  initials: 'MR',
  roleSummary: 'S1 Sistem Informasi, UIN Sunan Ampel Surabaya',
  headlineLine1: 'Muhammad',
  headlineLine2: 'Ramadhan.',
  subheadline:
    'Merancang arsitektur backend terdistribusi, aplikasi web produksi, model data, serta tata kelola TI berbasis standar internasional.',
  location: 'Surabaya, Jawa Timur 60118',
  email: 'muh4rdnn@gmail.com',
  phone: '+62 821-3165-2906',
  whatsappUrl: 'https://wa.me/6282131652906',
  githubUrl: 'https://github.com/muhardan',
  githubLabel: 'github.com/muhardan',
  linkedinUrl: 'https://www.linkedin.com/in/muhammad-ramadhan-2223aa317',
  linkedinLabel: 'linkedin.com/in/muhammad-ramadhan-2223aa317',
  instagramUrl: 'https://instagram.com/muh4rdnn',
  instagramLabel: '@muh4rdnn',
  cvPdfUrl: '/docs/CV-Muhammad-Ramadhan.pdf',
  portfolioPdfUrl: '/docs/Portofolio-Muhammad-Ramadhan.pdf',
  portraitUrl: '/images/portrait-rama.webp',
  snapshots: [
    { value: '3.67 / 4.00', label: 'IPK Sementara (108 SKS Lulus)' },
    { value: '10 Proyek', label: 'Dokumentasi Asli & Riset' },
    { value: '30 Sertifikat', label: 'Pratinjau Terverifikasi' },
    { value: 'IBI 503', label: 'Skor Bahasa Inggris P2B UINSA' },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'cbt-queue',
    index: '01',
    title: 'CBT Queue: Dynamic Worker Queue & Exam Platform',
    role: 'Cloud & Backend Engineer',
    category: 'Cloud & Sistem',
    period: 'Okt – Nov 2026',
    summary:
      'Arsitektur antrean pekerja asinkron berbasis FastAPI, RabbitMQ, Celery, dan dua node Nginx untuk pemrosesan ujian daring bertrafik konkuren.',
    context:
      'Dirancang agar lonjakan kiriman jawaban ujian tidak membuat API macet atau database kelebihan beban, dengan isolasi jaringan frontend-net dan backend-net serta batas CPU/RAM di Docker Compose.',
    highlights: [
      'Dua layanan Nginx Alpine (port 8000 dan 8001) menyeimbangkan trafik ke 2 replika FastAPI.',
      'RabbitMQ 3.13 dikonfigurasi dengan antrean durable, volume persisten, serta healthcheck otomatis.',
      'Worker Celery diskalakan dinamis dari 2 hingga 6 instans untuk pemrosesan penilaian asinkron.',
    ],
    stack: ['Python', 'FastAPI', 'RabbitMQ', 'Celery', 'Nginx', 'Docker Compose'],
    image: '/images/projects/project-cbt-arch.webp',
    imageAlt: 'Slide asli proposal penelitian arsitektur antrean asinkron RabbitMQ, Celery, dan pembatasan kontainer Docker',
    imageFit: 'contain',
    watermarkLabel: '© Muhammad Ramadhan · Proposal CC',
    gallery: [
      {
        src: '/images/projects/project-cbt-arch.webp',
        alt: 'Diagram arsitektur antrean asinkron RabbitMQ, Celery, dan Docker',
        caption: 'Halaman proposal penelitian: pemisahan tugas asinkron & pembatasan resource Docker.',
      },
      {
        src: '/images/projects/project-cbt-method.webp',
        alt: 'Desain eksperimen 48 sesi pengujian beban terkendali CBT Queue',
        caption: 'Metodologi dan matriks 48 sesi pengujian kinerja layanan web bertrafik konkuren.',
      },
    ],
    featured: true,
    metricsLabel: '2 Nginx · 2 API · 2–6 Worker',
  },
  {
    id: 'nibras-bda-ai',
    index: '02',
    title: 'Nibras House H7C.5-2: Multimodal Fashion AI & BDA',
    role: 'Data & AI Engineer',
    category: 'AI & Data',
    period: 'Nov – Des 2026',
    summary:
      'Sistem rekomendasi busana multimodal dan pipeline Big Data Analytics untuk 251 produk Nibras House Surabaya berbasis PySpark dan Streamlit.',
    context:
      'Menggabungkan 71 produk observasi gerai offline dan 180 produk hasil crawling online ke satu katalog terkurasi, lengkap dengan indeks embedding visual dan antarmuka Streamlit empat tab.',
    highlights: [
      'Katalog terintegrasi tepat 251 produk (offline dan online) tanpa pergeseran indeks embedding matriks.',
      'Memadukan model VGG-19, SVM-RBF, dan Auto-Encoder + K-Means untuk fitur similar & mix-and-match.',
      'Antarmuka web Streamlit menyediakan katalog visual, analitik model, serta simulasi prediksi live.',
    ],
    stack: ['Python', 'PySpark', 'VGG-19', 'SVM-RBF', 'K-Means', 'Streamlit'],
    image: '/images/projects/project-nibras-streamlit.webp',
    imageAlt: 'Tangkapan layar asli aplikasi Streamlit Asisten Belanja RAG Nibras House 251 produk',
    imageFit: 'cover',
    watermarkLabel: '© Muhammad Ramadhan · Demo Streamlit',
    gallery: [
      {
        src: '/images/projects/project-nibras-streamlit.webp',
        alt: 'Tangkapan layar aplikasi Streamlit RAG Nibras House',
        caption: 'Antarmuka Streamlit live: pencarian RAG FAISS pada 251 produk (latensi 43,0 ms).',
      },
      {
        src: '/images/projects/project-nibras-c4.webp',
        alt: 'Diagram arsitektur sistem C4 Nibras Recommender App',
        caption: 'C4 Model Software Architecture kelompok H7C.5-2 (Context, Container, Component).',
      },
      {
        src: '/images/projects/project-nibras-eval.webp',
        alt: 'Grafik evaluasi segmentasi harga dan metrik retrieval BDA Nibras',
        caption: 'Evaluasi BDA 251 produk: Precision@1 95,22%, Precision@5 94,74%, HitRate@5 100%.',
      },
      {
        src: '/images/projects/project-nibras-field.webp',
        alt: 'Foto dokumentasi observasi lapangan tim BDA di gerai Nibras House Gunung Anyar Surabaya',
        caption: 'Dokumentasi observasi lapangan tim di Nibras House Gunung Anyar, Surabaya.',
      },
    ],
    featured: true,
    metricsLabel: '251 Produk · P@1 95,22%',
  },
  {
    id: 'al-faidah-florist',
    index: '03',
    title: 'Al Faidah Florist: Commercial Web & Admin Suite',
    role: 'Full-Stack Web Developer',
    category: 'Web & Real-Time',
    period: 'Sep – Des 2026',
    summary:
      'Aplikasi web katalog dan pemesanan produksi untuk Al Faidah Florist (Pasar Bunga Kayoon, Surabaya) dengan panel admin terenkripsi dan SEO teknis.',
    context:
      'Dibangun dari nol untuk kebutuhan bisnis nyata dengan fokus pada kecepatan muat mobile, alur Format Order langsung ke WhatsApp, dan manajemen katalog mandiri oleh pemilik toko.',
    highlights: [
      'Hero showcase otomatis dengan transisi halus, dukungan swipe mobile, serta filter multi-kategori.',
      'Panel /admin terlindungi hash SHA-256 bergaram, proteksi brute-force, backup JSON, dan siap Supabase.',
      'Optimasi SEO lengkap melalui JSON-LD Florist & FAQPage, sitemap.xml, robots.txt, serta security headers.',
    ],
    stack: ['React 19', 'Vite 7', 'Tailwind v4', 'Motion', 'Cloudflare Pages'],
    image: '/images/projects/project-florist-web.webp',
    imageAlt: 'Tangkapan layar asli website produksi Al Faidah Florist Surabaya',
    imageFit: 'cover',
    watermarkLabel: '© Muhammad Ramadhan · Live Web App',
    gallery: [
      {
        src: '/images/projects/project-florist-web.webp',
        alt: 'Tangkapan layar halaman utama website Al Faidah Florist',
        caption: 'Tangkapan layar langsung halaman utama Al Faidah Florist (React 19 + Tailwind v4).',
      },
      {
        src: '/images/projects/project-florist.webp',
        alt: 'Foto asli rangkaian buket bunga produksi Al Faidah Florist Surabaya',
        caption: 'Dokumentasi katalog rangkaian asli Al Faidah Florist, Pasar Bunga Kayoon.',
      },
    ],
    featured: true,
    repoUrl: 'https://github.com/muhardan/florist-al-faidah',
    repoLabel: 'github.com/muhardan/florist-al-faidah',
    metricsLabel: 'Produksi · Cloudflare Pages',
  },
  {
    id: 'it-grc-ea',
    index: '04',
    title: 'IT Security Audit (ISO 27001), Risk Register & TOGAF EA',
    role: 'IT GRC & EA Analyst',
    category: 'IT GRC & Riset',
    period: 'Sep – Okt 2026',
    summary:
      'Asesmen keamanan informasi, matriks risiko TI, SOP ITIL v4, dan cetak biru Enterprise Architecture berbasis TOGAF ADM.',
    context:
      'Mengintegrasikan evaluasi kontrol keamanan, manajemen risiko organisasi, serta pemodelan arsitektur bisnis hingga teknologi dalam satu disiplin tata kelola yang dapat diaudit.',
    highlights: [
      'Melaksanakan audit SMKI mengacu ISO/IEC 27001:2022 pada Direktorat Sistem Informasi (DSI) UNTAG Surabaya.',
      'Menyusun Risk Register ISO 31000 & ISO/IEC 27005 pada MAN Kota Surabaya dan Menwa 820 UINSA.',
      'Memodelkan arsitektur B-D-A-T menggunakan TOGAF ADM pada Sparx Enterprise Architect v15 serta SOP ITIL v4.',
    ],
    stack: ['ISO/IEC 27001:2022', 'ISO 31000', 'ISO/IEC 27005', 'ITIL v4', 'TOGAF ADM', 'Sparx EA'],
    image: '/images/projects/project-grc-audit.webp',
    imageAlt: 'Kertas kerja asli audit ISO/IEC 27001:2022 pada Direktorat Sistem Informasi YPTA UNTAG Surabaya',
    imageFit: 'contain',
    watermarkLabel: '© Muhammad Ramadhan · Kertas Kerja Audit',
    gallery: [
      {
        src: '/images/projects/project-grc-audit.webp',
        alt: 'Lembar kerja audit ISO/IEC 27001:2022 DSI YPTA UNTAG Surabaya',
        caption: 'Kertas kerja asli audit SMKI ISO/IEC 27001:2022 pada DSI YPTA UNTAG Surabaya.',
      },
      {
        src: '/images/projects/project-grc-risk.webp',
        alt: 'Matriks risiko Manual Book Manajemen Risiko Menwa 820 UINSA',
        caption: 'Metodologi dan matriks risiko 4×4 pada Manual Book Manajemen Risiko Menwa 820.',
      },
      {
        src: '/images/projects/project-grc-mlti.webp',
        alt: 'Diagram metodologi DSR artikel jurnal JTK3TI manajemen insiden TI',
        caption: 'Tahapan penelitian & perbandingan kerangka kerja ITIL 4, COBIT 2019, ISO/IEC 20000-1.',
      },
    ],
  },
  {
    id: 'smart-locker-iot',
    index: '05',
    title: 'Smart Charging Locker IoT (ESP32 & 3D Simulator)',
    role: 'IoT & Embedded Systems Developer',
    category: 'IoT & 3D',
    period: 'Agu – Nov 2026',
    summary:
      'Firmware loker pengisian daya anti-maling berbasis ESP32, PN532 NFC, dan solenoid relay, dilengkapi simulasi interaktif 3D serta monitoring DHT22.',
    context:
      'Menggabungkan kendali perangkat keras real-time yang tangguh terhadap gangguan EMI relay dengan antarmuka web lokal dan prototipe visualisasi 3D untuk validasi alur keamanan.',
    highlights: [
      'State machine loker non-blocking dengan PN532 NFC, filter debounce limit switch, dan watchdog timer ESP32.',
      'Proteksi otomatis durasi aktif solenoid, antrean pola buzzer non-blocking, serta WebServer hotspot lokal.',
      'Didukung prototipe monitoring suhu/kelembapan DHT22 ke dashboard ThingSpeak melalui HTTP/MQTT.',
    ],
    stack: ['ESP32', 'C++', 'PN532 NFC', 'DHT22', 'MQTT', 'Three.js'],
    image: '/images/projects/project-iot-locker.webp',
    imageAlt: 'Ilustrasi prototipe perangkat keras IoT ESP32 terhubung ke modul PN532 NFC, sensor DHT22, relay, buzzer, dan solenoid latch lock',
    imageFit: 'cover',
    watermarkLabel: '© Muhammad Ramadhan · Visualisasi Prototipe IoT',
    gallery: [
      {
        src: '/images/projects/project-iot-locker.webp',
        alt: 'Ilustrasi perangkat keras ESP32, PN532 NFC, DHT22, relay, dan solenoid lock',
        caption: 'Visualisasi skema rangkaian IoT sesuai firmware kode_iot.ino (ESP32, PN532 NFC, DHT22, relay, buzzer, solenoid lock).',
      },
    ],
  },
  {
    id: 'ramachat-realtime',
    index: '06',
    title: 'RamaChat: Real-Time Messaging Platform',
    role: 'Full-Stack Engineer',
    category: 'Web & Real-Time',
    period: 'Mei 2026',
    summary:
      'Aplikasi percakapan real-time menggunakan Express 5, Socket.IO terautentikasi JWT, Neon PostgreSQL, dan enkripsi sisi klien.',
    context:
      'Dirancang untuk komunikasi instan lintas klien dengan backend terkontainerisasi di Hugging Face dan frontend React modern di Vercel.',
    highlights: [
      'Autentikasi koneksi WebSocket Socket.IO berbasis JWT dengan pemetaan sesi pengguna di memori server.',
      'Integrasi Neon PostgreSQL, hashing bcrypt, konfigurasi trust proxy cloud, serta dukungan media Base64.',
      'Frontend React 19, Vite, Tailwind v4, React Router, dan Crypto-JS untuk perlindungan muatan pesan.',
    ],
    stack: ['Express 5', 'Socket.IO', 'Neon PostgreSQL', 'JWT', 'React 19', 'Docker'],
    image: '/images/projects/project-ramachat-ui.webp',
    imageAlt: 'Tangkapan layar asli halaman masuk aplikasi percakapan real-time RamaChat Web',
    imageFit: 'cover',
    watermarkLabel: '© Muhammad Ramadhan · RamaChat UI',
  },
  {
    id: 'distributed-db-sharding',
    index: '07',
    title: 'Distributed Database Sharding & Master-Slave Replication',
    role: 'System & DB Architect',
    category: 'Cloud & Sistem',
    period: 'Sep 2026',
    summary:
      'Implementasi basis data terdistribusi dengan partisi sharding, replikasi master-slave, serta distribusi beban trafik menggunakan Nginx.',
    context:
      'Meningkatkan skalabilitas baca/tulis dan ketahanan data transaksi melalui replikasi kontainer PostgreSQL dan MySQL.',
    highlights: [
      'Konfigurasi skema sharding dan replikasi master-slave di dalam lingkungan Docker terisolasi.',
      'Penyeimbangan beban request aplikasi ke banyak node dengan Nginx load balancer.',
      'Eksperimen pemulihan layanan (disaster recovery) web server dan basis data dalam kontainer.',
    ],
    stack: ['PostgreSQL', 'MySQL', 'Nginx', 'Docker', 'Linux CLI'],
    image: '/images/projects/project-db-lb.webp',
    imageAlt: 'Slide asli dokumentasi arsitektur Multi-Tier Load Balancing Layer 4 dan Layer 7',
    imageFit: 'contain',
    watermarkLabel: '© Muhammad Ramadhan · Arsitektur Cloud',
    gallery: [
      {
        src: '/images/projects/project-db-lb.webp',
        alt: 'Diagram arsitektur Multi-Tier Modern Load Balancing',
        caption: 'Materi & dokumentasi distribusi trafik Multi-Tier (DNS, L4, L7 Load Balancer).',
      },
      {
        src: '/images/projects/project-db-stages.webp',
        alt: 'Tahapan distribusi permintaan oleh Load Balancer',
        caption: 'Alur evaluasi kondisi dan pengalihan request ke node aplikasi.',
      },
      {
        src: '/images/projects/project-db-cache.webp',
        alt: 'Diagram pola Cache-Aside untuk optimasi baca basis data',
        caption: 'Dokumentasi pola Cache-Aside untuk menekan beban kueri basis data.',
      },
    ],
  },
  {
    id: 'kost-kosi',
    index: '08',
    title: 'Kost Kosi: Boarding House Management Web App',
    role: 'Full-Stack Developer',
    category: 'Web & Real-Time',
    period: 'Jun 2026',
    summary:
      'Sistem informasi manajemen hunian indekos untuk administrasi kamar, penghuni, dan pemantauan operasional harian.',
    context:
      'Menggabungkan fleksibilitas basis data hibrida agar data operasional cepat diakses dari perangkat pengelola maupun browser mobile.',
    highlights: [
      'Integrasi basis data hibrida Firebase Firestore dan Neon PostgreSQL.',
      'Antarmuka web responsif yang ringkas untuk pencatatan kamar dan data penghuni.',
      'Deployment produksi melalui platform Vercel.',
    ],
    stack: ['React.js', 'Tailwind CSS', 'Firebase Firestore', 'Neon PostgreSQL', 'Vercel'],
    image: '/images/projects/project-kost-kosi.webp',
    imageAlt: 'Foto asli bangunan hunian indekos untuk sistem manajemen Kost Kosi / Kost Rama',
    imageFit: 'cover',
    watermarkLabel: '© Muhammad Ramadhan · Dokumentasi Kost',
  },
  {
    id: 'bukber-qr-ticketing',
    index: '09',
    title: 'QR Check-In & Event Ticketing System',
    role: 'Full-Stack Developer',
    category: 'Web & Real-Time',
    period: 'Feb 2026',
    summary:
      'Aplikasi web registrasi peserta dan pemindaian QR code anti-duplikasi untuk efisiensi presensi kegiatan.',
    context:
      'Mempercepat validasi kehadiran peserta acara secara langsung dari database PostgreSQL dengan deteksi status hadir otomatis.',
    highlights: [
      'Pembangunan endpoint registrasi dan validasi scan menggunakan Express 5 dan PostgreSQL.',
      'Deteksi kehadiran ganda (already scanned) serta pencatatan timestamp waktu hadir real-time.',
      'Antarmuka React dengan pembuatan kode QR dinamis melalui qrcode.react.',
    ],
    stack: ['React 19', 'Express 5', 'PostgreSQL', 'QR Code', 'Tailwind CSS'],
    image: '/images/projects/project-bukber-qr.webp',
    imageAlt: 'Tangkapan layar asli antarmuka Sistem Kehadiran Bukber terintegrasi PostgreSQL dan QR Code',
    imageFit: 'cover',
    watermarkLabel: '© Muhammad Ramadhan · Bukber QR UI',
  },
  {
    id: 'ml-diabetes-ann',
    index: '10',
    title: 'Diabetes Predictor, K-Means Segmentation & ANN Modeling',
    role: 'Data Scientist',
    category: 'AI & Data',
    period: 'Apr – Mei 2026',
    summary:
      'Rangkaian proyek machine learning terapan: aplikasi prediksi risiko diabetes Streamlit, klasterisasi pelanggan K-Means, dan validasi matematis ANN.',
    context:
      'Memperkuat fondasi statistik dan machine learning klasik dari eksplorasi data, pelatihan model, validasi manual, hingga deployment web.',
    highlights: [
      'Aplikasi web prediksi risiko diabetes interaktif berbasis Streamlit dan model terlatih Scikit-learn.',
      'Segmentasi pelanggan dengan K-Means Clustering yang divisualisasikan pada Google Looker Studio.',
      'Implementasi Artificial Neural Network (ANN) dengan validasi propagasi maju/mundur pada spreadsheet.',
    ],
    stack: ['Python', 'Scikit-learn', 'Pandas', 'Streamlit', 'Looker Studio', 'ANN'],
    image: '/images/projects/project-ml-eval.webp',
    imageAlt: 'Grafik evaluasi asli metrik Silhouette, Elbow WCSS, dan perbandingan model klasterisasi',
    imageFit: 'contain',
    watermarkLabel: '© Muhammad Ramadhan · Evaluasi Model ML',
    gallery: [
      {
        src: '/images/projects/project-ml-eval.webp',
        alt: 'Grafik Silhouette, Elbow WCSS, dan evaluasi ARI/NMI/ACC',
        caption: 'Evaluasi kuantitatif klasterisasi: perbandingan Base AE+KM vs Spherical AE-CM dan Elbow WCSS.',
      },
      {
        src: '/images/projects/project-ml-cnn.webp',
        alt: 'Kurva loss dan akurasi 3-level Modified Condition-CNN',
        caption: 'Kurva Train/Val Loss serta akurasi klasifikasi 3 level (L1 99,82%, L2 98,08%, L3 90,10%).',
      },
      {
        src: '/images/projects/project-ml-eda.webp',
        alt: 'Visualisasi Exploratory Data Analysis distribusi kategori dan kanal RGB',
        caption: 'EDA distribusi kategori produk (n=41.006) dan profil intensitas kanal RGB asli.',
      },
    ],
  },
];

export const EDUCATION = {
  university: 'Universitas Islam Negeri Sunan Ampel (UINSA)',
  city: 'Surabaya, Indonesia',
  degree: 'S1 Sistem Informasi, Fakultas Sains dan Teknologi',
  period: 'Agu 2024 – Sekarang',
  gpa: '3.67 / 4.00',
  credits: '108 SKS Lulus',
  transcriptDate: 'Transkrip Sementara, 29 Desember 2026',
  courses: [
    'Big Data Analytics (A)',
    'Internet of Things (A)',
    'Manajemen Resiko (A)',
    'Metodologi Penelitian (A)',
    'Rekayasa Perangkat Lunak (A)',
    'Mobile & Web Programming (A)',
    'Pemrograman Berorientasi Obyek (A)',
    'Software Quality Assurance (A)',
    'Statistika (A)',
    'e-Business (A)',
    'Konsep Sistem Informasi (A)',
    'Cloud Computing (A-)',
    'Enterprise Architect (A-)',
    'Manajemen Layanan TI (A-)',
    'Basis Data & Basis Data Lanjut (A-)',
    'Tata Kelola & Audit TI (A-)',
    'Artificial Intelligence (A-)',
    'Visualisasi Data (A-)',
    'Manajemen Proses Bisnis (A-)',
  ],
};

export const CAPABILITIES: CapabilityDomain[] = [
  {
    id: 'cloud',
    index: '01',
    title: 'Cloud, DevOps & Distributed Systems',
    description:
      'Perancangan layanan asinkron, orkestrasi kontainer dengan isolasi jaringan, load balancing, dan manajemen server Linux.',
    items: [
      'Docker & Compose',
      'Kubernetes (Minikube)',
      'RabbitMQ',
      'Nginx Load Balancer',
      'Reverse Proxy',
      'Cloudflare Pages',
      'Vercel',
      'Linux CLI',
    ],
  },
  {
    id: 'engineering',
    index: '02',
    title: 'Full-Stack & Backend Engineering',
    description:
      'Pengembangan REST API asinkron, aplikasi real-time berbasis WebSocket, antarmuka web modern, serta aplikasi lintas platform.',
    items: [
      'Python (FastAPI, Celery)',
      'React 19 & Vite',
      'TypeScript & JS',
      'Node.js & Express 5',
      'Socket.IO',
      'Tailwind CSS v4',
      'React Native & Flutter',
      'PHP & Java',
    ],
  },
  {
    id: 'database',
    index: '03',
    title: 'Database Architecture & Storage',
    description:
      'Skema relasional maupun hibrida untuk kebutuhan ketersediaan tinggi, replikasi master-slave, sharding, dan pipeline analitik.',
    items: [
      'PostgreSQL',
      'Neon PostgreSQL',
      'MySQL',
      'Firebase Firestore',
      'Database Sharding',
      'Master-Slave Replication',
      'Parquet & ETL',
    ],
  },
  {
    id: 'ai-iot',
    index: '04',
    title: 'Data Science, AI & IoT Systems',
    description:
      'Ekstraksi fitur multimodal, machine learning klasik, visualisasi interaktif, hingga pemrograman mikrokontroler ESP32.',
    items: [
      'PySpark & Pandas',
      'Scikit-learn',
      'VGG-19 & SVM-RBF',
      'K-Means & ANN',
      'Streamlit',
      'OpenCV & MediaPipe',
      'ESP32 & PN532 NFC',
      'Looker Studio',
    ],
  },
  {
    id: 'grc',
    index: '05',
    title: 'IT Governance, Risk & Enterprise Architecture',
    description:
      'Audit Sistem Manajemen Keamanan Informasi, asesmen risiko TI, desain proses layanan, dan arsitektur enterprise.',
    items: [
      'ISO/IEC 27001:2022',
      'ISO 31000',
      'ISO/IEC 27005',
      'ITIL v4',
      'TOGAF ADM',
      'Sparx EA v15',
      'BPMN & UML',
      'Figma',
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'himaprosif-ketua',
    role: 'Ketua Departemen Keagamaan dan Kerohanian Islam (KKI)',
    organization: 'HIMAPROSIF UINSA · Kabinet Raksabhinaya',
    location: 'Surabaya',
    period: '2026 – Sekarang',
    description:
      'Memimpin perencanaan program kerja departemen, koordinasi lintas anggota, arahan visual publikasi, serta evaluasi pelaporan kegiatan mahasiswa Sistem Informasi.',
  },
  {
    id: 'himaprosif-staff',
    role: 'Staff Departemen KKI',
    organization: 'HIMAPROSIF UINSA · Kabinet Kallisti',
    location: 'Surabaya',
    period: '2025 – Jan 2026',
    description:
      'Berperan aktif dalam pelaksanaan program kerja himpunan dan kegiatan pembinaan karakter mahasiswa tingkat program studi.',
    credential: 'Sertifikat No. 309/2015-1C/HMPSIF/H6/I/2026',
    certId: 'himaprosif-staff-cert',
  },
  {
    id: 'spark-software',
    role: 'Anggota Divisi Software',
    organization: 'SPARK (Komunitas Pengembangan Teknologi SI UINSA)',
    location: 'Surabaya',
    period: '2025 – Des 2025',
    description:
      'Berkolaborasi dalam pengembangan perangkat lunak, diskusi arsitektur kode, serta eksplorasi teknologi bersama tim pengembang mahasiswa.',
    credential: 'Sertifikat No. 308/2015-1C/HMPSIF/H6/XII/2025',
    certId: 'spark-cert',
  },
  {
    id: 'ukm-saga',
    role: 'Kepala Divisi Perlengkapan (Perkap)',
    organization: 'UKM Banjari SAGA FST UINSA',
    location: 'Surabaya',
    period: '2024 – Agu 2025',
    description:
      'Mengelola inventarisasi aset, kesiapan sarana-prasarana, dan logistik operasional untuk kegiatan unit kegiatan mahasiswa tingkat fakultas.',
    credential: 'Sertifikat No. B-3918/UN.07/07/D/PP.00.9/SRF/08/2025',
    certId: 'ukm-saga-cert',
  },
];

export const COMMITTEES: CommitteeItem[] = [
  {
    title: 'Panitia',
    event: 'Kunjungan Instansi di Diskominfo Kota Surabaya',
    period: 'Nov 2026',
    certId: 'panitia-kunjungan-instansi-cert',
  },
  {
    title: 'Divisi Perlengkapan',
    event: 'Program Revolusi Karakter Sistem Informasi (PROKSI) 2026',
    period: 'Okt 2026',
    certId: 'panitia-proksi-2026-cert',
  },
  {
    title: 'Anggota Panitia',
    event: 'Seminar "Software Engineering in the Era of AI and Big Data"',
    period: 'Jun 2026',
    certId: 'panitia-seminar-se-ai-cert',
  },
  {
    title: 'Divisi Perlengkapan',
    event: 'Studi Banding 2026 HIMAPROSIF UINSA × HMSI Telkom University',
    period: 'Mei 2026',
    certId: 'panitia-stubad-cert',
  },
  {
    title: 'Staff Ahli Kamzin',
    event: 'Campus Expo MANESA 2026, MAN Kota Surabaya',
    period: 'Jan 2026',
    certId: 'panitia-manesa-cert',
  },
  {
    title: 'Panitia Nasional',
    event: 'Pekan Raya Mahasiswa Sistem Informasi UINSA',
    period: 'Des 2025',
    certId: 'panitia-prisma-cert',
  },
  {
    title: 'Divisi Konsumsi',
    event: 'Program Revolusi Karakter Sistem Informasi (PROKSI) 2025',
    period: 'Sep 2025',
    certId: 'panitia-proksi-cert',
  },
  {
    title: 'Anggota Divisi Konkes',
    event: 'CAMPEX MANESA 2025, MAN Kota Surabaya',
    period: 'Feb 2025',
    certId: 'panitia-campex-cert',
  },
];

export const EXPERIENCE_GALLERY: ExperiencePhoto[] = [
  {
    id: 'operator-laptop',
    src: '/images/experience/exp-operator-laptop.webp',
    alt: 'Muhammad Ramadhan menggunakan laptop dan seragam PDH HIMAPROSIF saat koordinasi teknis kegiatan',
    title: 'Koordinasi Teknis & Operasional',
    event: 'Tim Operasional & Perangkat · HIMAPROSIF UINSA',
    period: '2026',
    orientation: 'landscape',
  },
  {
    id: 'speaker-stubad',
    src: '/images/experience/exp-speaker-stubad.webp',
    alt: 'Muhammad Ramadhan berbicara memegang mikrofon di depan layar presentasi pada Study Banding HIMAPROSIF dan HMSI Telkom University',
    title: 'Sesi Pemaparan & Moderasi',
    event: 'Study Banding HIMAPROSIF × HMSI Telkom University',
    period: 'Mei 2026',
    orientation: 'portrait',
  },
  {
    id: 'control-room',
    src: '/images/experience/exp-control-room.webp',
    alt: 'Muhammad Ramadhan berada di ruang kontrol audio dan siaran menghadap auditorium seminar Software Engineering in the Era of AI and Big Data',
    title: 'Operator Ruang Kontrol Auditorium',
    event: 'Seminar Software Engineering in the Era of AI & Big Data',
    period: 'Jun 2026',
    orientation: 'portrait',
  },
  {
    id: 'forum-discussion',
    src: '/images/experience/exp-forum-discussion.webp',
    alt: 'Muhammad Ramadhan mengenakan PDH biru navy menyimak sesi musyawarah pengurus HIMAPROSIF UINSA',
    title: 'Forum Diskusi Pengurus',
    event: 'Musyawarah & Koordinasi HIMAPROSIF UINSA',
    period: 'Des 2026',
    orientation: 'portrait',
  },
  {
    id: 'personal-pdh',
    src: '/images/experience/exp-personal-pdh.webp',
    alt: 'Potret personal Muhammad Ramadhan mengenakan PDH biru navy dan lanyard saat kunjungan instansi di Surabaya',
    title: 'Potret Personal · PDH Himpunan',
    event: 'Delegasi Mahasiswa Sistem Informasi UINSA',
    period: 'Nov 2026',
    orientation: 'portrait',
  },
  {
    id: 'collab-telkom',
    src: '/images/experience/exp-collab-telkom.webp',
    alt: 'Muhammad Ramadhan berfoto bersama perwakilan HMSI Telkom University pada kegiatan Study Banding',
    title: 'Kolaborasi Lintas Kampus',
    event: 'Study Banding HIMAPROSIF × HMSI Telkom University',
    period: 'Mei 2026',
    orientation: 'portrait',
  },
  {
    id: 'nibras-field',
    src: '/images/experience/exp-nibras-field.webp',
    alt: 'Dokumentasi observasi lapangan tim proyek Big Data Analytics di gerai Nibras House Gunung Anyar Surabaya',
    title: 'Observasi Lapangan BDA',
    event: 'Nibras House Gunung Anyar, Surabaya',
    period: '2026',
    orientation: 'landscape',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'dealls-mentoring',
    title: '1-on-1 Career & Technical Mentoring (Solutions Architect, Finnet Indonesia)',
    issuer: 'Dealls: Jobs & Mentoring',
    period: 'Jun 2025',
    category: 'Teknis & Mentoring',
    detail: 'Verified ID: 57302097',
    image: '/images/certs/dealls-mentoring.webp',
    imageAlt: 'Sertifikat Dealls 1-on-1 Mentoring Muhammad Ramadhan bersama Novin A., Solutions Architect Finnet Indonesia',
  },
  {
    id: 'spark-cert',
    title: 'Anggota Divisi Software SPARK 2025',
    issuer: 'HIMAPROSIF & Prodi SI UINSA',
    period: 'Des 2025',
    category: 'Teknis & Mentoring',
    detail: 'No. 308/2015-1C/HMPSIF/H6/XII/2025',
    image: '/images/certs/spark-software-2025.webp',
    imageAlt: 'Sertifikat Penghargaan Muhammad Ramadhan sebagai Anggota Divisi Software SPARK 2025',
  },
  {
    id: 'pustipd-operator',
    title: 'Junior Computer Operator & Scientific Writing Competency',
    issuer: 'PUSTIPD UIN Sunan Ampel Surabaya',
    period: 'Okt 2025',
    category: 'Teknis & Mentoring',
    detail: 'No. 1025-P04359',
    image: '/images/certs/pustipd-operator-2025.webp',
    imageAlt: 'Sertifikat Kompetensi Aplikasi Perkantoran PUSTIPD UINSA Muhammad Ramadhan',
  },
  {
    id: 'bootcamp-db',
    title: 'Mini Bootcamp Database (PROKSI)',
    issuer: 'Prodi Sistem Informasi FST UINSA',
    period: 'Sep 2024',
    category: 'Teknis & Mentoring',
    detail: 'No. 115/2015-2C/HMPSIF/H6/IX/2024',
    image: '/images/certs/bootcamp-database-2024.webp',
    imageAlt: 'Sertifikat Mini Bootcamp Database PROKSI Muhammad Ramadhan',
  },
  {
    id: 'ibm-git-github',
    title: 'Git and GitHub | IBM Developer',
    issuer: 'IBM SkillsBuild',
    period: 'Des 2025',
    category: 'Teknis & Mentoring',
    detail: 'URL-21ABB5C0AD72',
    image: '/images/certs/ibm-git-github-2025.webp',
    imageAlt: 'Sertifikat IBM SkillsBuild Git and GitHub Muhammad Ramadhan',
  },
  {
    id: 'ibm-javascript',
    title: 'Learn JavaScript: Full Course for Beginners | freeCodeCamp.org',
    issuer: 'IBM SkillsBuild',
    period: 'Des 2025',
    category: 'Teknis & Mentoring',
    detail: 'URL-PKZN07MFNFG',
    image: '/images/certs/ibm-javascript-2025.webp',
    imageAlt: 'Sertifikat IBM SkillsBuild Learn JavaScript Muhammad Ramadhan',
  },
  {
    id: 'ibm-git-tutorial',
    title: 'Git Tutorial For Beginners | Learn Git in 2 hrs',
    issuer: 'IBM SkillsBuild & Simplilearn',
    period: 'Des 2025',
    category: 'Teknis & Mentoring',
    detail: 'URL-EEUNAIZOWRU',
    image: '/images/certs/ibm-git-tutorial-2025.webp',
    imageAlt: 'Sertifikat IBM SkillsBuild Git Tutorial Muhammad Ramadhan',
  },
  {
    id: 'ibm-earn-share',
    title: 'Earn it! Accept it! Share it!',
    issuer: 'IBM SkillsBuild',
    period: 'Des 2025',
    category: 'Teknis & Mentoring',
    detail: 'URL-CC7432B87ABA',
    image: '/images/certs/ibm-earn-share-2025.webp',
    imageAlt: 'Sertifikat IBM SkillsBuild Digital Credentials Muhammad Ramadhan',
  },
  {
    id: 'seminar-se-ai',
    title: 'Seminar: "Software Engineering in the Era of AI and Big Data"',
    issuer: 'Prodi Sistem Informasi UINSA',
    period: 'Jun 2026',
    category: 'Seminar & AI',
    detail: 'No. B-2520/UN.07/07/D/PP.00.9/SRF/05/2026',
    image: '/images/certs/seminar-se-ai-2026.webp',
    imageAlt: 'Sertifikat Seminar Software Engineering in the Era of AI and Big Data',
  },
  {
    id: 'sharing-ai-native',
    title: 'Sharing Session: "AI-Native System"',
    issuer: 'HIMAPROSIF UINSA',
    period: 'Apr 2026',
    category: 'Seminar & AI',
    detail: 'No. 038/2015-1C/HMPSIF/H6/IV/2026',
    image: '/images/certs/sharing-ai-native-2026.webp',
    imageAlt: 'Sertifikat Sharing Session AI-Native System Muhammad Ramadhan',
  },
  {
    id: 'seminar-fintech',
    title: 'Seminar Nasional: "From Campus to Fintech Startup"',
    issuer: 'Pekan Raya Mahasiswa SI UINSA',
    period: 'Des 2025',
    category: 'Seminar & AI',
    detail: 'No. 300/2015-1C/HMPSIF/H6/XII/2025',
    image: '/images/certs/seminar-fintech-2025.webp',
    imageAlt: 'Sertifikat Seminar Nasional From Campus to Fintech Startup',
  },
  {
    id: 'unusa-kuliah-pakar',
    title: 'Kuliah Pakar: "Jangan Sampai Kena Pasal Karena \'Typo\' dari AI"',
    issuer: 'FEBTD Universitas Nahdlatul Ulama Surabaya',
    period: 'Sep 2025',
    category: 'Seminar & AI',
    detail: 'No. 02/FEBTD.HIMASI/V/ADM.E/IX/2025',
    image: '/images/certs/kuliah-pakar-unusa-2025.webp',
    imageAlt: 'Sertifikat Kuliah Pakar UNUSA Muhammad Ramadhan 22 September 2025',
  },
  {
    id: 'webinar-ncd',
    title: 'International Webinar: "AI-Powered Behavioural Modelling for NCD"',
    issuer: 'MTI UIN Syarif Hidayatullah Jakarta',
    period: 'Jun 2025',
    category: 'Seminar & AI',
    detail: 'No. B-675/F.9/KM.03.2/06/2025',
    image: '/images/certs/webinar-ncd-2025.webp',
    imageAlt: 'Sertifikat International Webinar MTI UIN Jakarta Muhammad Ramadhan',
  },
  {
    id: 'workshop-ai-ml',
    title: 'Workshop "Dive Deep Into The Future of Tech: AI and Machine Learning"',
    issuer: 'PT Hidata Teknologi Digital',
    period: 'Nov 2024',
    category: 'Seminar & AI',
    image: '/images/certs/workshop-ai-ml-2024.webp',
    imageAlt: 'Sertifikat Workshop AI and Machine Learning PT Hidata Teknologi Digital',
  },
  {
    id: 'p2b-ibi-english',
    title: 'English Language Proficiency (IBI: Score 503)',
    issuer: 'Pusat Pengembangan Bahasa (P2B) UINSA',
    period: 'Jul 2025',
    category: 'Bahasa & Manajemen',
    detail: 'No. Pt-312/Un.07/01/P2B/PP.00.9/07/2025',
    image: '/images/certs/p2b-ibi-english-2025.webp',
    imageAlt: 'Sertifikat IBI English Language Proficiency Skor 503 Muhammad Ramadhan',
  },
  {
    id: 'p2b-iba-arabic',
    title: 'Arabic Language Intensive (IBA)',
    issuer: 'Pusat Pengembangan Bahasa (P2B) UINSA',
    period: 'Sep 2025',
    category: 'Bahasa & Manajemen',
    detail: 'No. Pt-263/Un.07/01/P2B/PP.00.9/06/2025',
    image: '/images/certs/p2b-iba-arabic-2025.webp',
    imageAlt: 'Sertifikat Intensif Bahasa Arab P2B UINSA Muhammad Ramadhan',
  },
  {
    id: 'lkmm-pra-td',
    title: 'Latihan Keterampilan Manajemen Mahasiswa Pra-TD (HOURGLASS)',
    issuer: 'FST UINSA',
    period: 'Nov 2024',
    category: 'Bahasa & Manajemen',
    detail: 'No. B-5856/Un.07/07/D/PP.00.9/SRF/11/2024',
    image: '/images/certs/lkmm-pra-td-2024.webp',
    imageAlt: 'Sertifikat LKMM Pra-TD HOURGLASS FST UINSA',
  },
  {
    id: 'proksi-peserta',
    title: 'Peserta Program Revolusi Karakter Sistem Informasi (PROKSI)',
    issuer: 'Prodi Sistem Informasi FST UINSA',
    period: 'Sep 2024',
    category: 'Bahasa & Manajemen',
    detail: 'No. 114/2015-2C/HMPSIF/H6/IX/2024',
    image: '/images/certs/proksi-peserta-2024.webp',
    imageAlt: 'Sertifikat Peserta PROKSI 2024 Muhammad Ramadhan',
  },
  {
    id: 'talkshow-mental-health',
    title: 'Talkshow "Managing Mental Health"',
    issuer: 'FST UIN Sunan Ampel Surabaya',
    period: 'Sep 2024',
    category: 'Bahasa & Manajemen',
    detail: 'No. 004/FST.UINSA/SERTIF.PAN.IX/2024',
    image: '/images/certs/talkshow-mental-health-2024.webp',
    imageAlt: 'Sertifikat Talkshow Managing Mental Health FST UINSA',
  },
  {
    id: 'himaprosif-staff-cert',
    title: 'Staff Departemen KKI Kabinet Kallisti 2025',
    issuer: 'HIMAPROSIF FST UINSA',
    period: 'Jan 2026',
    category: 'Organisasi & Panitia',
    detail: 'No. 309/2015-1C/HMPSIF/H6/I/2026',
    image: '/images/certs/himaprosif-staff-kki-2025.webp',
    imageAlt: 'Sertifikat Staff Departemen KKI Kabinet Kallisti 2025',
  },
  {
    id: 'ukm-saga-cert',
    title: 'Kepala Divisi Perlengkapan UKM Banjari SAGA 2024/2025',
    issuer: 'FST UIN Sunan Ampel Surabaya',
    period: 'Agu 2025',
    category: 'Organisasi & Panitia',
    detail: 'No. B-3918/UN.07/07/D/PP.00.9/SRF/08/2025',
    image: '/images/certs/ukm-saga-perkap-2025.webp',
    imageAlt: 'Sertifikat Kepala Divisi Perlengkapan UKM Banjari SAGA',
  },
  {
    id: 'panitia-stubad-cert',
    title: 'Panitia Divisi Perkap: Studi Banding HIMAPROSIF × HMSI Telkom Univ',
    issuer: 'HIMAPROSIF UINSA',
    period: 'Mei 2026',
    category: 'Organisasi & Panitia',
    detail: 'No. 142/2015-1C/HMPSIF/H6/VIII/2026',
    image: '/images/certs/panitia-stubad-2026.webp',
    imageAlt: 'Sertifikat Panitia Studi Banding 2026',
  },
  {
    id: 'panitia-manesa-cert',
    title: 'Panitia Staff Ahli Kamzin: Campus Expo MANESA 2026',
    issuer: 'MAN Kota Surabaya',
    period: 'Jan 2026',
    category: 'Organisasi & Panitia',
    image: '/images/certs/panitia-manesa-2026.webp',
    imageAlt: 'Sertifikat Panitia Campus Expo MANESA 2026',
  },
  {
    id: 'panitia-prisma-cert',
    title: 'Panitia Nasional: Pekan Raya Mahasiswa SI UINSA 2025',
    issuer: 'HIMAPROSIF UINSA',
    period: 'Des 2025',
    category: 'Organisasi & Panitia',
    detail: 'No. 161/2015-1C/HMPSIF/H6/XII/2025',
    image: '/images/certs/panitia-prisma-2025.webp',
    imageAlt: 'Sertifikat Panitia Pekan Raya Mahasiswa SI 2025',
  },
  {
    id: 'panitia-proksi-cert',
    title: 'Panitia Divisi Konsumsi: PROKSI 2025',
    issuer: 'Prodi Sistem Informasi FST UINSA',
    period: 'Sep 2025',
    category: 'Organisasi & Panitia',
    detail: 'No. 205/2015-2C/HMPSIF/H6/XI/2025',
    image: '/images/certs/panitia-proksi-2025.webp',
    imageAlt: 'Sertifikat Panitia PROKSI 2025',
  },
  {
    id: 'panitia-campex-cert',
    title: 'Panitia Divisi Konkes: CAMPEX MANESA 2025',
    issuer: 'MAN Kota Surabaya',
    period: 'Feb 2025',
    category: 'Organisasi & Panitia',
    image: '/images/certs/panitia-campex-2025.webp',
    imageAlt: 'Sertifikat Panitia CAMPEX MANESA 2025',
  },
  {
    id: 'panitia-kunjungan-instansi-cert',
    title: 'Panitia Kunjungan Instansi: Diskominfo Kota Surabaya',
    issuer: 'HIMAPROSIF & Prodi Sistem Informasi UINSA',
    period: 'Nov 2026',
    category: 'Organisasi & Panitia',
    detail: 'No. 349/2015-1C/HMPSIF/H6/XI/2026',
    image: '/images/certs/panitia-kunjungan-instansi-2026.webp',
    imageAlt: 'Sertifikat Panitia Kunjungan Instansi Diskominfo Kota Surabaya 13 November 2026',
  },
  {
    id: 'peserta-kunjungan-instansi-cert',
    title: 'Peserta Kunjungan Instansi: Diskominfo Kota Surabaya',
    issuer: 'HIMAPROSIF & Prodi Sistem Informasi UINSA',
    period: 'Nov 2026',
    category: 'Organisasi & Panitia',
    detail: 'No. 350/2015-1C/HMPSIF/H6/XI/2026',
    image: '/images/certs/peserta-kunjungan-instansi-2026.webp',
    imageAlt: 'Sertifikat Peserta Kunjungan Instansi Diskominfo Kota Surabaya 13 November 2026',
  },
  {
    id: 'panitia-proksi-2026-cert',
    title: 'Panitia Divisi Perlengkapan: PROKSI 2026',
    issuer: 'HIMAPROSIF & Prodi Sistem Informasi UINSA',
    period: 'Okt 2026',
    category: 'Organisasi & Panitia',
    detail: 'No. 170/2015-1C/HMPSIF/H6/IX/2026',
    image: '/images/certs/panitia-proksi-2026.webp',
    imageAlt: 'Sertifikat Panitia Divisi Perlengkapan PROKSI 2026 Muhammad Ramadhan 4 Oktober 2026',
  },
  {
    id: 'panitia-seminar-se-ai-cert',
    title: 'Panitia Seminar: "Software Engineering in the Era of AI and Big Data"',
    issuer: 'Prodi Sistem Informasi FST UINSA',
    period: 'Jun 2026',
    category: 'Organisasi & Panitia',
    detail: 'No. B-2522/UN.07/07/D/PP.00.9/SRF/05/2026',
    image: '/images/certs/panitia-seminar-se-ai-2026.webp',
    imageAlt: 'Sertifikat Panitia Seminar Software Engineering in the Era of AI and Big Data 2 Juni 2026',
  },
];
