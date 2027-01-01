import { db } from "@/lib/db";
import { techStack } from "@/db/schema";
import { TechForm } from "@/components/dashboard/tech-form";
import { deleteTech } from "@/actions/tech";
import { Button } from "@/components/ui/button";
import { desc } from "drizzle-orm";
import { Trash2, Layers } from "lucide-react";

export default async function TechPage() {
  const techs = await db.select().from(techStack).orderBy(desc(techStack.createdAt));

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Tech Stack Manager
        </h1>
        <p className="text-sm text-muted-foreground">
          Add or remove technologies featured on your portfolio.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="min-w-0">
          <TechForm />
        </div>

        <div className="min-w-0 space-y-4">
          <h2 className="text-lg font-semibold tabular-nums">
            My Stack ({techs.length})
          </h2>
          {techs.length === 0 ? (
            <p className="rounded-xl border border-dashed bg-muted/20 p-6 text-center text-sm text-muted-foreground">
              No tech stack added yet.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {techs.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-2 rounded-xl border border-border/80 bg-card p-3 transition-colors hover:border-border"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                      <Layers className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-semibold">{item.name}</h3>
                      <p className="truncate text-[11px] font-medium uppercase text-muted-foreground">
                        {item.category}
                      </p>
                    </div>
                  </div>

                  <form action={deleteTech.bind(null, item.id)} className="shrink-0">
                    <Button
                      variant="ghost"
                      size="icon"
                      type="submit"
                      aria-label={`Delete ${item.name}`}
                      title={`Delete ${item.name}`}
                      className="h-9 w-9 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </form>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}