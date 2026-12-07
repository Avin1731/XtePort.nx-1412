"use server";

import { revalidatePath } from "next/cache";
import { asc, desc, eq } from "drizzle-orm";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { certificates, posts, projects } from "@/db/schema";
import {
  type CertificateCategory,
  NotFoundError,
  ValidationError,
  isCertificateCategory,
  isUuid,
  parseRequiredDate,
} from "@/lib/portfolio-validation";

async function ensureAdminSession() {
  const session = await auth();
  if (session?.user?.role !== "admin") {
    throw new Error("Unauthorized: Admin access required.");
  }
}

export interface CertificateFilterOptions {
  category?: CertificateCategory;
  featuredOnly?: boolean;
  limit?: number;
}

export async function getCertificates(options: CertificateFilterOptions = {}) {
  const rows = await db.query.certificates.findMany({
    where: (table, { and: andOp, eq: eqOp }) => {
      const conditions = [];
      if (options.category) {
        conditions.push(eqOp(table.category, options.category));
      }
      if (options.featuredOnly) {
        conditions.push(eqOp(table.isFeatured, true));
      }
      return conditions.length > 0 ? andOp(...conditions) : undefined;
    },
    with: {
      project: {
        columns: { id: true, title: true },
      },
      post: {
        columns: { id: true, slug: true, title: true },
      },
    },
    orderBy: options.featuredOnly
      ? [asc(certificates.featuredOrder), desc(certificates.issuedAt)]
      : [desc(certificates.issuedAt), desc(certificates.createdAt)],
    ...(options.limit ? { limit: options.limit } : {}),
  });

  return rows;
}

export async function createCertificateRecord(input: {
  title: unknown;
  issuer: unknown;
  category: unknown;
  issuedAt: unknown;
  imageUrl?: unknown;
  credentialUrl?: unknown;
  isFeatured?: unknown;
  featuredOrder?: unknown;
  projectId?: unknown;
  postId?: unknown;
}) {
  if (typeof input.title !== "string" || !input.title.trim()) {
    throw new ValidationError("Certificate title is required");
  }
  if (typeof input.issuer !== "string" || !input.issuer.trim()) {
    throw new ValidationError("Certificate issuer is required");
  }
  if (
    typeof input.category !== "string" ||
    !isCertificateCategory(input.category)
  ) {
    throw new ValidationError("Invalid certificate category");
  }

  const issuedAt = parseRequiredDate(input.issuedAt, "issuedAt");

  const projectId =
    typeof input.projectId === "string" && input.projectId.trim()
      ? input.projectId.trim()
      : null;

  if (projectId) {
    const project = await db.query.projects.findFirst({
      where: eq(projects.id, projectId),
      columns: { id: true },
    });
    if (!project) {
      throw new NotFoundError("Referenced project not found");
    }
  }

  const postId =
    typeof input.postId === "string" && input.postId.trim()
      ? input.postId.trim()
      : null;

  if (postId) {
    if (!isUuid(postId)) {
      throw new ValidationError("Invalid postId UUID");
    }
    const post = await db.query.posts.findFirst({
      where: eq(posts.id, postId),
      columns: { id: true },
    });
    if (!post) {
      throw new NotFoundError("Referenced post not found");
    }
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

  const [created] = await db
    .insert(certificates)
    .values({
      title: input.title.trim(),
      issuer: input.issuer.trim(),
      category: input.category,
      issuedAt,
      imageUrl:
        typeof input.imageUrl === "string" && input.imageUrl.trim()
          ? input.imageUrl.trim()
          : null,
      credentialUrl:
        typeof input.credentialUrl === "string" && input.credentialUrl.trim()
          ? input.credentialUrl.trim()
          : null,
      isFeatured: Boolean(input.isFeatured),
      featuredOrder,
      projectId,
      postId,
    })
    .returning();

  revalidatePath("/dashboard/certificates");
  revalidatePath("/about");
  revalidatePath("/");
  return created;
}

export async function createCertificateAction(formData: FormData) {
  await ensureAdminSession();
  return createCertificateRecord({
    title: formData.get("title"),
    issuer: formData.get("issuer"),
    category: formData.get("category"),
    issuedAt: formData.get("issuedAt"),
    imageUrl: formData.get("imageUrl"),
    credentialUrl: formData.get("credentialUrl"),
    isFeatured: formData.get("isFeatured") === "on" || formData.get("isFeatured") === "true",
    featuredOrder: formData.get("featuredOrder"),
    projectId: formData.get("projectId"),
    postId: formData.get("postId"),
  });
}

export async function deleteCertificateRecord(id: string) {
  if (!isUuid(id)) {
    throw new ValidationError("Invalid certificate UUID");
  }

  const [deleted] = await db
    .delete(certificates)
    .where(eq(certificates.id, id))
    .returning({ id: certificates.id });

  if (!deleted) {
    throw new NotFoundError("Certificate not found");
  }

  revalidatePath("/dashboard/certificates");
  revalidatePath("/about");
  revalidatePath("/");
  return { success: true };
}

export async function deleteCertificateAction(id: string): Promise<void> {
  await ensureAdminSession();
  await deleteCertificateRecord(id);
}
