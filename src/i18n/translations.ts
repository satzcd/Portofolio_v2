export type Language = 'en' | 'id';

export interface TranslationContent {
  nav: {
    work: string;
    about: string;
    skills: string;
    contact: string;
    availableForRoles: string;
    toggleMenu: string;
  };
  intro: {
    skip: string;
    subtitle: string;
  };
  hero: {
    roleBadge: string;
    morphingRoles: string[];
    headline: string;
    bio: string;
    viewProjects: string;
    downloadCv: string;
    languageLabel: string;
  };
  highlights: {
    title: string;
    description: string;
    icon: 'api' | 'storage' | 'deployed_code';
  }[];
  story: {
    kicker: string;
    title: string;
    subtitle: string;
    chapters: {
      number: string;
      label: string;
      title: string;
      description: string;
      detail: string;
      codeLine: string;
    }[];
  };
  caseStudies: {
    kicker: string;
    title: string;
    subtitle: string;
    study1: {
      kicker: string;
      title: string;
      description: string;
      bullets: string[];
      inspectLabel: string;
      hideLabel: string;
      topology: string;
      queueActive: string;
      tableHeaders: {
        orderId: string;
        channel: string;
        state: string;
        total: string;
      };
      states: {
        settled: string;
        fulfilled: string;
        awaitingSync: string;
      };
    };
    study2: {
      kicker: string;
      title: string;
      description: string;
      bullets: string[];
      inspectLabel: string;
      hideLabel: string;
      apiFlow: string;
      searchPlaceholder: string;
      searchAriaLabel: string;
      savedLabel: string;
      saveLabel: string;
      emptyPrefix: string;
      resetQuery: string;
    };
  };
  skills: {
    inventoryKicker: string;
    inventoryTitle: string;
    categories: {
      backend: string;
      frontend: string;
      databases: string;
      devops: string;
    };
    focusKicker: string;
    focusTitle: string;
    capabilities: {
      title: string;
      description: string;
      icon: 'dns' | 'sync_alt' | 'hub' | 'database' | 'layers' | 'terminal';
    }[];
  };
  credentials: {
    kicker: string;
    title: string;
    educationLabel: string;
    educationTitle: string;
    educationInstitution: string;
    educationDesc: string;
    orgLabel: string;
    orgTitle: string;
    orgDesc: string;
    certLabel: string;
    certifications: {
      title: string;
      stack: string;
    }[];
  };
  contact: {
    kicker: string;
    headline: string;
    subtitle: string;
    cta: string;
    channels: {
      id: 'email' | 'github' | 'whatsapp' | 'instagram';
      label: string;
      value: string;
      href: string;
      external: boolean;
    }[];
  };
  rating: {
    kicker: string;
    headline: string;
    subtitle: string;
    averageLabel: string;
    totalStarsEarnedLabel: string;
    totalStarsSingular: string;
    totalStarsPlural: string;
    totalVotersLabel: string;
    heroStarsPrefix: string;
    heroRateAction: string;
    outOf: string;
    noRatingsYet: string;
    totalVotesSingular: string;
    totalVotesPlural: string;
    yourRatingTitle: string;
    yourRatingSubtitle: string;
    starDescriptions: [string, string, string, string, string];
    selectPrompt: string;
    noteLabel: string;
    notePlaceholder: string;
    signInAndSubmit: string;
    submitButton: string;
    updateButton: string;
    submitting: string;
    signedInAs: string;
    signOut: string;
    savedSuccess: string;
    updatedSuccess: string;
    existingNotePrefix: string;
    popupCancelled: string;
    quotaErrorPrefix: string;
    quotaUpgradeLabel: string;
    genericError: string;
    loadingStats: string;
  };
  footer: {
    copyright: string;
    email: string;
    github: string;
    whatsapp: string;
    instagram: string;
  };
  cvModal: {
    kicker: string;
    subtitle: string;
    educationHeading: string;
    educationValue: string;
    stackHeading: string;
    contactHeading: string;
    saveSummary: string;
    closeDossier: string;
    closeAria: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationContent> = {
  en: {
    nav: {
      work: 'Work',
      about: 'About',
      skills: 'Skills',
      contact: 'Contact',
      availableForRoles: 'Available for roles',
      toggleMenu: 'Toggle navigation menu',
    },
    intro: {
      skip: 'Skip',
      subtitle: 'Satria Armanda Lubis',
    },
    hero: {
      roleBadge: 'Backend Developer · Web Developer · API Integration',
      morphingRoles: [
        'Contract-First REST APIs',
        'Scalable Laravel Systems',
        'PostgreSQL & MongoDB',
        'Dockerized Microservices',
      ],
      headline: 'Building Scalable Applications and Meaningful Digital Experiences.',
      bio: 'I am Satria Armanda Lubis, a software engineer focused on Laravel backends, contract-driven REST APIs, relational database architecture, and containerized microservices. I design systems that stay predictable under load and clear for the teams who maintain them.',
      viewProjects: 'View Projects',
      downloadCv: 'Download CV',
      languageLabel: 'Language',
    },
    highlights: [
      {
        title: 'Contract-First REST APIs',
        description:
          'Versioned endpoints with strict request validation, consistent JSON error envelopes, and token-based authentication.',
        icon: 'api',
      },
      {
        title: 'Relational & Document Data',
        description:
          'Normalized schemas in PostgreSQL and MySQL alongside flexible document models in MongoDB for fast read paths.',
        icon: 'storage',
      },
      {
        title: 'Containerized Delivery',
        description:
          'Isolated multi-service stacks orchestrated with Docker Compose and clean Git branching workflows.',
        icon: 'deployed_code',
      },
    ],
    story: {
      kicker: 'ENGINEERING NARRATIVE',
      title: 'How Every System Comes Together',
      subtitle: 'Scroll through the three architectural layers behind every production build.',
      chapters: [
        {
          number: '01',
          label: 'LAYER 01 · BOUNDARIES',
          title: 'Predictable API Contracts',
          description:
            'Every feature starts at the boundary: strict schema validation, idempotency keys, and predictable JSON responses before a single UI card renders.',
          detail: 'Laravel FormRequest · OpenAPI · JWT Guards',
          codeLine: 'POST /api/v1/orders -> 201 Created (Idempotent)',
        },
        {
          number: '02',
          label: 'LAYER 02 · PERSISTENCE',
          title: 'Transactional Integrity',
          description:
            'Normalized PostgreSQL and MySQL tables handle financial and inventory locks safely while MongoDB powers fast document retrieval.',
          detail: 'Row-Level Locks · Indexed Queries · Migrations',
          codeLine: 'BEGIN ISOLATION LEVEL SERIALIZABLE; -- lock stock',
        },
        {
          number: '03',
          label: 'LAYER 03 · DELIVERY',
          title: 'Containerized Resilience',
          description:
            'Services, queues, and proxies run inside reproducible Docker Compose topologies so staging behaves identically to production.',
          detail: 'Docker Compose · Redis Workers · Nginx Gateway',
          codeLine: 'docker compose up -d --scale worker=3',
        },
      ],
    },
    caseStudies: {
      kicker: 'SELECTED CASE STUDIES',
      title: 'Production Systems & Applications',
      subtitle: 'Each project pairs backend service design with a clear operational interface.',
      study1: {
        kicker: 'CASE STUDY 01 · FULL-STACK & MICROSERVICES',
        title: 'Enterprise E-Commerce Platform',
        description:
          'A modular commerce backend and operations console engineered for transactional integrity. Separates catalog management, order orchestration, and payment webhook reconciliation into decoupled services backed by PostgreSQL.',
        bullets: [
          'Pessimistic inventory locking during concurrent checkout requests',
          'Idempotent REST API endpoints with role-based admin access',
          'Multi-container local & staging parity via Docker Compose',
        ],
        inspectLabel: 'Inspect Service Topology',
        hideLabel: 'Hide Service Topology',
        topology:
          'Gateway (Nginx) -> Auth Service (JWT) -> Order Service (Laravel) -> PostgreSQL Primary + Redis Queue',
        queueActive: 'Queue Active',
        tableHeaders: {
          orderId: 'Order ID',
          channel: 'Channel',
          state: 'State',
          total: 'Total',
        },
        states: {
          settled: 'Settled',
          fulfilled: 'Fulfilled',
          awaitingSync: 'Awaiting Sync',
        },
      },
      study2: {
        kicker: 'CASE STUDY 02 · MULTI-SERVICE BACKEND',
        title: 'Kedai Ummi — Retail & Ordering Backend',
        description:
          'A multi-service backend powering a Flutter-based store application. Three independent Node.js/Express services separate identity, product catalog, and order-delivery workflows, each with its own PostgreSQL database behind an Nginx API Gateway.',
        bullets: [
          'JWT authentication with profile and delivery-address management',
          'Catalog management for categories, products, variants, and store settings',
          'Checkout, order lifecycle, delivery operations, payment-proof uploads, and sales reports',
        ],
        inspectLabel: 'Inspect Service Architecture',
        hideLabel: 'Hide Service Architecture',
        apiFlow:
          'Flutter Client -> Nginx API Gateway (:8080) -> Auth Service / Catalog Service / Order & Delivery Service -> Isolated PostgreSQL Databases',
        searchPlaceholder: 'Service status',
        searchAriaLabel: 'Service overview',
        savedLabel: 'Active',
        saveLabel: 'Service',
        emptyPrefix: 'Independent services',
        resetQuery: 'Three service boundaries',
      },
    },
    skills: {
      inventoryKicker: 'TECHNICAL INVENTORY',
      inventoryTitle: 'Technology Stack',
      categories: {
        backend: 'BACKEND & FRAMEWORKS',
        frontend: 'FRONTEND',
        databases: 'DATABASES',
        devops: 'DEVOPS & TOOLING',
      },
      focusKicker: 'ENGINEERING FOCUS',
      focusTitle: 'Core Capabilities',
      capabilities: [
        {
          title: 'Backend Development',
          description:
            'Maintainable server-side business logic, authentication guards, and background job queues built with Laravel, Express.js, and Flask.',
          icon: 'dns',
        },
        {
          title: 'REST API Integration',
          description:
            'Designing and consuming third-party payment, media, and identity APIs with idempotent retries and clear payload contracts.',
          icon: 'sync_alt',
        },
        {
          title: 'Microservices Architecture',
          description:
            'Decoupling domain boundaries into independent containerized services with explicit service contracts and isolated data stores.',
          icon: 'hub',
        },
        {
          title: 'Database Design',
          description:
            'Entity-relationship modeling, index tuning, migration safety, and query optimization across MySQL, PostgreSQL, and MongoDB.',
          icon: 'database',
        },
        {
          title: 'Full Stack Development',
          description:
            'Connecting backend APIs to responsive React and JavaScript interfaces with accessible states and clean client-side routing.',
          icon: 'layers',
        },
        {
          title: 'Automation',
          description:
            'Python and shell scripting for data synchronization, scheduled reporting jobs, and reproducible Docker Compose environments.',
          icon: 'terminal',
        },
      ],
    },
    credentials: {
      kicker: 'BACKGROUND & CREDENTIALS',
      title: 'Education, Experience & Training',
      educationLabel: 'EDUCATION',
      educationTitle: 'D3 Information Systems',
      educationInstitution: 'Politeknik Negeri Padang',
      educationDesc:
        'Applied vocational degree focused on software engineering, relational database systems, web application architecture, and enterprise information systems.',
      orgLabel: 'ORGANIZATIONAL EXPERIENCE',
      orgTitle: 'Information Technology Student Association',
      orgDesc:
        'Collaborated on internal web platforms, organized peer coding sessions on Git and backend fundamentals, and supported campus technical events.',
      certLabel: 'CERTIFICATIONS & TRAINING',
      certifications: [
        {
          title: 'Backend & REST API Engineering',
          stack: 'Laravel · Express.js · API Design',
        },
        {
          title: 'Database Administration & SQL',
          stack: 'PostgreSQL · MySQL · Schema Design',
        },
        {
          title: 'Containerized Web Deployment',
          stack: 'Docker Compose · Git Workflows',
        },
      ],
    },
    contact: {
      kicker: 'COLLABORATION',
      headline: 'Let’s build reliable software together.',
      subtitle:
        'Available for backend engineering roles, API integration contracts, and full-stack web product collaborations.',
      cta: 'Start a Conversation',
      channels: [
        {
          id: 'email',
          label: 'Email',
          value: 'satria.armanda@dev.id',
          href: 'mailto:satria.armanda@dev.id',
          external: false,
        },
        {
          id: 'github',
          label: 'GitHub',
          value: 'github.com/satriaarmanda',
          href: 'https://github.com/satriaarmanda',
          external: true,
        },
        {
          id: 'whatsapp',
          label: 'WhatsApp',
          value: '+62 812-0000-0000',
          href: 'https://wa.me/6281200000000',
          external: true,
        },
        {
          id: 'instagram',
          label: 'Instagram',
          value: '@satriaarmanda',
          href: 'https://instagram.com/satriaarmanda',
          external: true,
        },
      ],
    },
    rating: {
      kicker: 'VISITOR FEEDBACK',
      headline: 'Rate This Portfolio',
      subtitle:
        'Explore the projects and leave a 1-to-5 star rating. Scores sync live with Firebase Firestore.',
      averageLabel: 'Average Score',
      totalStarsEarnedLabel: 'Total Stars Earned',
      totalStarsSingular: 'star',
      totalStarsPlural: 'stars',
      totalVotersLabel: 'Contributors',
      heroStarsPrefix: 'Portfolio Stars',
      heroRateAction: 'Rate now',
      outOf: 'out of 5.0',
      noRatingsYet: 'No ratings yet — be the first visitor to leave a star.',
      totalVotesSingular: 'rating',
      totalVotesPlural: 'ratings',
      yourRatingTitle: 'Give Your Star Rating',
      yourRatingSubtitle:
        'Tap a star and submit right away — no sign-in required. You can update your rating anytime from this browser.',
      starDescriptions: [
        '1 / 5 · Needs work',
        '2 / 5 · Fair start',
        '3 / 5 · Solid work',
        '4 / 5 · Very impressive',
        '5 / 5 · Exceptional build',
      ],
      selectPrompt: 'Select 1 to 5 stars',
      noteLabel: 'Optional short note',
      notePlaceholder: 'Share brief feedback on the architecture or UI (optional)...',
      signInAndSubmit: 'Submit Star Rating',
      submitButton: 'Submit Star Rating',
      updateButton: 'Update Star Rating',
      submitting: 'Saving rating...',
      signedInAs: 'Saved on this browser',
      signOut: '',
      savedSuccess: 'Thank you! Your star rating has been saved.',
      updatedSuccess: 'Your star rating has been updated.',
      existingNotePrefix: 'Your saved rating:',
      popupCancelled: '',
      quotaErrorPrefix: 'Daily Firestore quota has been reached. Quota resets daily at midnight Pacific.',
      quotaUpgradeLabel: 'Open Firebase Console',
      genericError: 'Could not save your rating right now. Please try again.',
      loadingStats: 'Loading community stars...',
    },
    footer: {
      copyright: '© 2026 Satria Armanda Lubis',
      email: 'Email',
      github: 'GitHub',
      whatsapp: 'WhatsApp',
      instagram: 'Instagram',
    },
    cvModal: {
      kicker: 'CURRICULUM VITAE',
      subtitle: 'Backend Developer · Web Developer · API Integration',
      educationHeading: 'Education',
      educationValue: 'D3 Information Systems — Politeknik Negeri Padang',
      stackHeading: 'Core Stack',
      contactHeading: 'Direct Contact',
      saveSummary: 'Save CV Summary',
      closeDossier: 'Close Dossier',
      closeAria: 'Close CV preview',
    },
  },
  id: {
    nav: {
      work: 'Karya',
      about: 'Tentang',
      skills: 'Keahlian',
      contact: 'Kontak',
      availableForRoles: 'Terbuka untuk peran',
      toggleMenu: 'Buka menu navigasi',
    },
    intro: {
      skip: 'Lewati',
      subtitle: 'Satria Armanda Lubis',
    },
    hero: {
      roleBadge: 'Backend Developer · Web Developer · Integrasi API',
      morphingRoles: [
        'REST API Berbasis Kontrak',
        'Sistem Laravel Skalabel',
        'PostgreSQL & MongoDB',
        'Microservices Terkontainer',
      ],
      headline: 'Membangun Aplikasi Skalabel dan Pengalaman Digital yang Bermakna.',
      bio: 'Saya Satria Armanda Lubis, seorang software engineer yang berfokus pada backend Laravel, REST API berbasis kontrak, arsitektur basis data relasional, serta microservices terkontainerisasi. Saya merancang sistem yang stabil di bawah beban tinggi dan mudah dipelihara oleh tim.',
      viewProjects: 'Lihat Proyek',
      downloadCv: 'Unduh CV',
      languageLabel: 'Bahasa',
    },
    highlights: [
      {
        title: 'REST API Berbasis Kontrak',
        description:
          'Endpoint terversi dengan validasi request ketat, format respons error JSON yang konsisten, dan autentikasi berbasis token.',
        icon: 'api',
      },
      {
        title: 'Data Relasional & Dokumen',
        description:
          'Skema ternormalisasi di PostgreSQL dan MySQL serta model dokumen fleksibel di MongoDB untuk jalur baca yang cepat.',
        icon: 'storage',
      },
      {
        title: 'Pengiriman Terkontainerisasi',
        description:
          'Stack multi-layanan terisolasi yang diatur dengan Docker Compose serta alur kerja Git yang rapi.',
        icon: 'deployed_code',
      },
    ],
    story: {
      kicker: 'NARASI REKAYASA',
      title: 'Bagaimana Setiap Sistem Dibangun',
      subtitle: 'Gulir untuk menelusuri tiga lapisan arsitektur di balik setiap rilis produksi.',
      chapters: [
        {
          number: '01',
          label: 'LAPISAN 01 · BATASAN',
          title: 'Kontrak API Terprediksi',
          description:
            'Setiap fitur dimulai dari batas kontrak: validasi skema ketat, kunci idempotensi, dan respons JSON yang konsisten sebelum antarmuka dirender.',
          detail: 'Laravel FormRequest · OpenAPI · Penjaga JWT',
          codeLine: 'POST /api/v1/orders -> 201 Created (Idempoten)',
        },
        {
          number: '02',
          label: 'LAPISAN 02 · PERSISTENSI',
          title: 'Integritas Transaksional',
          description:
            'Tabel ternormalisasi PostgreSQL dan MySQL menjaga penguncian stok dan transaksi secara aman, sementara MongoDB mempercepat pembacaan dokumen.',
          detail: 'Row-Level Locks · Query Terindeks · Migrasi',
          codeLine: 'BEGIN ISOLATION LEVEL SERIALIZABLE; -- lock stock',
        },
        {
          number: '03',
          label: 'LAPISAN 03 · PENGIRIMAN',
          title: 'Ketahanan Terkontainerisasi',
          description:
            'Layanan, antrean, dan proxy berjalan dalam topologi Docker Compose yang konsisten sehingga staging identik dengan produksi.',
          detail: 'Docker Compose · Worker Redis · Gateway Nginx',
          codeLine: 'docker compose up -d --scale worker=3',
        },
      ],
    },
    caseStudies: {
      kicker: 'STUDI KASUS PILIHAN',
      title: 'Sistem Produksi & Aplikasi',
      subtitle:
        'Setiap proyek memadukan desain layanan backend dengan antarmuka operasional yang jelas.',
      study1: {
        kicker: 'STUDI KASUS 01 · FULL-STACK & MICROSERVICES',
        title: 'Platform E-Commerce Enterprise',
        description:
          'Backend commerce modular dan konsol operasional yang dirancang untuk integritas transaksi. Memisahkan manajemen katalog, orkestrasi pesanan, dan rekonsiliasi webhook pembayaran ke dalam layanan terpisah berbasis PostgreSQL.',
        bullets: [
          'Penguncian stok pesimistis saat terjadi permintaan checkout bersamaan',
          'Endpoint REST API idempoten dengan akses admin berbasis peran',
          'Keselarasan lingkungan lokal & staging multi-kontainer via Docker Compose',
        ],
        inspectLabel: 'Lihat Topologi Layanan',
        hideLabel: 'Tutup Topologi Layanan',
        topology:
          'Gateway (Nginx) -> Layanan Auth (JWT) -> Layanan Order (Laravel) -> PostgreSQL Utama + Antrean Redis',
        queueActive: 'Antrean Aktif',
        tableHeaders: {
          orderId: 'ID Pesanan',
          channel: 'Kanal',
          state: 'Status',
          total: 'Total',
        },
        states: {
          settled: 'Lunas',
          fulfilled: 'Terkirim',
          awaitingSync: 'Menunggu Sinkron',
        },
      },
      study2: {
        kicker: 'STUDI KASUS 02 · BACKEND MULTI-LAYANAN',
        title: 'Kedai Ummi — Backend Toko & Pemesanan',
        description:
          'Backend multi-layanan untuk aplikasi toko berbasis Flutter. Tiga layanan Node.js/Express memisahkan domain autentikasi, katalog produk, serta alur pesanan dan pengiriman. Setiap layanan memiliki database PostgreSQL sendiri dan diakses melalui Nginx API Gateway.',
        bullets: [
          'Autentikasi JWT, pengelolaan profil, dan alamat pelanggan',
          'Manajemen kategori, produk, varian, serta pengaturan toko',
          'Checkout, siklus status pesanan, operasional pengiriman, unggah bukti pembayaran, dan laporan penjualan',
        ],
        inspectLabel: 'Lihat Arsitektur Layanan',
        hideLabel: 'Tutup Arsitektur Layanan',
        apiFlow:
          'Klien Flutter -> Nginx API Gateway (:8080) -> Layanan Auth / Katalog / Pesanan & Pengiriman -> Database PostgreSQL Terpisah',
        searchPlaceholder: 'Status layanan',
        searchAriaLabel: 'Ringkasan layanan',
        savedLabel: 'Aktif',
        saveLabel: 'Layanan',
        emptyPrefix: 'Layanan independen',
        resetQuery: 'Tiga batas domain layanan',
      },
    },
    skills: {
      inventoryKicker: 'INVENTARIS TEKNIS',
      inventoryTitle: 'Stack Teknologi',
      categories: {
        backend: 'BACKEND & FRAMEWORK',
        frontend: 'FRONTEND',
        databases: 'BASIS DATA',
        devops: 'DEVOPS & PERKAKAS',
      },
      focusKicker: 'FOKUS REKAYASA',
      focusTitle: 'Kapabilitas Utama',
      capabilities: [
        {
          title: 'Pengembangan Backend',
          description:
            'Logika bisnis sisi server yang terstruktur, penjaga autentikasi, dan antrean background job dengan Laravel, Express.js, dan Flask.',
          icon: 'dns',
        },
        {
          title: 'Integrasi REST API',
          description:
            'Merancang dan mengintegrasikan API pembayaran, media, dan identitas pihak ketiga dengan retry idempoten dan kontrak payload yang jelas.',
          icon: 'sync_alt',
        },
        {
          title: 'Arsitektur Microservices',
          description:
            'Memisahkan batas domain menjadi layanan terkontainerisasi independen dengan kontrak layanan eksplisit dan penyimpanan data terisolasi.',
          icon: 'hub',
        },
        {
          title: 'Desain Basis Data',
          description:
            'Pemodelan relasi entitas, penyetelan indeks, keamanan migrasi, dan optimasi query pada MySQL, PostgreSQL, serta MongoDB.',
          icon: 'database',
        },
        {
          title: 'Pengembangan Full Stack',
          description:
            'Menghubungkan API backend ke antarmuka React dan JavaScript yang responsif dengan manajemen state yang rapi.',
          icon: 'layers',
        },
        {
          title: 'Otomatisasi',
          description:
            'Skrip Python dan shell untuk sinkronisasi data, laporan terjadwal, serta lingkungan Docker Compose yang mudah direproduksi.',
          icon: 'terminal',
        },
      ],
    },
    credentials: {
      kicker: 'LATAR BELAKANG & KREDENSIAL',
      title: 'Pendidikan, Pengalaman & Pelatihan',
      educationLabel: 'PENDIDIKAN',
      educationTitle: 'D3 Manajemen Informatika / Sistem Informasi',
      educationInstitution: 'Politeknik Negeri Padang',
      educationDesc:
        'Pendidikan vokasi terapan yang berfokus pada rekayasa perangkat lunak, sistem basis data relasional, arsitektur aplikasi web, dan sistem informasi perusahaan.',
      orgLabel: 'PENGALAMAN ORGANISASI',
      orgTitle: 'Himpunan Mahasiswa Teknologi Informasi',
      orgDesc:
        'Berkolaborasi membangun platform web internal, mengadakan sesi belajar bersama mengenai Git dan dasar backend, serta mendukung acara teknis kampus.',
      certLabel: 'SERTIFIKASI & PELATIHAN',
      certifications: [
        {
          title: 'Rekayasa Backend & REST API',
          stack: 'Laravel · Express.js · Desain API',
        },
        {
          title: 'Administrasi Basis Data & SQL',
          stack: 'PostgreSQL · MySQL · Desain Skema',
        },
        {
          title: 'Deployment Web Terkontainerisasi',
          stack: 'Docker Compose · Alur Kerja Git',
        },
      ],
    },
    contact: {
      kicker: 'KOLABORASI',
      headline: 'Mari bangun perangkat lunak yang andal bersama.',
      subtitle:
        'Terbuka untuk posisi backend engineer, kontrak integrasi API, dan kolaborasi produk web full-stack.',
      cta: 'Mulai Percakapan',
      channels: [
        {
          id: 'email',
          label: 'Email',
          value: 'satria.armanda@dev.id',
          href: 'mailto:satria.armanda@dev.id',
          external: false,
        },
        {
          id: 'github',
          label: 'GitHub',
          value: 'github.com/satriaarmanda',
          href: 'https://github.com/satriaarmanda',
          external: true,
        },
        {
          id: 'whatsapp',
          label: 'WhatsApp',
          value: '+62 812-0000-0000',
          href: 'https://wa.me/6281200000000',
          external: true,
        },
        {
          id: 'instagram',
          label: 'Instagram',
          value: '@satriaarmanda',
          href: 'https://instagram.com/satriaarmanda',
          external: true,
        },
      ],
    },
    rating: {
      kicker: 'ULASAN PENGUNJUNG',
      headline: 'Beri Bintang Portofolio Ini',
      subtitle:
        'Jelajahi proyek di atas dan berikan penilaian 1 hingga 5 bintang. Data tersimpan secara real-time di Firebase Firestore.',
      averageLabel: 'Rata-Rata Bintang',
      totalStarsEarnedLabel: 'Total Bintang Didapat',
      totalStarsSingular: 'bintang',
      totalStarsPlural: 'bintang',
      totalVotersLabel: 'Total Penilai',
      heroStarsPrefix: 'Bintang Didapat',
      heroRateAction: 'Beri bintang',
      outOf: 'dari 5.0',
      noRatingsYet: 'Belum ada penilaian — jadilah pengunjung pertama yang memberi bintang.',
      totalVotesSingular: 'penilaian',
      totalVotesPlural: 'penilaian',
      yourRatingTitle: 'Berikan Penilaian Anda',
      yourRatingSubtitle:
        'Pilih jumlah bintang dan kirim langsung tanpa perlu login. Anda dapat memperbarui penilaian kapan saja dari perangkat ini.',
      starDescriptions: [
        '1 / 5 · Perlu banyak perbaikan',
        '2 / 5 · Cukup baik',
        '3 / 5 · Bagus & rapi',
        '4 / 5 · Sangat mengesankan',
        '5 / 5 · Luar biasa',
      ],
      selectPrompt: 'Pilih 1 sampai 5 bintang',
      noteLabel: 'Catatan singkat (opsional)',
      notePlaceholder: 'Tulis kesan singkat tentang desain atau proyek (opsional)...',
      signInAndSubmit: 'Kirim Bintang',
      submitButton: 'Kirim Bintang',
      updateButton: 'Perbarui Bintang',
      submitting: 'Menyimpan penilaian...',
      signedInAs: 'Tersimpan di browser ini',
      signOut: '',
      savedSuccess: 'Terima kasih! Penilaian bintang Anda telah tersimpan.',
      updatedSuccess: 'Penilaian bintang Anda berhasil diperbarui.',
      existingNotePrefix: 'Penilaian tersimpan Anda:',
      popupCancelled: '',
      quotaErrorPrefix: 'Kuota harian Firestore telah tercapai. Kuota akan direset setiap tengah malam waktu Pasifik.',
      quotaUpgradeLabel: 'Buka Firebase Console',
      genericError: 'Gagal menyimpan penilaian saat ini. Silakan coba lagi.',
      loadingStats: 'Memuat data bintang...',
    },
    footer: {
      copyright: '© 2026 Satria Armanda Lubis',
      email: 'Email',
      github: 'GitHub',
      whatsapp: 'WhatsApp',
      instagram: 'Instagram',
    },
    cvModal: {
      kicker: 'DAFTAR RIWAYAT HIDUP',
      subtitle: 'Backend Developer · Web Developer · Integrasi API',
      educationHeading: 'Pendidikan',
      educationValue: 'D3 Sistem Informasi — Politeknik Negeri Padang',
      stackHeading: 'Stack Utama',
      contactHeading: 'Kontak Langsung',
      saveSummary: 'Simpan Ringkasan CV',
      closeDossier: 'Tutup Ringkasan',
      closeAria: 'Tutup pratinjau CV',
    },
  },
};
