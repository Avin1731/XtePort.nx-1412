<p align="center">
  <img src="public/logo-a1412-exact-dark.svg" alt="A-1412.dev Logo" width="420" />
</p>

# A-1412.dev (XtePort.nx-1412)

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Neon-4169E1?logo=postgresql&logoColor=white)](https://neon.tech/)
[![Drizzle ORM](https://img.shields.io/badge/Drizzle-ORM-C5F74F?logo=drizzle&logoColor=black)](https://orm.drizzle.team/)
[![Auth.js](https://img.shields.io/badge/Auth.js-v5-7C3AED)](https://authjs.dev/)
[![Playwright](https://img.shields.io/badge/Playwright-E2E-2EAD33?logo=playwright&logoColor=white)](https://playwright.dev/)

> **Language:** **English** | [Bahasa Indonesia](./README.id.md)  
> **Production:** [avin1731.xteonlyone.my.id](https://avin1731.xteonlyone.my.id)  
> **Author:** HC. Avin Paliling ([Avin1731](https://github.com/Avin1731) / [Xte-1412](https://github.com/Xte-1412))

---

## Overview

**A-1412.dev** (`XtePort.nx-1412`) is a full-stack interactive portfolio, engineering blog, and community platform built with Next.js 16 (App Router), PostgreSQL (Neon), Drizzle ORM, and Tailwind CSS v4. It serves both as a public showcase of software projects, certifications, and technical writing, and as a self-managed CMS with automated email workflows, live multi-account GitHub telemetry, an AI portfolio assistant, and bilingual English/Indonesian support.

---

## Interface Preview

<p align="center">
  <img src="public/screenshots/hero-preview.jpg" alt="A-1412.dev Hero and Navigation Preview" width="840" />
</p>

*Landing page featuring theme-aware branding, unified social links, EN/ID language toggle, dark/light theme switcher, and the floating AI portfolio assistant.*

---

## Core Capabilities

| Module | Description |
| :--- | :--- |
| **Public Portfolio & Showcase** | Curated home showcase, dynamic `/about` profile & work timeline, `/projects` with multi-semester/category/keyword filtering, `/about#certificates` modal gallery, and cross-linked Blog <-> Project stories. |
| **Multi-Account GitHub Live Widget** | Real-time (`no-store`) feed aggregating primary (`Avin1731`) and secondary (`Xte-1412`) accounts via GitHub GraphQL + REST fallback, 53-week contribution heatmaps, commit/PR-attributed repositories in `owner/repo` format, and language badges with standard color indicators. |
| **AI RAG Portfolio Assistant** | Floating chat widget powered by Gemini (`gemini-3.5-flash-lite`), grounded in live portfolio context with automatic internal route references, daily quota/rate-limit protection, and direct escalation to Admin Inbox + Resend email alerts. |
| **Community Guestbook Forum** | Authenticated public discussion board with topic filtering, optimistic likes, nested threaded replies, user notification center, and admin official response emails. |
| **Bilingual Experience (EN/ID)** | English default with persistent cookie-backed (`a1412-locale`) EN/ID toggle in the header, covering UI copy, non-technical category tags, and cached dynamic content translation across projects, blog posts, profile details, and guestbook threads. |
| **Admin CMS & Analytics** | Protected `/dashboard` for managing Projects, Semesters, Certificates, Blog posts (with Cloudinary uploads), Profile/Experience, Inbox/Guestbook moderation, and visitor tracking logs. |
| **CI Quality Gates** | Automated TypeScript, ESLint, Knip dead-code analysis, Next.js production build, Playwright E2E suite against isolated PostgreSQL, Lighthouse CI, and Release Please. |

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework & Language** | Next.js 16 (App Router), React 19, TypeScript |
| **Styling & UI** | Tailwind CSS v4, shadcn/ui, Lucide Icons, Framer Motion, Sonner |
| **Database & ORM** | Neon Serverless PostgreSQL, Drizzle ORM |
| **Authentication** | Auth.js v5 (Google OAuth) |
| **AI, Email & Media** | Gemini API (`gemini-3.5-flash-lite`), Resend + React Email, Cloudinary |
| **Testing & Automation** | Playwright, Knip, GitHub Actions, Release Please, Renovate |

---

## Folder Structure

* `.github/workflows` - CI quality gate, Playwright E2E, Lighthouse CI, Semantic PR, Release Please, and health check workflows.
* `scripts` - Database seeding script for E2E and Lighthouse (`seed-test.ts`).
* `tests/e2e` - Playwright E2E test suite (`auth-and-admin`, `public-routes`, `projects-certificates`, `ai-chatbot`, `github-widget`, `i18n-toggle`).
* `src/app` - App Router pages (`(public)` and `dashboard`), REST API endpoints (`/api/*`), SEO (`sitemap.ts`, `robots.ts`), `error.tsx`, and `not-found.tsx`.
* `src/actions` - Server Actions for projects, semesters, certificates, blog, profile, and moderation.
* `src/components` - UI primitives (`ui`), layout (`Navbar`, `Footer`, `LanguageToggle`, `ThemeToggle`), home sections, about/GitHub widgets, chat widget, and React Email templates.
* `src/lib` - Database client, i18n dictionary & server cookie helper, Gemini RAG & translation helpers, GitHub API aggregator, mail helper, and validation schemas.
* `src/db` - Drizzle ORM schema definitions (`schema.ts`).
* `src/proxy.ts` - Route protection proxy for `/dashboard` (Next.js 16 convention).
* `public` - Brand SVGs, favicons, and interface screenshots.
* `docs` - Local-only documentation archive and feature specs (gitignored, not tracked in the repository).

---

## Getting Started

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` and fill in your credentials:

```bash
# Database (Neon PostgreSQL)
DATABASE_URL="postgresql://neondb_owner:..."

# Auth.js v5 (Google OAuth)
AUTH_SECRET="your_secret_key_random_string"
AUTH_GOOGLE_ID="your_google_client_id"
AUTH_GOOGLE_SECRET="your_google_client_secret"

# Admin Access & Public App URL
ADMIN_EMAIL="your_email@gmail.com"
NEXT_PUBLIC_APP_URL="http://localhost:3000"

# Email Service (Resend)
RESEND_API_KEY="re_123..."

# Cloudinary (Blog & Project Media)
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME="your_cloud_name"
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET="your_unsigned_preset"

# AI RAG Chatbot & Dynamic Translation (Optional - Gemini)
GEMINI_API_KEY="AIza..."
GEMINI_MODEL="gemini-3.5-flash-lite"
AI_DAILY_QUOTA_LIMIT="250"

# GitHub Live Widget (Optional - GraphQL Heatmap + 5,000 req/hr)
GITHUB_USERNAMES="Avin1731,Xte-1412"
GITHUB_TOKEN=""
```

### 3. Push Database Schema

```bash
npx drizzle-kit push
```

### 4. Run Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Run Verification Checks

```bash
pnpm exec tsc --noEmit
pnpm lint
pnpm knip
pnpm build
pnpm test:e2e
```

---

## Potential Future Updates

Planned next iteration focused on visual craft and user experience refinement:

1. **Visual and Typography Polish**
   Align typographic hierarchy, spacing rhythm, color contrast, and card density consistently across public and admin views.
2. **Interaction and Motion Refinement**
   Refine page transitions, micro-interactions, and feedback states (`hover`, `focus`, `empty`, and `loading` skeletons).
3. **Final Experience Audit**
   Comprehensive accessibility (`a11y`), mobile responsiveness (`390x844`), and Lighthouse performance audit before the `v1.0` milestone.
