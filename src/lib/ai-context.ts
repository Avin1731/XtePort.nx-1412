import { asc, desc, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import {
  certificates,
  experience,
  posts,
  projects,
  techStack,
} from "@/db/schema";

export interface PortfolioRagContext {
  summaryText: string;
  validHrefs: Set<string>;
}

const CACHE_TTL_MS = 5 * 60 * 1000;
let cachedContext: { value: PortfolioRagContext; expiresAt: number } | null =
  null;

function fmtMonthYear(date: Date | null | undefined): string {
  if (!date) return "Present";
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
}

export async function getPortfolioRagContext(): Promise<PortfolioRagContext> {
  const now = Date.now();
  if (cachedContext && cachedContext.expiresAt > now) {
    return cachedContext.value;
  }

  const [
    profileRow,
    experiences,
    techRows,
    projectRows,
    certRows,
    publishedPosts,
  ] = await Promise.all([
    db.query.profile.findFirst(),
    db.select().from(experience).orderBy(asc(experience.sortOrder)),
    db.select().from(techStack).orderBy(asc(techStack.name)),
    db.query.projects.findMany({
      with: {
        projectSemesters: { with: { semester: true } },
        periods: true,
        repos: true,
      },
      orderBy: [desc(projects.sortDate), desc(projects.createdAt)],
    }),
    db
      .select()
      .from(certificates)
      .orderBy(desc(certificates.issuedAt)),
    db
      .select({
        id: posts.id,
        title: posts.title,
        slug: posts.slug,
        excerpt: posts.excerpt,
        tags: posts.tags,
        projectId: posts.projectId,
      })
      .from(posts)
      .where(eq(posts.isPublished, true))
      .orderBy(desc(posts.createdAt)),
  ]);

  const validHrefs = new Set<string>([
    "/",
    "/about",
    "/about#certificates",
    "/projects",
    "/projects?category=Kampus",
    "/projects?category=Eksperimen",
    "/projects?category=Lomba",
    "/projects?category=Fork",
    "/blog",
    "/guestbook",
  ]);

  const lines: string[] = [];

  lines.push("## PROFILE");
  if (profileRow) {
    lines.push(
      `Name: ${profileRow.fullName || "Avin"} | Headline: ${profileRow.headline || "Fullstack Developer"} | Location: ${profileRow.location || "Indonesia"}`
    );
    if (profileRow.bio) lines.push(`Bio: ${profileRow.bio.slice(0, 600)}`);
    if (profileRow.cvUrl) lines.push(`CV: ${profileRow.cvUrl}`);
  } else {
    lines.push("Name: Avin | Role: Fullstack Developer (Next.js, TypeScript, PostgreSQL, Kotlin)");
  }

  if (experiences.length > 0) {
    lines.push("\n## EXPERIENCE");
    for (const exp of experiences.slice(0, 10)) {
      lines.push(
        `- ${exp.role} at ${exp.company} (${fmtMonthYear(exp.startDate)} - ${exp.isCurrent ? "Present" : fmtMonthYear(exp.endDate)}): ${(exp.description || "").slice(0, 200)}`
      );
    }
  }

  if (techRows.length > 0) {
    lines.push("\n## TECH STACK");
    lines.push(
      techRows
        .map((t) => (t.category ? `${t.name} (${t.category})` : t.name))
        .join(", ")
    );
  }

  if (projectRows.length > 0) {
    lines.push("\n## PROJECTS");
    for (const proj of projectRows.slice(0, 25)) {
      const sems = proj.projectSemesters
        .map((ps) => ps.semester.label)
        .join(", ");
      const periods = proj.periods
        .map((p) => `${fmtMonthYear(p.startDate)}-${fmtMonthYear(p.endDate)}`)
        .join("; ");
      const repos = proj.repos.map((r) => `${r.label}: ${r.url}`).join(", ");
      const relatedStories = publishedPosts
        .filter((post) => post.projectId === proj.id)
        .map((post) => `/blog/${post.slug}`);

      lines.push(
        `- [${proj.category}] ${proj.title}${proj.isFeatured ? " (Featured)" : ""}: ${proj.description.slice(0, 220)} | Tech: ${proj.techStack || "-"}${sems ? ` | Semesters: ${sems}` : ""}${periods ? ` | Periods: ${periods}` : ""}${repos ? ` | Repos: ${repos}` : ""}${proj.demoUrl ? ` | Demo: ${proj.demoUrl}` : ""}${relatedStories.length ? ` | Blog: ${relatedStories.join(", ")}` : ""}`
      );
    }
  }

  if (certRows.length > 0) {
    lines.push("\n## CERTIFICATES & COMPETITIONS");
    for (const cert of certRows.slice(0, 20)) {
      lines.push(
        `- [${cert.category}] ${cert.title} by ${cert.issuer} (${fmtMonthYear(cert.issuedAt)}) -> /about#certificates`
      );
    }
  }

  if (publishedPosts.length > 0) {
    lines.push("\n## BLOG POSTS");
    for (const post of publishedPosts.slice(0, 20)) {
      const href = `/blog/${post.slug}`;
      validHrefs.add(href);
      lines.push(
        `- ${post.title} (${href}) | Tags: ${post.tags || "-"} | Summary: ${post.excerpt.slice(0, 180)}`
      );
    }
  }

  const value: PortfolioRagContext = {
    summaryText: lines.join("\n"),
    validHrefs,
  };

  cachedContext = { value, expiresAt: now + CACHE_TTL_MS };
  return value;
}
