"use client";

import { useRef, useState } from "react";
import { Plus } from "lucide-react";
import { createTech } from "@/actions/tech";
import { TechLogo, resolveTechIconSource } from "@/components/tech/tech-logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const SUGGESTED_DOMAINS = [
  "Frontend",
  "Backend & Database",
  "Mobile",
  "AI & Automation",
  "DevOps & Tools",
];

export function TechForm({
  existingDomains = [],
}: {
  existingDomains?: string[];
}) {
  const ref = useRef<HTMLFormElement>(null);
  const [name, setName] = useState("");
  const [domain, setDomain] = useState(
    existingDomains[0] || SUGGESTED_DOMAINS[0]
  );
  const [iconName, setIconName] = useState("");

  const allDomains = Array.from(
    new Set([...existingDomains, ...SUGGESTED_DOMAINS])
  );
  const resolved = resolveTechIconSource(name || "Next.js", iconName);

  return (
    <div className="rounded-xl border border-border/90 bg-card p-6 text-card-foreground shadow-xs">
      <h2 className="mb-4 text-lg font-semibold">Add Tech Stack</h2>
      <form
        ref={ref}
        action={async (formData) => {
          await createTech(formData);
          ref.current?.reset();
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
            placeholder="e.g. Frontend, Backend & Database"
          />
          <div className="flex flex-wrap gap-1.5 pt-1">
            {allDomains.map((item) => {
              const isSelected = domain.trim().toLowerCase() === item.toLowerCase();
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
            Logo Slug / URL <span className="text-xs font-normal text-muted-foreground">(optional)</span>
          </Label>
          <div className="flex items-center gap-2">
            <div
              title={resolved.slug ? `Preview: ${resolved.slug}` : "Logo preview"}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-background"
            >
              <TechLogo name={name || "Next.js"} iconName={iconName} className="h-5 w-5" />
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
  );
}
