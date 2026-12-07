import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "../src/db/schema";

if (process.env.USE_LOCAL_PG !== "1" || process.env.VERCEL || process.env.VERCEL_ENV) {
  throw new Error(
    "Refusing to run test seed outside local Postgres test environment (USE_LOCAL_PG=1)."
  );
}

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("DATABASE_URL is required for test seeding.");
}

async function seedTestDatabase() {
  const pool = new Pool({ connectionString });
  const db = drizzle(pool, { schema });

  try {
    // Clear tables in safe dependency order so seeding is idempotent
    await db.delete(schema.certificates);
    await db.delete(schema.postLikes);
    await db.delete(schema.posts);
    await db.delete(schema.projectRepos);
    await db.delete(schema.projectPeriods);
    await db.delete(schema.projectSemesters);
    await db.delete(schema.semesters);
    await db.delete(schema.guestbookReplyLikes);
    await db.delete(schema.guestbookLikes);
    await db.delete(schema.guestbookReplies);
    await db.delete(schema.guestbook);
    await db.delete(schema.notifications);
    await db.delete(schema.aiChatUsage);
    await db.delete(schema.messages);
    await db.delete(schema.visitors);
    await db.delete(schema.experience);
    await db.delete(schema.profile);
    await db.delete(schema.projects);
    await db.delete(schema.techStack);
    await db.delete(schema.users);

    const [adminUser, visitorUser] = await db
      .insert(schema.users)
      .values([
        {
          id: "e2e-admin-id",
          name: "E2E Admin",
          email: process.env.ADMIN_EMAIL || "admin@example.com",
          role: "admin",
        },
        {
          id: "e2e-user-id",
          name: "E2E Visitor",
          email: "visitor@example.com",
          role: "user",
        },
      ])
      .returning();

    const [seededProfile] = await db
      .insert(schema.profile)
      .values({
        fullName: "Avin E2E",
        headline: "Fullstack Developer & Automation Tester",
        bio: "Building reliable Next.js applications with automated testing.",
        location: "Indonesia",
        cvUrl: "https://example.com/cv.pdf",
      })
      .returning();

    await db.insert(schema.experience).values({
      profileId: seededProfile.id,
      company: "A-1412 Labs",
      role: "Lead Fullstack Engineer",
      description: "Architected dynamic portfolio system and CI/CD pipelines.",
      startDate: new Date("2025-01-01"),
      isCurrent: true,
      sortOrder: 1,
    });

    await db.insert(schema.techStack).values([
      { name: "Next.js", category: "Frontend", iconName: "nextjs" },
      { name: "TypeScript", category: "Language", iconName: "typescript" },
    ]);

    const [sem3, sem4] = await db
      .insert(schema.semesters)
      .values([
        {
          number: 3,
          label: "Semester 3",
          startDate: new Date("2025-09-01"),
          endDate: new Date("2026-01-31"),
        },
        {
          number: 4,
          label: "Semester 4",
          startDate: new Date("2026-02-01"),
          endDate: new Date("2026-06-30"),
        },
      ])
      .returning();

    const [portfolioProject, , padProject, civicProject] = await db
      .insert(schema.projects)
      .values([
        {
          title: "A-1412 Automated Portfolio",
          description: "Dynamic portfolio built with Next.js, Drizzle, and Playwright.",
          category: "Eksperimen",
          demoUrl: "https://example.com/demo",
          repoUrl: "https://github.com/Avin1731/XtePort.nx-1412",
          techStack: "Next.js, TypeScript, Drizzle",
          isFeatured: true,
          featuredOrder: 1,
          sortDate: new Date("2026-11-01"),
        },
        {
          title: "CLI Starter Kit",
          description: "Reusable CLI helper for automated workflows.",
          category: "Eksperimen",
          repoUrl: "https://github.com/Avin1731/cli-kit",
          techStack: "Node.js, TypeScript",
          isFeatured: false,
          sortDate: new Date("2025-05-01"),
        },
        {
          title: "PAD Multi-Semester Platform",
          description: "Campus web & mobile platform built across Semester 3 and 4.",
          category: "Kampus",
          demoUrl: "https://example.com/pad",
          techStack: "Next.js, Kotlin, PostgreSQL",
          isFeatured: true,
          featuredOrder: 2,
          sortDate: new Date("2026-06-20"),
        },
        {
          title: "Hackathon AI Civic",
          description: "Competition prototype for civic issue reporting.",
          category: "Lomba",
          demoUrl: "https://example.com/civic",
          techStack: "Next.js, TypeScript, Gemini",
          isFeatured: true,
          featuredOrder: 3,
          sortDate: new Date("2026-08-15"),
        },
      ])
      .returning();

    await db.insert(schema.projectSemesters).values([
      { projectId: padProject.id, semesterId: sem3.id },
      { projectId: padProject.id, semesterId: sem4.id },
    ]);

    await db.insert(schema.projectPeriods).values([
      {
        projectId: padProject.id,
        startDate: new Date("2025-09-01"),
        endDate: new Date("2026-01-31"),
        sortOrder: 0,
      },
      {
        projectId: padProject.id,
        startDate: new Date("2026-02-01"),
        endDate: new Date("2026-06-20"),
        sortOrder: 1,
      },
      {
        projectId: civicProject.id,
        startDate: new Date("2026-06-01"),
        endDate: new Date("2026-08-15"),
        sortOrder: 0,
      },
    ]);

    await db.insert(schema.projectRepos).values([
      {
        projectId: portfolioProject.id,
        label: "Fullstack App",
        url: "https://github.com/Avin1731/XtePort.nx-1412",
        sortOrder: 0,
      },
      {
        projectId: padProject.id,
        label: "FE Web",
        url: "https://github.com/Avin1731/pad-web",
        sortOrder: 0,
      },
      {
        projectId: padProject.id,
        label: "BE API",
        url: "https://github.com/Avin1731/pad-api",
        sortOrder: 1,
      },
    ]);

    const [gfmPost] = await db
      .insert(schema.posts)
      .values([
        {
          title: "Automated CI & GFM Tables Guide",
          slug: "automated-ci-gfm-tables",
          excerpt: "Testing markdown table rendering and search indexing in E2E.",
          content: [
            "## Overview",
            "",
            "This post verifies **GitHub Flavored Markdown** table rendering.",
            "",
            "| Check | Status |",
            "| :--- | :--- |",
            "| TypeScript | Passing |",
            "| Playwright E2E | Active |",
          ].join("\n"),
          images: [],
          tags: "DevOps, Playwright",
          projectId: civicProject.id,
          isPublished: true,
        },
        {
          title: "Second Sample Post",
          slug: "second-sample-post",
          excerpt: "Used to verify tag filtering and search queries.",
          content: "## Details\n\nSecond article body for filter validation.",
          images: [],
          tags: "Next.js",
          isPublished: true,
        },
      ])
      .returning();

    await db.insert(schema.certificates).values([
      {
        title: "Juara 1 Civic Tech Hackathon",
        issuer: "Civic Innovation ID",
        category: "Lomba",
        issuedAt: new Date("2026-08-20"),
        imageUrl: "/images/logo.jpg",
        credentialUrl: "https://example.com/cert-hackathon",
        isFeatured: true,
        featuredOrder: 1,
        projectId: civicProject.id,
        postId: gfmPost.id,
      },
      {
        title: "Cloud Practitioner Certification",
        issuer: "Cloud Academy",
        category: "Sertifikasi",
        issuedAt: new Date("2026-04-10"),
        imageUrl: "/images/logo.jpg",
        credentialUrl: "https://example.com/cert-cloud",
        isFeatured: true,
        featuredOrder: 1,
      },
    ]);

    await db.insert(schema.guestbook).values({
      userId: visitorUser.id,
      message: "Hello from E2E seed data!",
      topic: "General",
      isRead: false,
    });

    console.log(
      `Seeded E2E test data (admin=${adminUser.email}, visitor=${visitorUser.email})`
    );
  } finally {
    await pool.end();
  }
}

seedTestDatabase().catch((err) => {
  console.error("Failed to seed E2E database:", err);
  process.exit(1);
});
