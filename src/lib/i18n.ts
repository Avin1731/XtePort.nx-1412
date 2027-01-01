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
      searchPlaceholder: "Search by project name, description, or stack...",
      allCategories: "All Categories",
      allSemesters: "All Semesters",
      featuredTitle: "Featured Projects",
      allTitle: "All Projects",
      filteredTitle: "Filtered Projects",
      featuredBadge: "Featured",
      liveDemo: "Live Demo",
      readStory: "Read Story",
      clearFilters: "Clear Filters",
    },
    blog: {
      title: "Blog",
      subtitle:
        "Engineering notes, project stories, and lessons learned along the way.",
      empty: "No articles published yet.",
      searchPlaceholder: "Search by title, excerpt, content, or tags...",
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
      searchPlaceholder: "Cari nama proyek, deskripsi, atau tech stack...",
      allCategories: "Semua Kategori",
      allSemesters: "Semua Semester",
      featuredTitle: "Proyek Unggulan",
      allTitle: "Semua Proyek",
      filteredTitle: "Hasil Filter Proyek",
      featuredBadge: "Unggulan",
      liveDemo: "Demo",
      readStory: "Baca Cerita",
      clearFilters: "Reset Filter",
    },
    blog: {
      title: "Blog",
      subtitle:
        "Catatan rekayasa perangkat lunak, cerita di balik proyek, dan pembelajaran.",
      empty: "Belum ada artikel yang dipublikasikan.",
      searchPlaceholder: "Cari judul, ringkasan, isi, atau tag...",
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
