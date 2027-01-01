"use client";

import { useRef, useState, useTransition } from "react";
import { Check, FolderPlus, Plus, Search } from "lucide-react";
import { toast } from "sonner";
import { createTech, createTechDomain } from "@/actions/tech";
import { TechLogo, resolveTechIconSource } from "@/components/tech/tech-logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { TECH_CATALOG, type TechCatalogItem } from "@/lib/tech-catalog";
import { cn } from "@/lib/utils";

const SUGGESTED_DOMAINS = [
  "Language",
  "Frontend",
  "Backend",
  "Database",
  "Mobile",
  "AI/ML & Automation",
  "DevOps",
  "Tools",
];

export function TechForm({
  existingDomains = [],
  existingTechNames = [],
}: {
  existingDomains?: string[];
  existingTechNames?: string[];
}) {
  const domainFormRef = useRef<HTMLFormElement>(null);
  const techFormRef = useRef<HTMLFormElement>(null);
  const [newDomainName, setNewDomainName] = useState("");
  const [name, setName] = useState("");
  const [domain, setDomain] = useState(
    existingDomains[0] || SUGGESTED_DOMAINS[0]
  );
  const [iconName, setIconName] = useState("");
  const [catalogQuery, setCatalogQuery] = useState("");
  const [filterBySelectedDomain, setFilterBySelectedDomain] = useState(false);
  const [isPending, startTransition] = useTransition();

  const resolved = resolveTechIconSource(name || "Next.js", iconName);
  const existingNameSet = new Set(
    existingTechNames.map((item) => item.trim().toLowerCase())
  );

  const filteredCatalog = TECH_CATALOG.filter((item) => {
    const matchesDomain =
      !filterBySelectedDomain ||
      item.defaultDomain.toLowerCase() === domain.trim().toLowerCase();
    const q = catalogQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.defaultDomain.toLowerCase().includes(q);
    return matchesDomain && matchesQuery;
  });

  const handleQuickAdd = (item: TechCatalogItem) => {
    const targetDomain = domain.trim() || item.defaultDomain;
    startTransition(async () => {
      try {
        const formData = new FormData();
        formData.set("name", item.name);
        formData.set("category", targetDomain);
        formData.set("iconName", item.iconName);
        await createTech(formData);
        toast.success(`Added ${item.name} to ${targetDomain}`);
      } catch {
        toast.error(`Failed to add ${item.name}`);
      }
    });
  };

  return (
    <div className="space-y-5">
      {/* Create Empty Domain */}
      <div className="rounded-xl border border-border/90 bg-card p-5 text-card-foreground shadow-xs">
        <h2 className="mb-3 text-base font-semibold">Create Empty Domain</h2>
        <form
          ref={domainFormRef}
          action={async (formData) => {
            const val = newDomainName.trim();
            if (!val) return;
            await createTechDomain(formData);
            setDomain(val);
            setNewDomainName("");
            domainFormRef.current?.reset();
          }}
          className="space-y-3"
        >
          <div className="flex gap-2">
            <Input
              name="name"
              required
              value={newDomainName}
              onChange={(e) => setNewDomainName(e.target.value)}
              placeholder="e.g. Frontend, Backend, AI/ML"
              aria-label="New domain name"
            />
            <Button type="submit" variant="outline" className="shrink-0 gap-1.5">
              <FolderPlus className="h-4 w-4" />
              Add
            </Button>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {SUGGESTED_DOMAINS.map((item) => (
              <button
                key={`preset-${item}`}
                type="button"
                onClick={() => setNewDomainName(item)}
                className="cursor-pointer rounded-full border border-border bg-background px-2.5 py-0.5 text-[11px] text-muted-foreground transition-colors hover:border-foreground/40 hover:text-foreground"
              >
                + {item}
              </button>
            ))}
          </div>
        </form>
      </div>

      {/* Quick Pick from Catalog */}
      <div className="rounded-xl border border-border/90 bg-card p-5 text-card-foreground shadow-xs space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-base font-semibold">Quick Pick Tech Catalog</h2>
          <button
            type="button"
            onClick={() => setFilterBySelectedDomain((prev) => !prev)}
            className={cn(
              "cursor-pointer rounded-full border px-2.5 py-0.5 text-[11px] transition-colors",
              filterBySelectedDomain
                ? "border-primary bg-primary/10 font-medium text-primary"
                : "border-border text-muted-foreground hover:text-foreground"
            )}
          >
            {filterBySelectedDomain ? `Filter: ${domain}` : "All Domains"}
          </button>
        </div>

        {/* Target Domain Selector */}
        <div className="space-y-1.5">
          <Label className="text-xs text-muted-foreground">
            Target Domain
          </Label>
          <div className="flex flex-wrap gap-1.5">
            {(existingDomains.length > 0 ? existingDomains : SUGGESTED_DOMAINS).map(
              (item) => {
                const isSelected =
                  domain.trim().toLowerCase() === item.toLowerCase();
                return (
                  <button
                    key={`target-${item}`}
                    type="button"
                    onClick={() => setDomain(item)}
                    className={cn(
                      "cursor-pointer rounded-full border px-2.5 py-1 text-xs transition-colors",
                      isSelected
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background text-muted-foreground hover:border-foreground/40 hover:text-foreground"
                    )}
                  >
                    {item}
                  </button>
                );
              }
            )}
          </div>
        </div>

        {/* Catalog Search */}
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={catalogQuery}
            onChange={(e) => setCatalogQuery(e.target.value)}
            placeholder="Search tech (e.g. Next.js, PostgreSQL, Docker)..."
            aria-label="Search tech catalog"
            className="h-9 pl-8 text-sm"
          />
        </div>

        {/* Scrollable Catalog List */}
        <div className="max-h-56 space-y-1.5 overflow-y-auto pr-1">
          {filteredCatalog.length === 0 ? (
            <p className="py-4 text-center text-xs text-muted-foreground">
              Not found in catalog. Add it manually below.
            </p>
          ) : (
            filteredCatalog.map((item) => {
              const alreadyAdded = existingNameSet.has(item.name.toLowerCase());
              return (
                <div
                  key={`${item.defaultDomain}-${item.name}`}
                  className="flex items-center justify-between gap-2 rounded-lg border border-border/70 bg-background px-2.5 py-2"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-muted/50">
                      <TechLogo name={item.name} iconName={item.iconName} />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-foreground">
                        {item.name}
                      </p>
                      <p className="truncate text-[11px] text-muted-foreground">
                        {item.defaultDomain}
                      </p>
                    </div>
                  </div>

                  <Button
                    type="button"
                    size="sm"
                    variant={alreadyAdded ? "ghost" : "outline"}
                    disabled={isPending}
                    onClick={() => handleQuickAdd(item)}
                    className="h-7 shrink-0 gap-1 px-2.5 text-xs"
                  >
                    {alreadyAdded ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                        Added
                      </>
                    ) : (
                      <>
                        <Plus className="h-3 w-3" />
                        Add
                      </>
                    )}
                  </Button>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Add Custom Tech (Manual Fallback) */}
      <div className="rounded-xl border border-border/90 bg-card p-5 text-card-foreground shadow-xs">
        <h2 className="mb-4 text-base font-semibold">Add Custom Tech (Manual)</h2>
        <form
          ref={techFormRef}
          action={async (formData) => {
            await createTech(formData);
            techFormRef.current?.reset();
            setName("");
            setIconName("");
          }}
          className="space-y-3.5"
        >
          <div className="grid gap-1.5">
            <Label htmlFor="category">Domain</Label>
            <Input
              id="category"
              name="category"
              required
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
              placeholder="Select or type domain"
            />
          </div>

          <div className="grid gap-1.5">
            <Label htmlFor="name">Tech Name</Label>
            <Input
              id="name"
              name="name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Custom Tool"
            />
          </div>

          <div className="grid gap-1.5">
            <Label htmlFor="iconName">
              Logo Slug / URL{" "}
              <span className="text-xs font-normal text-muted-foreground">
                (optional)
              </span>
            </Label>
            <div className="flex items-center gap-2">
              <div
                title={resolved.slug ? `Preview: ${resolved.slug}` : "Logo preview"}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-background"
              >
                <TechLogo
                  name={name || "Next.js"}
                  iconName={iconName}
                  className="h-5 w-5"
                />
              </div>
              <Input
                id="iconName"
                name="iconName"
                value={iconName}
                onChange={(e) => setIconName(e.target.value)}
                placeholder={
                  resolved.slug
                    ? `Auto: ${resolved.slug} (or custom URL)`
                    : "e.g. nextdotjs, or https://..."
                }
              />
            </div>
          </div>

          <Button type="submit" className="w-full gap-2">
            <Plus className="h-4 w-4" />
            Save Custom Tech
          </Button>
        </form>
      </div>
    </div>
  );
}
