# A-1412 Project

> 🌐 **Language:** **English** | [Bahasa Indonesia](./README.id.md)

Dynamic Interactive Portfolio System.  
Built with Next.js 16, Tailwind v4, and Shadcn UI.

## 🗺️ Roadmap Progress

### 📦 Phase 0: Init Setup (Completed)
Goal: Project foundation, repo ready, deployment live.
- [x] **Init Project:** Create Next.js app, setup TypeScript, ESLint.
- [x] **UI Base:** Install Tailwind CSS v4, utility helpers, setup Shadcn/UI.
- [x] **Assets & Fonts:** Setup `public` directory, import fonts (Geist).
- [x] **Deployment:** Push to GitHub & connect to Vercel (Production Ready).

### 🎨 Phase 1: UI & Animation (Completed)
Goal: Visual design, layouting, dark mode, and motion transitions.
- [x] **Theme System:** Dark/Light mode toggle (`next-themes`).
- [x] **Global Layout:** Responsive Navbar (Sticky) & Footer.
- [x] **Animation Engine:** Framer Motion setup & `FadeIn` wrapper.
- [x] **Landing Page:** Hero Section with text reveal animation.
- [x] **Highlights:** Scrollable Tech Stack & About sections.
- [x] **CTA:** Download CV & Contact section.

### 🧠 Phase 2: Auth & Database (Completed)
Goal: Backend core, database connection, authentication, and CMS schema.
- [x] **DB Setup:** Setup Neon (PostgreSQL) & connection string.
- [x] **ORM Config:** Install Drizzle ORM & schema setup (Projects, Tech, Profile).
- [x] **Auth:** Setup Auth.js (v5) with Google OAuth.
- [x] **Migrations:** Push initial database schema & Login UI.

### 🛡️ Phase 3: Dashboard & Content Control (Completed)
Goal: Admin dashboard, Portfolio CMS, and visitor tracking.
- [x] **Role Setup:** Set `'admin'` role in database (Drizzle Studio).
- [x] **Middleware:** Protect `/dashboard` routes (owner email access only).
- [x] **Admin Layout:** Dedicated Sidebar and Admin Dashboard layout.
- [x] **Visitor Tracking:** Server action to log visitor IP and User Agent on page load.
- [x] **Dashboard Stats:** Statistics cards (Total Visitors, Total Projects) & Visitor Log table.
- [x] **CMS Project:** CRUD on `projects` table from the UI.
- [x] **CMS Tech Stack:** CRUD on `tech_stack` table to manage skill icons.

### 💬 Phase 4: Interactive & Community (Completed)
Goal: Chatbot widget, Guestbook, and Private Messaging system.
- [x] **Guestbook:** Public comment board with authentication.
- [x] **Admin Guestbook:** Moderation controls to remove spam or abusive messages.
- [x] **Chat Widget UI:** Floating Action Button, animations, & glassmorphism UI.
- [x] **FAQ Logic:** Quick-prompt chatbot flow.
- [x] **Message System:** Server Action for visitors to send private messages to the database.
- [x] **Admin Inbox:** Dashboard UI to read and delete incoming messages.

### 🔔 Phase 5: Advanced Features & Engagement (Completed)
Goal: Upgrade Guestbook into a Forum, Notifications, and Email replies.
- [x] **Guestbook V2 (Forum UI):** Topic tags, filtering, and right sidebar.
- [x] **Admin Notif System:** Header bell & sidebar badges (Inbox & Guestbook).
- [x] **Navigation UX:** Home link & smart Admin trigger in Navbar.
- [x] **Email Setup:** Setup Resend SDK & domain verification.
- [x] **Reply System:** Admin replies in Inbox deliver directly to user email (via Resend).

### 🚀 Phase 6: Guestbook V3 (Social Style) (Completed)
Goal: Two-way interaction, likes, threaded replies, & user notifications.
- [x] **Database Upgrade:** Added `GuestbookReplies`, `GuestbookLikes`, & `UserNotifications`.
- [x] **Social UI (Frontend):** Optimistic Like button, nested replies, & thread view.
- [x] **User Notification Center:** Notification bell in user Navbar with realtime updates.
- [x] **Email Loop:** Email alert when another user replies to a comment.

### 🛡️ Phase 7: Admin Social Management (Completed)
Goal: Full admin moderation for social interactions & official replies.
- [x] **Admin Dashboard Integration:** Dedicated tab & Thread Sheet UI with post highlight.
- [x] **Moderation:** Delete toxic replies without removing the parent post.
- [x] **Thread View:** Full conversation context (Parent Post + Replies).
- [x] **Official Reply:** Admin reply from Dashboard sends an "Official Response" email to the user.
- [x] **UX Polish:** Hide Chatbot in Dashboard & refine email templates.

### 📝 Phase 8: Dynamic Content Engine (Completed)
Branch: `feat/dynamic-content` | Goal: Migrate static content to PostgreSQL incrementally.

#### A. The Blog Engine (First Priority)
- [x] **DB Schema:** Added `posts` table (Title, Slug, Content, Tags, Published Status).
- [x] **Server Actions:** `src/actions/blog.ts` for Create, Read, Update, Delete.
- [x] **Admin CMS:** `/dashboard/blog` (List) and `/dashboard/blog/new` (Editor).
- [x] **Public Page (List):** `/blog` showing latest published articles.
- [x] **Public Page (Detail):** `/blog/[slug]` full article reader.

#### B. The Profile & About Engine (Second Priority)
- [x] **DB Schema:** Added `profile` and `experience` tables.
- [x] **Server Actions:** `src/actions/profile.ts` for profile updates and Experience CRUD.
- [x] **Admin CMS:** `/dashboard/profile` with profile form and timeline manager.
- [x] **Public Page:** `/about` rendering profile + timeline from PostgreSQL.

#### C. Projects Dynamic Integration (Third Priority)
- [x] **Refactor Frontend:** `src/app/(public)/projects/page.tsx` powered by live DB queries.
- [x] **Data Fetching:** `getPublicProjects()` via `db.query.projects.findMany()`.
- [x] **Final Check:** Project cards, fallback images, and demo/repo links from database.

#### D. Global Search Engine (Fourth Priority)
- [x] **Search Contract:** Standardized `?q=` query parameter on `/blog` and `/projects`.
- [x] **Server Actions:** `ilike`-based keyword search in `src/actions/blog.ts` and `src/actions/projects.ts`.
- [x] **Public UI:** Reusable Search Bar integrated across Blog and Projects.
- [x] **Search UX:** Result count, empty-state, clear filter, and persisted query across pagination.
- [x] **Final Check:** Consistent, shareable, type-safe search experience.

### ✨ Phase 9: Polish & SEO (Completed)
Branch: `feat/polish-seo` | Goal: Finishing touches, SEO, and performance before release.
- [x] **SEO Meta:** Dynamic Metadata API, OpenGraph/Twitter Cards, `sitemap.xml`, `robots.txt`.
- [x] **Loading States:** Skeleton loaders for About/Projects/Blog/Guestbook.
- [x] **Error Handling:** Consistent custom `404` (Not Found) and Global Error (`500`) pages.
- [x] **Mobile Check:** Responsiveness verification across public routes (`390x844` via Playwright).
- [x] **Final Release:** Merged to `main` and deployed to production (`v0.4.0`).

### ✨ Phase 9.5: Showcase, Multi-Semester Projects, Certificates & Email Alerts
Branch: `feat/projects-certificates` | Goal: Curated Home Showcase, multi-semester/multi-repo projects, certificates gallery, Blog ↔ Project relation, and admin email alerts.
- [x] **Master Semesters:** `semesters` table + CRUD in `/dashboard/projects`.
- [x] **Flexible Projects:** Categories (`Kampus`, `Eksperimen`, `Lomba`, `Fork`), multi-semester, multi-period dates, labeled multi-repos, **Edit Project** mode, and URL filters on `/projects`.
- [x] **Certificates & Story Link:** `certificates` table (`Lomba`, `Sertifikasi`, `Penghargaan`), CRUD `/dashboard/certificates`, preview modal on `/about#certificates`, and Blog ↔ Project links (`"Read Story"` ↔ `"Related Project"`).
- [x] **Home Showcase:** Curated Top 3 Featured Projects, Certifications, and Competitions with redirect links.
- [x] **Admin Email Alerts:** Automatic email notifications to `ADMIN_EMAIL` via Resend for new ChatWidget messages and Guestbook entries.

### 🔮 Phase 10: Future Expansion
Goal: AI upgrades, third-party API integrations, internationalization, and automated testing.
- [x] **AI RAG Chatbot:** Gemini Free Tier chatbot grounded in local portfolio data, rate-limiting, automatic reference links, and escalation to Admin Inbox + Email.
- [x] **GitHub Live Widget:** Multi-account realtime GitHub activity (`Avin1731` & `Xte-1412`), 1-year contribution heatmap, recently updated repositories (`owner/repo`), and unified social links.
- [x] **Internationalization (i18n):** Two-language support (**English** default / **Indonesian**) with persistent Navbar toggle and bilingual README.
- [x] **Testing Suite:** Playwright E2E suite integrated in CI with isolated PostgreSQL.

### 🎨 Phase 11: Polish Appearance & Experience (Final Iteration)
Goal: Final visual, typography, motion, responsiveness, and UX/UI audit.
- [ ] **Visual & Typography Polish:** Align visual hierarchy, spacing, contrast, and component consistency.
- [ ] **Interaction & Motion Refinement:** Refine page transitions, micro-interactions, and feedback states (`hover`, `focus`, `empty`, `loading`).
- [ ] **Final Experience Audit:** Accessibility, mobile responsiveness, and performance audit across viewports.

## 🛠️ Tech Stack
* **Framework:** Next.js 16 (App Router)
* **Language:** TypeScript
* **Styling:** Tailwind CSS v4
* **UI Library:** shadcn/ui, Lucide React, Sonner (Toast)
* **Animation:** Framer Motion
* **Database:** PostgreSQL (Neon) + Drizzle ORM
* **Auth:** Auth.js (NextAuth v5)
* **Email & Media:** Resend API + React Email, Cloudinary
* **Testing & CI/CD:** Playwright, Knip, GitHub Actions, Release Please, Renovate
* **Utils:** Date-fns

## 📂 Folder Structure
* `.github/workflows` - CI Quality Gate, Playwright E2E, Lighthouse CI, Semantic PR, Release Please, & Health Check.
* `docs` - Local-only documentation archive & feature specs (gitignored, not tracked in repo).
* `scripts` - Database seeding script for E2E & Lighthouse (`seed-test.ts`).
* `tests/e2e` - Playwright E2E test suite (`auth-and-admin`, `public-routes`, `projects-certificates`, `ai-chatbot`, `github-widget`, `i18n-toggle`).
* `src/app` - Pages, App Router, REST API (`/api/*`), SEO (`sitemap.ts`/`robots.ts`), `error.tsx`, `not-found.tsx`.
* `src/actions` - Server Actions (Backend Logic).
* `src/components/ui` - Shadcn atomic components, skeleton loaders, & status view.
* `src/components/layout` - Navbar, Footer, Sidebar, Language & Theme toggles.
* `src/components/dashboard` - Admin-specific components (Forms, Tables).
* `src/components/emails` - React Email templates.
* `src/components/home` - Landing page sections.
* `src/components/animation` - Reusable motion wrappers.
* `src/lib` - Utilities, DB config, Mail helper (`mail.ts`), i18n (`i18n.ts`), & Site config (`site.ts`).
* `src/db` - Drizzle schema (`schema.ts`).
* `src/proxy.ts` - Route guard for `/dashboard` (Next.js 16 proxy convention).

## 🚀 Getting Started

### 1. Install Dependencies
```bash
pnpm install
# or
npm install
```

### 2. Setup Environment Variables
Create a `.env` file in the root directory and add the following keys:

```bash
# Database (Neon PostgreSQL)
DATABASE_URL="postgresql://neondb_owner:..."

# Auth Secret (Generate random string for encryption)
AUTH_SECRET="your_secret_key_random_string"

# Google OAuth (For Login)
AUTH_GOOGLE_ID="your_google_client_id"
AUTH_GOOGLE_SECRET="your_google_client_secret"

# Admin Access
ADMIN_EMAIL="your_email@gmail.com"

# Email Service (Resend)
RESEND_API_KEY="re_123..."

# Public app URL (Vercel/production or local)
NEXT_PUBLIC_APP_URL="http://localhost:3000"

# Cloudinary (Blog Image Uploads)
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME="your_cloud_name"
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET="your_unsigned_preset"

# AI RAG Chatbot (Gemini Free Tier - Optional)
GEMINI_API_KEY="AIza..."
GEMINI_MODEL="gemini-3.5-flash-lite"
AI_DAILY_QUOTA_LIMIT="250"

# GitHub Live Widget (Optional - GraphQL Heatmap + 5000 req/hr)
GITHUB_USERNAMES="Avin1731,Xte-1412"
GITHUB_TOKEN=""
```

### 3. Database Migration
Push the schema to your Neon database to create tables:

```bash
npx drizzle-kit push
```

### 4. Run Development Server
Start the local server:

```bash
pnpm dev
# or
npm run dev
```
Open http://localhost:3000 with your browser to see the result.
