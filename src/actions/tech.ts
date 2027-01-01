"use server";

import { asc, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { techDomains, techStack } from "@/db/schema";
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

export async function createTechDomain(formData: FormData) {
  await ensureAdmin();

  const name = (formData.get("name") as string)?.trim();
  if (!name) return;

  const existingDomains = await db
    .select({
      name: techDomains.name,
      sortOrder: techDomains.sortOrder,
    })
    .from(techDomains)
    .orderBy(asc(techDomains.sortOrder));

  const alreadyExists = existingDomains.some(
    (d) => d.name.toLowerCase() === name.toLowerCase()
  );
  if (alreadyExists) return;

  const nextOrder =
    existingDomains.reduce((max, d) => Math.max(max, d.sortOrder), -1) + 1;

  await db.insert(techDomains).values({
    name,
    sortOrder: nextOrder,
  });

  revalidatePath("/dashboard/tech");
  revalidatePath("/");
}

export async function deleteTechDomain(domainName: string) {
  await ensureAdmin();

  const normalized = domainName.trim();
  if (!normalized) return;

  await Promise.all([
    db.delete(techDomains).where(eq(techDomains.name, normalized)),
    db.delete(techStack).where(eq(techStack.category, normalized)),
  ]);

  revalidatePath("/dashboard/tech");
  revalidatePath("/");
}

export async function createTech(formData: FormData) {
  await ensureAdmin();

  const name = (formData.get("name") as string)?.trim();
  const category = (formData.get("category") as string)?.trim();
  const iconName = (formData.get("iconName") as string)?.trim();

  if (!name || !category) return;

  const [existingDomains, existingItems] = await Promise.all([
    db
      .select({
        name: techDomains.name,
        sortOrder: techDomains.sortOrder,
      })
      .from(techDomains)
      .orderBy(asc(techDomains.sortOrder)),
    db
      .select({
        category: techStack.category,
        domainOrder: techStack.domainOrder,
        sortOrder: techStack.sortOrder,
      })
      .from(techStack)
      .orderBy(asc(techStack.domainOrder), asc(techStack.sortOrder)),
  ]);

  const matchedDomain = existingDomains.find(
    (d) => d.name.toLowerCase() === category.toLowerCase()
  );
  const resolvedDomainName = matchedDomain?.name ?? category;

  const sameDomainItems = existingItems.filter(
    (item) =>
      (item.category?.trim() || "").toLowerCase() ===
      resolvedDomainName.toLowerCase()
  );

  let domainOrder = matchedDomain?.sortOrder;
  if (domainOrder === undefined) {
    const maxDomainFromTable = existingDomains.reduce(
      (max, d) => Math.max(max, d.sortOrder),
      -1
    );
    const maxDomainFromItems = existingItems.reduce(
      (max, i) => Math.max(max, i.domainOrder),
      -1
    );
    domainOrder = Math.max(maxDomainFromTable, maxDomainFromItems) + 1;

    await db
      .insert(techDomains)
      .values({ name: resolvedDomainName, sortOrder: domainOrder })
      .onConflictDoNothing();
  }

  const sortOrder =
    sameDomainItems.length > 0
      ? sameDomainItems.reduce((max, item) => Math.max(max, item.sortOrder), -1) + 1
      : 0;

  await db.insert(techStack).values({
    name,
    category: resolvedDomainName,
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
    updates.push(
      db
        .insert(techDomains)
        .values({
          name: group.domain,
          sortOrder: domainIdx,
        })
        .onConflictDoUpdate({
          target: techDomains.name,
          set: { sortOrder: domainIdx },
        })
    );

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
