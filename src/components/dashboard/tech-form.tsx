"use client";

import { useRef, useState } from "react";
import { FolderPlus, Plus } from "lucide-react";
import { createTech, createTechDomain } from "@/actions/tech";
import { TechLogo, resolveTechIconSource } from "@/components/tech/tech-logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
}: {
  existingDomains?: string[];
}) {
  const domainFormRef = useRef<HTMLFormElement>(null);
  const techFormRef = useRef<HTMLFormElement>(null);
  const [newDomainName, setNewDomainName] = useState("");
  const [name, setName] = useState("");
  const [domain, setDomain] = useState(
    existingDomains[0] || SUGGESTED_DOMAINS[0]
  );
  const [iconName, setIconName] = useState("");

  const resolved = resolveTechIconSource(name || "Next.js", iconName);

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

      {/* Add Tech Stack */}
      <div className="rounded-xl border border-border/90 bg-card p-5 text-card-foreground shadow-xs">
        <h2 className="mb-4 text-base font-semibold">Add Tech Stack</h2>
        <form
          ref={techFormRef}
          action={async (formData) => {
            await createTech(formData);
            techFormRef.current?.reset();
            setName("");
            setIconName("");
          }}
          className="space-y-4"
        >
          <div className="grid gap-2">
            <Label htmlFor="category">Domain</Label>
            <Input
              id="category"
              name="category"
              required
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
              placeholder="Select or type domain"
            />
            {existingDomains.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {existingDomains.map((item) => {
                  const isSelected =
                    domain.trim().toLowerCase() === item.toLowerCase();
                  return (
                    <button
                      key={item}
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
                })}
              </div>
            )}
          </div>

          <div className="grid gap-2">
            <Label htmlFor="name">Tech Name</Label>
            <Input
              id="name"
              name="name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Next.js 16"
            />
          </div>

          <div className="grid gap-2">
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
                    : "e.g. nextdotjs, postgresql, or https://..."
                }
              />
            </div>
            <p className="text-xs text-muted-foreground">
              Leave blank for auto-matching via Simple Icons, or enter a custom slug/SVG URL.
            </p>
          </div>

          <Button type="submit" className="w-full gap-2">
            <Plus className="h-4 w-4" />
            Save Tech
          </Button>
        </form>
      </div>
    </div>
  );
}
