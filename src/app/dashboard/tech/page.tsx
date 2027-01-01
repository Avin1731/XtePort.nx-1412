import { asc } from "drizzle-orm";
import {
  TechDomainBoard,
  type TechDomainGroup,
} from "@/components/dashboard/tech-domain-board";
import { TechForm } from "@/components/dashboard/tech-form";
import { techStack } from "@/db/schema";
import { db } from "@/lib/db";

export default async function TechPage() {
  const techs = await db
    .select()
    .from(techStack)
    .orderBy(
      asc(techStack.domainOrder),
      asc(techStack.sortOrder),
      asc(techStack.createdAt)
    );

  const groupedMap = new Map<string, TechDomainGroup>();
  for (const item of techs) {
    const domain = item.category?.trim() || "General";
    const existing = groupedMap.get(domain);
    const entry = {
      id: item.id,
      name: item.name,
      category: item.category,
      iconName: item.iconName,
    };
    if (existing) {
      existing.items.push(entry);
    } else {
      groupedMap.set(domain, { domain, items: [entry] });
    }
  }

  const initialGroups = Array.from(groupedMap.values());
  const domainNames = initialGroups.map((g) => g.domain);

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Tech Stack Manager
        </h1>
        <p className="text-sm text-muted-foreground">
          Organize technologies by domain, reorder with drag and drop, and preview SVG logos.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[380px_minmax(0,1fr)]">
        <div className="min-w-0">
          <TechForm existingDomains={domainNames} />
        </div>

        <div className="min-w-0 space-y-4">
          <h2 className="text-lg font-semibold tabular-nums">
            Domains &amp; Stack ({techs.length})
          </h2>

          {techs.length === 0 ? (
            <p className="rounded-xl border border-dashed bg-muted/20 p-6 text-center text-sm text-muted-foreground">
              No tech stack added yet. Choose or type a domain on the left to add your first item.
            </p>
          ) : (
            <TechDomainBoard
              key={techs
                .map((t) => `${t.id}:${t.domainOrder}:${t.sortOrder}:${t.category ?? ""}`)
                .join("|")}
              initialGroups={initialGroups}
            />
          )}
        </div>
      </div>
    </div>
  );
}
