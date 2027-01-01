export type Locale = "en" | "id";

export const DEFAULT_LOCALE: Locale = "en";
export const LOCALE_COOKIE_NAME = "a1412-locale";

export function normalizeLocale(value?: string | null): Locale {
  if (value === "id") return "id";
  return DEFAULT_LOCALE;
}

export const DICTIONARY = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      projects: "Projects",
      blog: "Blog",
      guestbook: "Guestbook",
      switchLanguage: "Switch language to Indonesian",
      openMenu: "Open navigation menu",
      mobileNavTitle: "Navigation",
      signIn: "Sign In",
      accountMenu: "Account menu",
      adminDashboard: "Admin Dashboard",
      logOut: "Log out",
      notifications: "Notifications",
      markAllRead: "Mark all read",
      noNotifications: "No notifications yet",
      allNotificationsRead: "All notifications marked as read",
    },
    footer: {
      tagline: "Full-stack web & AI engineering portfolio by HC. Avin Paliling.",
      rights: "All rights reserved.",
      builtWith: "Built with Next.js & Tailwind CSS",
      sourceOnGithub: "Source on GitHub",
      navLabel: "Footer navigation",
    },
    home: {
      heroBadge: "Open for collaborations & new opportunities",
      heroGreeting: "Hi, I'm",
      heroSubtitle:
        "Full-stack developer crafting reliable web applications, AI-powered experiences, and clean software architecture.",
      heroPrimaryCta: "View My Work",
      heroSecondaryCta: "About Me",
      aboutTitle: "About Me",
      aboutReadMore: "Read Full Bio",
      showcaseTitle: "Featured Work & Achievements",
      showcaseSubtitle:
        "Selected projects, certifications, and competition milestones.",
      showcaseProjectsTitle: "Featured Projects",
      showcaseViewAllProjects: "View All Projects",
      showcaseCertsTitle: "Certifications & Competitions",
      showcaseViewAllCerts: "View All Certificates",
      showcaseCertsHeading: "Certifications",
      showcaseCompsHeading: "Competitions",
      showcaseViewAll: "View All",
      aboutLocationLabel: "Location",
      aboutRoleLabel: "Current Focus",
      techTitle: "Tech Stack",
      techSubtitle: "Technologies and tools I work with regularly.",
      ctaTitle: "Let's Build Something Great",
      ctaSubtitle:
        "Have a project idea, collaboration, or engineering role in mind? Feel free to reach out.",
      ctaEmailButton: "Email Me",
      ctaGuestbookButton: "Sign Guestbook",
    },
    about: {
      backHome: "Back to Home",
      editProfile: "Edit Profile",
      experienceTitle: "Experience & Journey",
      experienceEmpty: "No experience entries published yet.",
      present: "Present",
      certificatesTitle: "Certificates & Awards",
      githubTitle: "GitHub Activity",
      githubRefresh: "Refresh",
      githubRefreshing: "Refreshing...",
      githubReposLabel: "repos",
      githubFollowersLabel: "followers",
      githubContribSummary: "contributions in the last year",
      githubLess: "Less",
      githubMore: "More",
      githubTokenHint:
        "Contribution calendar activates automatically when GITHUB_TOKEN is configured.",
      githubRecentRepos: "Recently Updated Repositories",
      githubUnavailable: "Live repository feed is temporarily unavailable. Visit",
      githubOr: "or",
      githubOnGithub: "on GitHub.",
    },
    projects: {
      title: "Projects",
      subtitle:
        "A curated collection of web applications, experiments, and collaborative builds.",
      empty: "No projects matched your filter.",
      searchPlaceholder: "Search projects or stack...",
      allCategories: "All Categories",
      allSemesters: "All Semesters",
      featuredTitle: "Featured Projects",
      allTitle: "All Projects",
      filteredTitle: "Filtered Projects",
      featuredBadge: "Featured",
      liveDemo: "Live Demo",
      readStory: "Read Story",
      clearFilters: "Clear Filters",
      viewDetails: "View Details",
      projectIndexOf: "Project {index} of {total}",
      linksTitle: "Links",
      timelineTitle: "Timeline",
      overviewTitle: "Overview",
      problemTitle: "Problem",
      solutionTitle: "Solution",
      featuresTitle: "Key Features",
      techTitle: "Tech Stack",
      relatedStoriesTitle: "Related Blog Stories",
      backToProjects: "Back to Projects",
      nextProject: "Next Project",
      placeholderNotice: "Draft layout preview using placeholder sections. Detailed case-study content will be editable from the Admin Dashboard.",
      problemPlaceholder: "Placeholder: Describe the core user pain point or technical bottleneck this project was built to solve.",
      solutionPlaceholder: "Placeholder: Summarize the architectural approach, trade-offs, and implementation strategy used.",
      featurePlaceholders: [
        { title: "Core Workflow", desc: "Placeholder: Primary user flow and interactive capabilities." },
        { title: "Data & Integration", desc: "Placeholder: Database schema, API routes, or third-party integrations." },
        { title: "Responsive UI", desc: "Placeholder: Layout adaptation across desktop, tablet, and mobile." },
        { title: "Reliability & Auth", desc: "Placeholder: Validation, error handling, and access control." },
      ],
    },
    blog: {
      title: "Blog",
      subtitle:
        "Engineering notes, project stories, and lessons learned along the way.",
      empty: "No articles published yet.",
      searchPlaceholder: "Search by title, excerpt, content, or tags...",
      allTags: "All Categories",
      filterByTag: "Filter by category",
      filteredBy: "Filtered by:",
      readMore: "Read Article",
      backToBlog: "Back to Blog",
      relatedProject: "Related Project",
    },
    guestbook: {
      title: "Guestbook",
      subtitle:
        "Leave a message, question, or feedback. Sign in with Google to join the conversation.",
      topicsTitle: "Topics",
      emptyTitle: "No messages found yet.",
      emptySubtitle: "Be the first to start the conversation!",
    },
    chat: {
      title: "A-1412 Assistant",
      subtitle: "Ask about projects, stack, or blog",
      greeting:
        "Hi there! I'm A-1412's AI assistant. Ask anything about Avin's projects, semesters, certificates, or blog posts.",
      toggleLabel: "Toggle AI assistant chat",
      closeLabel: "Close AI assistant chat",
      scrollLeftLabel: "Scroll quick questions left",
      scrollRightLabel: "Scroll quick questions right",
      inputPlaceholder: "Ask about Avin's work...",
      sendLabel: "Send chat message",
      forwardButton: "Send directly to Avin",
      forwarding: "Forwarding...",
      forwarded: "Forwarded",
      forwardedReply:
        "Your message has been forwarded directly to Avin! He will receive an alert and follow up soon.",
      forwardError:
        "Could not forward message right now. Please try again shortly.",
      forwardConnectionError: "Connection error while forwarding message.",
      unavailableError:
        "AI assistant is currently unavailable. Would you like to send this message directly to Avin?",
      connectionError:
        "Connection error. You can still send your message directly to Avin.",
      faqs: [
        {
          id: 1,
          question: "Who are you?",
          answer:
            "I'm Avin, a Fullstack Developer specializing in Next.js, TypeScript, PostgreSQL, and Kotlin.",
          references: [{ label: "About Avin", href: "/about" }],
        },
        {
          id: 2,
          question: "Featured projects?",
          answer:
            "You can explore Avin's curated builds by category (Kampus, Lomba, Eksperimen, Fork), semester timeline, and multi-repository links on the Projects page.",
          references: [{ label: "Explore Projects", href: "/projects" }],
        },
        {
          id: 3,
          question: "Awards & certificates?",
          answer:
            "Avin's competition achievements, certifications, and related project stories are showcased in the Certificates & Awards gallery.",
          references: [
            { label: "Certificates & Awards", href: "/about#certificates" },
            { label: "Blog Stories", href: "/blog" },
          ],
        },
        {
          id: 4,
          question: "Tech stack?",
          answer:
            "Core stack: Next.js 16, React 19, TypeScript, Tailwind CSS v4, Drizzle ORM, PostgreSQL (Neon), Auth.js, and Resend.",
          references: [{ label: "Projects", href: "/projects" }],
        },
        {
          id: 5,
          question: "Open for work?",
          answer:
            "Yes! Avin is open to freelance collaborations, internships, and fullstack opportunities. You can forward a message directly below.",
          suggestContact: true,
        },
      ],
    },
  },
  id: {
    nav: {
      home: "Beranda",
      about: "Tentang",
      projects: "Proyek",
      blog: "Blog",
      guestbook: "Buku Tamu",
      switchLanguage: "Ganti bahasa ke Inggris",
      openMenu: "Buka menu navigasi",
      mobileNavTitle: "Navigasi",
      signIn: "Masuk",
      accountMenu: "Menu akun",
      adminDashboard: "Dashboard Admin",
      logOut: "Keluar",
      notifications: "Notifikasi",
      markAllRead: "Tandai semua dibaca",
      noNotifications: "Belum ada notifikasi",
      allNotificationsRead: "Semua notifikasi ditandai dibaca",
    },
    footer: {
      tagline: "Portofolio rekayasa web full-stack & AI oleh HC. Avin Paliling.",
      rights: "Hak cipta dilindungi.",
      builtWith: "Dibangun dengan Next.js & Tailwind CSS",
      sourceOnGithub: "Kode Sumber di GitHub",
      navLabel: "Navigasi footer",
    },
    home: {
      heroBadge: "Terbuka untuk kolaborasi & peluang baru",
      heroGreeting: "Halo, saya",
      heroSubtitle:
        "Pengembang full-stack yang membangun aplikasi web andal, fitur berbasis AI, dan arsitektur perangkat lunak yang rapi.",
      heroPrimaryCta: "Lihat Proyek",
      heroSecondaryCta: "Tentang Saya",
      aboutTitle: "Tentang Saya",
      aboutReadMore: "Baca Profil Lengkap",
      showcaseTitle: "Karya & Pencapaian Pilihan",
      showcaseSubtitle:
        "Proyek unggulan, sertifikasi, dan pencapaian kompetisi.",
      showcaseProjectsTitle: "Proyek Unggulan",
      showcaseViewAllProjects: "Lihat Semua Proyek",
      showcaseCertsTitle: "Sertifikasi & Kompetisi",
      showcaseViewAllCerts: "Lihat Semua Sertifikat",
      showcaseCertsHeading: "Sertifikasi",
      showcaseCompsHeading: "Kompetisi",
      showcaseViewAll: "Lihat Semua",
      aboutLocationLabel: "Domisili",
      aboutRoleLabel: "Fokus Saat Ini",
      techTitle: "Tech Stack",
      techSubtitle: "Teknologi dan tools yang rutin saya gunakan.",
      ctaTitle: "Mari Bangun Sesuatu Bersama",
      ctaSubtitle:
        "Punya ide proyek, ajakan kolaborasi, atau peluang kerja? Jangan ragu untuk menghubungi saya.",
      ctaEmailButton: "Kirim Email",
      ctaGuestbookButton: "Isi Buku Tamu",
    },
    about: {
      backHome: "Kembali ke Beranda",
      editProfile: "Edit Profil",
      experienceTitle: "Pengalaman & Perjalanan",
      experienceEmpty: "Belum ada riwayat pengalaman yang dipublikasikan.",
      present: "Sekarang",
      certificatesTitle: "Sertifikat & Penghargaan",
      githubTitle: "Aktivitas GitHub",
      githubRefresh: "Segarkan",
      githubRefreshing: "Menyegarkan...",
      githubReposLabel: "repo",
      githubFollowersLabel: "pengikut",
      githubContribSummary: "kontribusi dalam setahun terakhir",
      githubLess: "Sedikit",
      githubMore: "Banyak",
      githubTokenHint:
        "Kalender kontribusi aktif otomatis saat GITHUB_TOKEN dikonfigurasi.",
      githubRecentRepos: "Repositori Terbaru Diperbarui",
      githubUnavailable:
        "Feed repositori langsung sedang tidak tersedia. Kunjungi",
      githubOr: "atau",
      githubOnGithub: "di GitHub.",
    },
    projects: {
      title: "Proyek",
      subtitle:
        "Kumpulan aplikasi web, eksperimen, dan proyek kolaborasi pilihan.",
      empty: "Belum ada proyek yang sesuai filter.",
      searchPlaceholder: "Cari proyek atau stack...",
      allCategories: "Semua Kategori",
      allSemesters: "Semua Semester",
      featuredTitle: "Proyek Unggulan",
      allTitle: "Semua Proyek",
      filteredTitle: "Hasil Filter Proyek",
      featuredBadge: "Unggulan",
      liveDemo: "Demo",
      readStory: "Baca Cerita",
      clearFilters: "Reset Filter",
      viewDetails: "Lihat Detail",
      projectIndexOf: "Proyek {index} dari {total}",
      linksTitle: "Tautan",
      timelineTitle: "Linimasa",
      overviewTitle: "Ringkasan",
      problemTitle: "Masalah",
      solutionTitle: "Solusi",
      featuresTitle: "Fitur Utama",
      techTitle: "Teknologi",
      relatedStoriesTitle: "Artikel Terkait",
      backToProjects: "Kembali ke Daftar Proyek",
      nextProject: "Proyek Berikutnya",
      placeholderNotice: "Pratinjau kerangka halaman detail dengan section placeholder. Konten lengkap nantinya akan diatur dari Dashboard Admin.",
      problemPlaceholder: "Placeholder: Jelaskan masalah utama pengguna atau kendala teknis yang ingin diselesaikan proyek ini.",
      solutionPlaceholder: "Placeholder: Ringkas pendekatan arsitektur, keputusan desain, dan strategi implementasi yang digunakan.",
      featurePlaceholders: [
        { title: "Alur Utama", desc: "Placeholder: Alur kerja inti dan kapabilitas interaktif utama." },
        { title: "Data & Integrasi", desc: "Placeholder: Skema database, API, atau integrasi layanan eksternal." },
        { title: "Tampilan Responsif", desc: "Placeholder: Penyesuaian layout di desktop, tablet, dan mobile." },
        { title: "Keandalan & Akses", desc: "Placeholder: Validasi input, penanganan error, dan kontrol akses." },
      ],
    },
    blog: {
      title: "Blog",
      subtitle:
        "Catatan rekayasa perangkat lunak, cerita di balik proyek, dan pembelajaran.",
      empty: "Belum ada artikel yang dipublikasikan.",
      searchPlaceholder: "Cari judul, ringkasan, isi, atau tag...",
      allTags: "Semua Kategori",
      filterByTag: "Filter kategori",
      filteredBy: "Difilter oleh:",
      readMore: "Baca Artikel",
      backToBlog: "Kembali ke Blog",
      relatedProject: "Proyek Terkait",
    },
    guestbook: {
      title: "Buku Tamu",
      subtitle:
        "Tinggalkan pesan, pertanyaan, atau masukan. Masuk dengan Google untuk ikut berdiskusi.",
      topicsTitle: "Topik",
      emptyTitle: "Belum ada pesan.",
      emptySubtitle: "Jadilah yang pertama memulai percakapan!",
    },
    chat: {
      title: "Asisten A-1412",
      subtitle: "Tanya proyek, tech stack, atau blog",
      greeting:
        "Halo! Saya asisten AI A-1412. Silakan tanya apa saja tentang proyek, riwayat semester, sertifikat, atau artikel blog Avin.",
      toggleLabel: "Toggle AI assistant chat",
      closeLabel: "Tutup chat asisten AI",
      scrollLeftLabel: "Geser pertanyaan cepat ke kiri",
      scrollRightLabel: "Geser pertanyaan cepat ke kanan",
      inputPlaceholder: "Tanya seputar karya Avin...",
      sendLabel: "Kirim pesan chat",
      forwardButton: "Kirim langsung ke Avin",
      forwarding: "Mengirim...",
      forwarded: "Terkirim",
      forwardedReply:
        "Pesan Anda sudah diteruskan langsung ke Avin! Ia akan menerima notifikasi dan segera menindaklanjuti.",
      forwardError:
        "Belum bisa meneruskan pesan saat ini. Silakan coba lagi sebentar lagi.",
      forwardConnectionError: "Gangguan koneksi saat meneruskan pesan.",
      unavailableError:
        "Asisten AI sedang tidak tersedia. Ingin mengirim pesan ini langsung ke Avin?",
      connectionError:
        "Gangguan koneksi. Anda tetap bisa mengirim pesan ini langsung ke Avin.",
      faqs: [
        {
          id: 1,
          question: "Siapa kamu?",
          answer:
            "Saya Avin, Fullstack Developer yang berfokus pada Next.js, TypeScript, PostgreSQL, dan Kotlin.",
          references: [{ label: "Tentang Avin", href: "/about" }],
        },
        {
          id: 2,
          question: "Proyek unggulan?",
          answer:
            "Anda dapat menjelajahi karya Avin berdasarkan kategori (Kampus, Lomba, Eksperimen, Fork), linimasa semester, dan tautan multi-repositori di halaman Proyek.",
          references: [{ label: "Jelajahi Proyek", href: "/projects" }],
        },
        {
          id: 3,
          question: "Lomba & sertifikat?",
          answer:
            "Pencapaian kompetisi, sertifikasi, serta cerita proyek terkait ditampilkan di galeri Sertifikat & Penghargaan.",
          references: [
            { label: "Sertifikat & Penghargaan", href: "/about#certificates" },
            { label: "Cerita Blog", href: "/blog" },
          ],
        },
        {
          id: 4,
          question: "Tech stack?",
          answer:
            "Stack utama: Next.js 16, React 19, TypeScript, Tailwind CSS v4, Drizzle ORM, PostgreSQL (Neon), Auth.js, dan Resend.",
          references: [{ label: "Proyek", href: "/projects" }],
        },
        {
          id: 5,
          question: "Terbuka untuk kolaborasi?",
          answer:
            "Ya! Avin terbuka untuk kolaborasi freelance, magang, maupun peluang fullstack. Anda bisa meneruskan pesan langsung di bawah.",
          suggestContact: true,
        },
      ],
    },
  },
} as const;

export type Dictionary = (typeof DICTIONARY)[Locale];

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARY[locale];
}

const PROJECT_CATEGORY_LABELS: Record<string, { en: string; id: string }> = {
  Kampus: { en: "Campus", id: "Kampus" },
  Eksperimen: { en: "Experiment", id: "Eksperimen" },
  Lomba: { en: "Competition", id: "Lomba" },
  Fork: { en: "Fork", id: "Fork" },
};

const CERTIFICATE_CATEGORY_LABELS: Record<string, { en: string; id: string }> =
  {
    Lomba: { en: "Competition", id: "Lomba" },
    Sertifikasi: { en: "Certification", id: "Sertifikasi" },
    Penghargaan: { en: "Award", id: "Penghargaan" },
  };

const GUESTBOOK_TOPIC_LABELS: Record<string, { en: string; id: string }> = {
  "All Topics": { en: "All Topics", id: "Semua Topik" },
  General: { en: "General", id: "Umum" },
  "Tech Talk": { en: "Tech Talk", id: "Tech Talk" },
  Feedback: { en: "Feedback", id: "Masukan" },
  "Bug Report": { en: "Bug Report", id: "Laporan Bug" },
  "Hire Me": { en: "Hire Me", id: "Hire Me" },
};

export function translateProjectCategory(category: string, locale: Locale) {
  return PROJECT_CATEGORY_LABELS[category]?.[locale] ?? category;
}

export function translateCertificateCategory(
  category: string,
  locale: Locale
) {
  return CERTIFICATE_CATEGORY_LABELS[category]?.[locale] ?? category;
}

export function translateGuestbookTopic(topic: string, locale: Locale) {
  return GUESTBOOK_TOPIC_LABELS[topic]?.[locale] ?? topic;
}
