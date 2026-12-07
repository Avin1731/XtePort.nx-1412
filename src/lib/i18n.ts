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
      heroPrimaryCta: "Explore Projects",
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
    },
    blog: {
      title: "Blog",
      subtitle:
        "Engineering notes, project stories, and lessons learned along the way.",
      empty: "No articles published yet.",
      readMore: "Read Article",
      backToBlog: "Back to Blog",
      relatedProject: "Related Project",
    },
    guestbook: {
      title: "Guestbook",
      subtitle:
        "Leave a message, question, or feedback. Sign in with Google to join the conversation.",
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
    },
    blog: {
      title: "Blog",
      subtitle:
        "Catatan rekayasa perangkat lunak, cerita di balik proyek, dan pembelajaran.",
      empty: "Belum ada artikel yang dipublikasikan.",
      readMore: "Baca Artikel",
      backToBlog: "Kembali ke Blog",
      relatedProject: "Proyek Terkait",
    },
    guestbook: {
      title: "Buku Tamu",
      subtitle:
        "Tinggalkan pesan, pertanyaan, atau masukan. Masuk dengan Google untuk ikut berdiskusi.",
    },
  },
} as const;

export type Dictionary = (typeof DICTIONARY)[Locale];

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARY[locale];
}
