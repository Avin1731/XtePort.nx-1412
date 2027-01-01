import { asc } from "drizzle-orm";
import { Trash2 } from "lucide-react";
import { deleteTech } from "@/actions/tech";
import { TechForm } from "@/components/dashboard/tech-form";
import { TechLogo } from "@/components/tech/tech-logo";
import { Button } from "@/components/ui/button";
import { techStack } from "@/db/schema";
import { db } from "@/lib/db";

export default async function TechPage() {
  const techs = await db
    .select()
    .from(techStack)
    .orderBy(asc(techStack.createdAt));

  const groupedByDomain = techs.reduce<Record<string, typeof techs>>(
    (acc, item) => {
      const domain = item.category?.trim() || "General";
      if (!acc[domain]) acc[domain] = [];
      acc[domain].push(item);
      return acc;
    },
    {}
  );

  const domainNames = Object.keys(groupedByDomain);

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Tech Stack Manager
        </h1>
        <p className="text-sm text-muted-foreground">
          Organize technologies by domain with automatic SVG logos.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[380px_minmax(0,1fr)]">
        <div className="min-w-0">
          <TechForm existingDomains={domainNames} />
        </div>

        <div className="min-w-0 space-y-5">
          <h2 className="text-lg font-semibold tabular-nums">
            Domains &amp; Stack ({techs.length})
          </h2>

          {techs.length === 0 ? (
            <p className="rounded-xl border border-dashed bg-muted/20 p-6 text-center text-sm text-muted-foreground">
              No tech stack added yet. Choose or type a domain on the left to add your first item.
            </p>
          ) : (
            <div className="space-y-4">
              {domainNames.map((domain) => (
                <section
                  key={domain}
                  className="space-y-3 rounded-xl border border-border/90 bg-card p-4 shadow-xs"
                >
                  <div className="flex items-center justify-between border-b border-border/60 pb-2">
                    <h3 className="text-sm font-semibold text-foreground">
                      {domain}
                    </h3>
                    <span className="text-xs tabular-nums text-muted-foreground">
                      {groupedByDomain[domain].length}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {groupedByDomain[domain].map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-2 rounded-lg border border-border/80 bg-background px-3 py-2.5"
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border/70 bg-muted/40">
                            <TechLogo name={item.name} iconName={item.iconName} />
                          </div>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-foreground">
                              {item.name}
                            </p>
                            {item.iconName && (
                              <p className="truncate text-[11px] text-muted-foreground">
                                {item.iconName}
                              </p>
                            )}
                          </div>
                        </div>

                        <form
                          action={deleteTech.bind(null, item.id)}
                          className="shrink-0"
                        >
                          <Button
                            variant="ghost"
                            size="icon"
                            type="submit"
                            aria-label={`Delete ${item.name}`}
                            title={`Delete ${item.name}`}
                            className="h-8 w-8 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </form>
                      </div>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
