"use server";

import { revalidatePath } from "next/cache";
import { and, asc, desc, eq, ilike, inArray, or } from "drizzle-orm";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import {
  projectPeriods,
  projectRepos,
  projectSemesters,
  projects,
  semesters,
} from "@/db/schema";
import {
  type ProjectCategory,
  NotFoundError,
  ValidationError,
  computeProjectSortDate,
  isProjectCategory,
  isUuid,
  parseOptionalDate,
  parseRequiredDate,
} from "@/lib/portfolio-validation";

export interface ProjectPeriodInput {
  startDate: string | Date;
  endDate?: string | Date | null;
}

export interface ProjectRepoInput {
  label: string;
  url: string;
}

export interface CreateProjectPayload {
  title: unknown;
  description: unknown;
  category?: unknown;
  imageUrl?: unknown;
  demoUrl?: unknown;
  repoUrl?: unknown;
  techStack?: unknown;
  isFeatured?: unknown;
  featuredOrder?: unknown;
  semesterIds?: unknown;
  periods?: unknown;
  repos?: unknown;
}

function parsePeriods(raw: unknown): Array<{ startDate: Date; endDate: Date | null }> {
  if (!Array.isArray(raw)) return [];
  return raw.map((item, idx) => {
    if (!item || typeof item !== "object") {
      throw new ValidationError(`Invalid period at index ${idx}`);
    }
    const record = item as Record<string, unknown>;
    const startDate = parseRequiredDate(
      record.startDate instanceof Date
        ? record.startDate.toISOString()
        : record.startDate,
      `periods[${idx}].startDate`
    );
    const endDate = parseOptionalDate(
      record.endDate instanceof Date
        ? record.endDate.toISOString()
        : record.endDate,
      `periods[${idx}].endDate`
    );
    if (endDate && endDate.getTime() < startDate.getTime()) {
      throw new ValidationError(
        `periods[${idx}].endDate must be on or after startDate`
      );
    }
    return { startDate, endDate };
  });
}

function parseRepos(raw: unknown): ProjectRepoInput[] {
  if (!Array.isArray(raw)) return [];
  return raw.map((item, idx) => {
    if (!item || typeof item !== "object") {
      throw new ValidationError(`Invalid repo at index ${idx}`);
    }
    const record = item as Record<string, unknown>;
    if (typeof record.label !== "string" || !record.label.trim()) {
      throw new ValidationError(`repos[${idx}].label is required`);
    }
    if (typeof record.url !== "string" || !record.url.trim()) {
      throw new ValidationError(`repos[${idx}].url is required`);
    }
    return { label: record.label.trim(), url: record.url.trim() };
  });
}

export async function createProjectRecord(input: CreateProjectPayload) {
  if (typeof input.title !== "string" || !input.title.trim()) {
    throw new ValidationError("Project title is required");
  }
  if (typeof input.description !== "string" || !input.description.trim()) {
    throw new ValidationError("Project description is required");
  }

  const rawCategory =
    typeof input.category === "string" ? input.category.trim() : "";
  if (rawCategory && !isProjectCategory(rawCategory)) {
    throw new ValidationError("Invalid project category");
  }
  const category: ProjectCategory = rawCategory
    ? (rawCategory as ProjectCategory)
    : "Eksperimen";

  const semesterIds: string[] = Array.isArray(input.semesterIds)
    ? input.semesterIds.map((id) => {
        if (typeof id !== "string" || !isUuid(id)) {
          throw new ValidationError("Invalid semesterId UUID");
        }
        return id;
      })
    : [];

  if (semesterIds.length > 0) {
    const foundSemesters = await db
      .select({ id: semesters.id })
      .from(semesters)
      .where(inArray(semesters.id, semesterIds));
    if (foundSemesters.length !== new Set(semesterIds).size) {
      throw new NotFoundError("One or more referenced semesters were not found");
    }
  }

  const periods = parsePeriods(input.periods);
  const repos = parseRepos(input.repos);
  const fallbackRepo =
    typeof input.repoUrl === "string" && input.repoUrl.trim()
      ? input.repoUrl.trim()
      : null;

  if (repos.length === 0 && fallbackRepo) {
    repos.push({ label: "Repository", url: fallbackRepo });
  }

  const featuredOrder =
    input.featuredOrder !== undefined &&
    input.featuredOrder !== null &&
    input.featuredOrder !== ""
      ? Number(input.featuredOrder)
      : null;

  if (featuredOrder !== null && !Number.isInteger(featuredOrder)) {
    throw new ValidationError("featuredOrder must be an integer");
  }

  const sortDate = computeProjectSortDate(periods, new Date());

  const [created] = await db
    .insert(projects)
    .values({
      title: input.title.trim(),
      description: input.description.trim(),
      category,
      imageUrl:
        typeof input.imageUrl === "string" && input.imageUrl.trim()
          ? input.imageUrl.trim()
          : null,
      demoUrl:
        typeof input.demoUrl === "string" && input.demoUrl.trim()
          ? input.demoUrl.trim()
          : null,
      repoUrl: repos[0]?.url ?? fallbackRepo,
      techStack:
        typeof input.techStack === "string" ? input.techStack.trim() : "",
      isFeatured:
        input.isFeatured === undefined ? true : Boolean(input.isFeatured),
      featuredOrder,
      sortDate,
    })
    .returning();

  await syncProjectRelations(created.id, semesterIds, periods, repos, false);

  revalidatePath("/dashboard/projects");
  revalidatePath("/projects");
  revalidatePath("/");

  return getProjectById(created.id);
}

async function syncProjectRelations(
  projectId: string,
  semesterIds: string[],
  periods: Array<{ startDate: Date; endDate: Date | null }>,
  repos: ProjectRepoInput[],
  replaceExisting: boolean
) {
  if (replaceExisting) {
    await db
      .delete(projectSemesters)
      .where(eq(projectSemesters.projectId, projectId));
    await db
      .delete(projectPeriods)
      .where(eq(projectPeriods.projectId, projectId));
    await db.delete(projectRepos).where(eq(projectRepos.projectId, projectId));
  }

  if (semesterIds.length > 0) {
    await db.insert(projectSemesters).values(
      Array.from(new Set(semesterIds)).map((semesterId) => ({
        projectId,
        semesterId,
      }))
    );
  }

  if (periods.length > 0) {
    await db.insert(projectPeriods).values(
      periods.map((period, idx) => ({
        projectId,
        startDate: period.startDate,
        endDate: period.endDate,
        sortOrder: idx,
      }))
    );
  }

  if (repos.length > 0) {
    await db.insert(projectRepos).values(
      repos.map((repo, idx) => ({
        projectId,
        label: repo.label,
        url: repo.url,
        sortOrder: idx,
      }))
    );
  }
}

function parseProjectFormData(formData: FormData): CreateProjectPayload {
  const parseJsonField = (name: string) => {
    const raw = formData.get(name);
    if (typeof raw !== "string" || !raw.trim()) return undefined;
    try {
      return JSON.parse(raw);
    } catch {
      throw new ValidationError(`Invalid JSON in ${name}`);
    }
  };

  const semesterIdsRaw = formData.getAll("semesterIds").filter(Boolean);
  const semesterIdsFromJson = parseJsonField("semesterIdsJson");

  return {
    title: formData.get("title"),
    description: formData.get("description"),
    category: formData.get("category") || "Eksperimen",
    imageUrl: formData.get("imageUrl"),
    demoUrl: formData.get("demoUrl"),
    repoUrl: formData.get("repoUrl"),
    techStack: formData.get("techStack") || "",
    isFeatured: formData.has("isFeatured")
      ? formData.get("isFeatured") === "on" ||
        formData.get("isFeatured") === "true"
      : true,
    featuredOrder: formData.get("featuredOrder"),
    semesterIds: Array.isArray(semesterIdsFromJson)
      ? semesterIdsFromJson
      : semesterIdsRaw,
    periods: parseJsonField("periodsJson"),
    repos: parseJsonField("reposJson"),
  };
}

export async function createProject(formData: FormData) {
  const session = await auth();
  if (session?.user?.role !== "admin") {
    throw new Error("Unauthorized: Admin access required.");
  }

  await createProjectRecord(parseProjectFormData(formData));
}

export async function updateProjectRecord(
  id: string,
  input: CreateProjectPayload
) {
  const existing = await db.query.projects.findFirst({
    where: eq(projects.id, id),
    columns: { id: true, createdAt: true },
  });
  if (!existing) {
    throw new NotFoundError("Project not found");
  }

  if (typeof input.title !== "string" || !input.title.trim()) {
    throw new ValidationError("Project title is required");
  }
  if (typeof input.description !== "string" || !input.description.trim()) {
    throw new ValidationError("Project description is required");
  }

  const rawCategory =
    typeof input.category === "string" ? input.category.trim() : "";
  if (rawCategory && !isProjectCategory(rawCategory)) {
    throw new ValidationError("Invalid project category");
  }
  const category: ProjectCategory = rawCategory
    ? (rawCategory as ProjectCategory)
    : "Eksperimen";

  const semesterIds: string[] = Array.isArray(input.semesterIds)
    ? input.semesterIds.map((semId) => {
        if (typeof semId !== "string" || !isUuid(semId)) {
          throw new ValidationError("Invalid semesterId UUID");
        }
        return semId;
      })
    : [];

  if (semesterIds.length > 0) {
    const foundSemesters = await db
      .select({ id: semesters.id })
      .from(semesters)
      .where(inArray(semesters.id, semesterIds));
    if (foundSemesters.length !== new Set(semesterIds).size) {
      throw new NotFoundError("One or more referenced semesters were not found");
    }
  }

  const periods = parsePeriods(input.periods);
  const repos = parseRepos(input.repos);
  const fallbackRepo =
    typeof input.repoUrl === "string" && input.repoUrl.trim()
      ? input.repoUrl.trim()
      : null;

  if (repos.length === 0 && fallbackRepo) {
    repos.push({ label: "Repository", url: fallbackRepo });
  }

  const featuredOrder =
    input.featuredOrder !== undefined &&
    input.featuredOrder !== null &&
    input.featuredOrder !== ""
      ? Number(input.featuredOrder)
      : null;

  if (featuredOrder !== null && !Number.isInteger(featuredOrder)) {
    throw new ValidationError("featuredOrder must be an integer");
  }

  const sortDate = computeProjectSortDate(
    periods,
    existing.createdAt ?? new Date()
  );

  await db
    .update(projects)
    .set({
      title: input.title.trim(),
      description: input.description.trim(),
      category,
      imageUrl:
        typeof input.imageUrl === "string" && input.imageUrl.trim()
          ? input.imageUrl.trim()
          : null,
      demoUrl:
        typeof input.demoUrl === "string" && input.demoUrl.trim()
          ? input.demoUrl.trim()
          : null,
      repoUrl: repos[0]?.url ?? fallbackRepo,
      techStack:
        typeof input.techStack === "string" ? input.techStack.trim() : "",
      isFeatured:
        input.isFeatured === undefined ? true : Boolean(input.isFeatured),
      featuredOrder,
      sortDate,
    })
    .where(eq(projects.id, id));

  await syncProjectRelations(id, semesterIds, periods, repos, true);

  revalidatePath("/dashboard/projects");
  revalidatePath("/projects");
  revalidatePath("/");

  return getProjectById(id);
}

export async function updateProject(id: string, formData: FormData) {
  const session = await auth();
  if (session?.user?.role !== "admin") {
    throw new Error("Unauthorized: Admin access required.");
  }

  await updateProjectRecord(id, parseProjectFormData(formData));
}

export async function deleteProject(id: string) {
  const session = await auth();
  if (session?.user?.role !== "admin") {
    throw new Error("Unauthorized: Admin access required.");
  }

  await db.delete(projects).where(eq(projects.id, id));
  revalidatePath("/dashboard/projects");
  revalidatePath("/projects");
  revalidatePath("/");
}

export interface PublicProjectFilterOptions {
  category?: ProjectCategory;
  semester?: number;
  q?: string;
  featuredOnly?: boolean;
  limit?: number;
}

function normalizeProjectRow(
  row: Awaited<ReturnType<typeof queryProjectsWithRelations>>[number]
) {
  const resolvedSemesters = row.projectSemesters
    .map((ps) => ps.semester)
    .sort((a, b) => a.number - b.number);

  const resolvedRepos =
    row.repos.length > 0
      ? row.repos.map((r) => ({ label: r.label, url: r.url }))
      : row.repoUrl
        ? [{ label: "Repository", url: row.repoUrl }]
        : [];

  const relatedPosts = row.posts
    .filter((p) => p.isPublished)
    .map((p) => ({ slug: p.slug, title: p.title }));

  return {
    id: row.id,
    title: row.title,
    description: row.description,
    category: row.category,
    imageUrl: row.imageUrl,
    demoUrl: row.demoUrl,
    repoUrl: row.repoUrl,
    techStack: row.techStack,
    isFeatured: Boolean(row.isFeatured),
    featuredOrder: row.featuredOrder,
    sortDate: row.sortDate,
    createdAt: row.createdAt,
    semesters: resolvedSemesters,
    periods: row.periods.map((p) => ({
      startDate: p.startDate,
      endDate: p.endDate,
    })),
    repos: resolvedRepos,
    relatedPosts,
  };
}

async function queryProjectsWithRelations(options: PublicProjectFilterOptions) {
  const normalizedQuery = options.q?.trim();

  return db.query.projects.findMany({
    where: (table) => {
      const conditions = [];
      if (options.category) {
        conditions.push(eq(table.category, options.category));
      }
      if (options.featuredOnly) {
        conditions.push(eq(table.isFeatured, true));
      }
      if (normalizedQuery) {
        conditions.push(
          or(
            ilike(table.title, `%${normalizedQuery}%`),
            ilike(table.description, `%${normalizedQuery}%`),
            ilike(table.techStack, `%${normalizedQuery}%`)
          )
        );
      }
      return conditions.length > 0 ? and(...conditions) : undefined;
    },
    with: {
      projectSemesters: {
        with: {
          semester: true,
        },
      },
      periods: {
        orderBy: [asc(projectPeriods.sortOrder), asc(projectPeriods.startDate)],
      },
      repos: {
        orderBy: [asc(projectRepos.sortOrder)],
      },
      posts: {
        columns: { slug: true, title: true, isPublished: true },
      },
    },
    orderBy: options.featuredOnly
      ? [asc(projects.featuredOrder), desc(projects.sortDate)]
      : [desc(projects.sortDate), desc(projects.createdAt)],
  });
}

export async function getProjectById(id: string) {
  const row = await db.query.projects.findFirst({
    where: eq(projects.id, id),
    with: {
      projectSemesters: { with: { semester: true } },
      periods: {
        orderBy: [asc(projectPeriods.sortOrder), asc(projectPeriods.startDate)],
      },
      repos: { orderBy: [asc(projectRepos.sortOrder)] },
      posts: { columns: { slug: true, title: true, isPublished: true } },
    },
  });
  return row ? normalizeProjectRow(row) : null;
}

export async function getPublicProjects(
  input?: string | PublicProjectFilterOptions
) {
  const options: PublicProjectFilterOptions =
    typeof input === "string" ? { q: input } : input ?? {};

  const rows = await queryProjectsWithRelations(options);
  let normalized = rows.map(normalizeProjectRow);

  if (options.semester !== undefined) {
    normalized = normalized.filter((project) =>
      project.semesters.some((sem) => sem.number === options.semester)
    );
  }

  if (options.limit !== undefined) {
    normalized = normalized.slice(0, options.limit);
  }

  return normalized;
}
