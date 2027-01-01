"use server";

import { asc, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { techStack } from "@/db/schema";
import { db } from "@/lib/db";

async function ensureAdmin() {
  const session = await auth();
  const isAdmin =
    session?.user?.role === "admin" ||
    (Boolean(process.env.ADMIN_EMAIL) &&
      session?.user?.email === process.env.ADMIN_EMAIL);

  if (!isAdmin) {
    throw new Error("Unauthorized: Admin access required.");
  }
}

export async function createTech(formData: FormData) {
  await ensureAdmin();

  const name = (formData.get("name") as string)?.trim();
  const category = (formData.get("category") as string)?.trim();
  const iconName = (formData.get("iconName") as string)?.trim();

  if (!name || !category) return;

  const existing = await db
    .select({
      category: techStack.category,
      domainOrder: techStack.domainOrder,
      sortOrder: techStack.sortOrder,
    })
    .from(techStack)
    .orderBy(asc(techStack.domainOrder), asc(techStack.sortOrder));

  const sameDomainItems = existing.filter(
    (item) => (item.category?.trim() || "").toLowerCase() === category.toLowerCase()
  );

  const domainOrder =
    sameDomainItems.length > 0
      ? sameDomainItems[0].domainOrder
      : existing.reduce((max, item) => Math.max(max, item.domainOrder), -1) + 1;

  const sortOrder =
    sameDomainItems.length > 0
      ? sameDomainItems.reduce((max, item) => Math.max(max, item.sortOrder), -1) + 1
      : 0;

  await db.insert(techStack).values({
    name,
    category,
    iconName: iconName || null,
    domainOrder,
    sortOrder,
  });

  revalidatePath("/dashboard/tech");
  revalidatePath("/");
}

export async function deleteTech(id: string) {
  await ensureAdmin();
  await db.delete(techStack).where(eq(techStack.id, id));
  revalidatePath("/dashboard/tech");
  revalidatePath("/");
}

export async function reorderTechStack(
  orderedDomains: Array<{ domain: string; itemIds: string[] }>
) {
  await ensureAdmin();

  const updates: Array<Promise<unknown>> = [];

  orderedDomains.forEach((group, domainIdx) => {
    group.itemIds.forEach((id, itemIdx) => {
      updates.push(
        db
          .update(techStack)
          .set({
            category: group.domain,
            domainOrder: domainIdx,
            sortOrder: itemIdx,
          })
          .where(eq(techStack.id, id))
      );
    });
  });

  await Promise.all(updates);

  revalidatePath("/dashboard/tech");
  revalidatePath("/");
}
