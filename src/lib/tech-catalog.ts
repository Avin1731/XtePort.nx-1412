export interface TechCatalogItem {
  name: string;
  defaultDomain:
    | "Language"
    | "Frontend"
    | "Backend"
    | "Database"
    | "Mobile"
    | "AI/ML & Automation"
    | "DevOps"
    | "Tools";
  iconName: string;
}

export const TECH_CATALOG: TechCatalogItem[] = [
  // Language
  { name: "TypeScript", defaultDomain: "Language", iconName: "typescript" },
  { name: "JavaScript", defaultDomain: "Language", iconName: "javascript" },
  { name: "Python", defaultDomain: "Language", iconName: "python" },
  { name: "Kotlin", defaultDomain: "Language", iconName: "kotlin" },
  { name: "Go", defaultDomain: "Language", iconName: "go" },
  { name: "PHP", defaultDomain: "Language", iconName: "php" },
  { name: "Java", defaultDomain: "Language", iconName: "openjdk" },
  { name: "C++", defaultDomain: "Language", iconName: "cplusplus" },
  { name: "Dart", defaultDomain: "Language", iconName: "dart" },
  { name: "Rust", defaultDomain: "Language", iconName: "rust" },

  // Frontend
  { name: "Next.js", defaultDomain: "Frontend", iconName: "nextdotjs" },
  { name: "React", defaultDomain: "Frontend", iconName: "react" },
  { name: "Tailwind CSS", defaultDomain: "Frontend", iconName: "tailwindcss" },
  { name: "shadcn/ui", defaultDomain: "Frontend", iconName: "shadcnui" },
  { name: "Motion", defaultDomain: "Frontend", iconName: "framer" },
  { name: "Radix UI", defaultDomain: "Frontend", iconName: "radixui" },
  { name: "Vite", defaultDomain: "Frontend", iconName: "vite" },
  { name: "Vue.js", defaultDomain: "Frontend", iconName: "vuedotjs" },
  { name: "Svelte", defaultDomain: "Frontend", iconName: "svelte" },
  { name: "Astro", defaultDomain: "Frontend", iconName: "astro" },
  { name: "HTML5", defaultDomain: "Frontend", iconName: "html5" },
  { name: "CSS3", defaultDomain: "Frontend", iconName: "css" },

  // Backend
  { name: "Node.js", defaultDomain: "Backend", iconName: "nodedotjs" },
  { name: "Express.js", defaultDomain: "Backend", iconName: "express" },
  { name: "NestJS", defaultDomain: "Backend", iconName: "nestjs" },
  { name: "FastAPI", defaultDomain: "Backend", iconName: "fastapi" },
  { name: "Django", defaultDomain: "Backend", iconName: "django" },
  { name: "Flask", defaultDomain: "Backend", iconName: "flask" },
  { name: "Laravel", defaultDomain: "Backend", iconName: "laravel" },
  { name: "Spring Boot", defaultDomain: "Backend", iconName: "springboot" },
  { name: "GraphQL", defaultDomain: "Backend", iconName: "graphql" },
  { name: "tRPC", defaultDomain: "Backend", iconName: "trpc" },
  { name: "Socket.IO", defaultDomain: "Backend", iconName: "socketdotio" },
  { name: "Resend", defaultDomain: "Backend", iconName: "resend" },

  // Database
  { name: "PostgreSQL", defaultDomain: "Database", iconName: "postgresql" },
  { name: "Drizzle ORM", defaultDomain: "Database", iconName: "drizzle" },
  { name: "Prisma", defaultDomain: "Database", iconName: "prisma" },
  { name: "Neon", defaultDomain: "Database", iconName: "neon" },
  { name: "MySQL", defaultDomain: "Database", iconName: "mysql" },
  { name: "MongoDB", defaultDomain: "Database", iconName: "mongodb" },
  { name: "Redis", defaultDomain: "Database", iconName: "redis" },
  { name: "SQLite", defaultDomain: "Database", iconName: "sqlite" },
  { name: "Supabase", defaultDomain: "Database", iconName: "supabase" },
  { name: "Firebase", defaultDomain: "Database", iconName: "firebase" },

  // Mobile
  { name: "Android", defaultDomain: "Mobile", iconName: "android" },
  { name: "Jetpack Compose", defaultDomain: "Mobile", iconName: "jetpackcompose" },
  { name: "Flutter", defaultDomain: "Mobile", iconName: "flutter" },
  { name: "React Native", defaultDomain: "Mobile", iconName: "react" },
  { name: "Expo", defaultDomain: "Mobile", iconName: "expo" },
  { name: "Swift", defaultDomain: "Mobile", iconName: "swift" },

  // AI/ML & Automation
  { name: "Google Gemini", defaultDomain: "AI/ML & Automation", iconName: "googlegemini" },
  { name: "OpenAI", defaultDomain: "AI/ML & Automation", iconName: "openai" },
  { name: "PyTorch", defaultDomain: "AI/ML & Automation", iconName: "pytorch" },
  { name: "TensorFlow", defaultDomain: "AI/ML & Automation", iconName: "tensorflow" },
  { name: "OpenCV", defaultDomain: "AI/ML & Automation", iconName: "opencv" },
  { name: "scikit-learn", defaultDomain: "AI/ML & Automation", iconName: "scikitlearn" },
  { name: "Hugging Face", defaultDomain: "AI/ML & Automation", iconName: "huggingface" },
  { name: "LangChain", defaultDomain: "AI/ML & Automation", iconName: "langchain" },

  // DevOps
  { name: "Docker", defaultDomain: "DevOps", iconName: "docker" },
  { name: "Kubernetes", defaultDomain: "DevOps", iconName: "kubernetes" },
  { name: "Vercel", defaultDomain: "DevOps", iconName: "vercel" },
  { name: "GitHub Actions", defaultDomain: "DevOps", iconName: "githubactions" },
  { name: "Nginx", defaultDomain: "DevOps", iconName: "nginx" },
  { name: "Linux", defaultDomain: "DevOps", iconName: "linux" },
  { name: "Cloudflare", defaultDomain: "DevOps", iconName: "cloudflare" },

  // Tools
  { name: "Git", defaultDomain: "Tools", iconName: "git" },
  { name: "GitHub", defaultDomain: "Tools", iconName: "github" },
  { name: "Playwright", defaultDomain: "Tools", iconName: "playwright" },
  { name: "Vitest", defaultDomain: "Tools", iconName: "vitest" },
  { name: "ESLint", defaultDomain: "Tools", iconName: "eslint" },
  { name: "Prettier", defaultDomain: "Tools", iconName: "prettier" },
  { name: "pnpm", defaultDomain: "Tools", iconName: "pnpm" },
  { name: "Figma", defaultDomain: "Tools", iconName: "figma" },
  { name: "Postman", defaultDomain: "Tools", iconName: "postman" },
];
