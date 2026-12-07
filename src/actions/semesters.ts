"use server";

import { revalidatePath } from "next/cache";
import { asc, eq } from "drizzle-orm";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { semesters } from "@/db/schema";
import {
  ConflictError,
  NotFoundError,
  ValidationError,
  isUuid,
  parseRequiredDate,
} from "@/lib/portfolio-validation";

async function ensureAdminSession() {
  const session = await auth();
  if (session?.user?.role !== "admin") {
    throw new Error("Unauthorized: Admin access required.");
  }
}

export async function getSemesters() {
  return db.select().from(semesters).orderBy(asc(semesters.number));
}

export async function createSemesterRecord(input: {
  number: unknown;
  label: unknown;
  startDate: unknown;
  endDate: unknown;
}) {
  const num = Number(input.number);
  if (!Number.isInteger(num) || num < 1) {
    throw new ValidationError("Semester number must be an integer >= 1");
  }

  if (typeof input.label !== "string" || !input.label.trim()) {
    throw new ValidationError("Semester label is required");
  }

  const startDate = parseRequiredDate(input.startDate, "startDate");
  const endDate = parseRequiredDate(input.endDate, "endDate");
  if (endDate.getTime() < startDate.getTime()) {
    throw new ValidationError("endDate must be on or after startDate");
  }

  const existing = await db.query.semesters.findFirst({
    where: eq(semesters.number, num),
  });
  if (existing) {
    throw new ConflictError(`Semester ${num} already exists`);
  }

  const [created] = await db
    .insert(semesters)
    .values({
      number: num,
      label: input.label.trim(),
      startDate,
      endDate,
    })
    .returning();

  revalidatePath("/dashboard/projects");
  revalidatePath("/projects");
  return created;
}

export async function createSemesterAction(formData: FormData) {
  await ensureAdminSession();
  await createSemesterRecord({
    number: formData.get("number"),
    label: formData.get("label"),
    startDate: formData.get("startDate"),
    endDate: formData.get("endDate"),
  });
}

export async function deleteSemesterRecord(id: string) {
  if (!isUuid(id)) {
    throw new ValidationError("Invalid semester UUID");
  }

  const [deleted] = await db
    .delete(semesters)
    .where(eq(semesters.id, id))
    .returning({ id: semesters.id });

  if (!deleted) {
    throw new NotFoundError("Semester not found");
  }

  revalidatePath("/dashboard/projects");
  revalidatePath("/projects");
  return { success: true };
}

export async function deleteSemesterAction(id: string): Promise<void> {
  await ensureAdminSession();
  await deleteSemesterRecord(id);
}
