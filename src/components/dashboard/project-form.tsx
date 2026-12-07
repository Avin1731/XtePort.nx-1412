"use client";

import { useRef, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { createProject } from "@/actions/projects";
import type { SemesterItem } from "@/components/dashboard/semester-manager";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { PROJECT_CATEGORIES } from "@/lib/portfolio-validation";

interface PeriodDraft {
  startDate: string;
  endDate: string;
}

interface RepoDraft {
  label: string;
  url: string;
}

function toDateInputValue(date: Date) {
  return new Date(date).toISOString().slice(0, 10);
}

export function ProjectForm({ semesters = [] }: { semesters?: SemesterItem[] }) {
  const ref = useRef<HTMLFormElement>(null);
  const [selectedSemesters, setSelectedSemesters] = useState<string[]>([]);
  const [periods, setPeriods] = useState<PeriodDraft[]>([
    { startDate: "", endDate: "" },
  ]);
  const [repos, setRepos] = useState<RepoDraft[]>([{ label: "", url: "" }]);
  const [isFeatured, setIsFeatured] = useState(true);

  function toggleSemester(sem: SemesterItem) {
    setSelectedSemesters((prev) => {
      const exists = prev.includes(sem.id);
      if (exists) {
        return prev.filter((id) => id !== sem.id);
      }

      const startStr = toDateInputValue(sem.startDate);
      const endStr = toDateInputValue(sem.endDate);
      setPeriods((curr) => {
        const cleaned = curr.filter((p) => p.startDate || p.endDate);
        const alreadyHas = cleaned.some(
          (p) => p.startDate === startStr && p.endDate === endStr
        );
        return alreadyHas
          ? cleaned
          : [...cleaned, { startDate: startStr, endDate: endStr }];
      });

      return [...prev, sem.id];
    });
  }

  const validPeriods = periods
    .filter((p) => p.startDate.trim())
    .map((p) => ({
      startDate: p.startDate,
      endDate: p.endDate.trim() ? p.endDate : null,
    }));

  const validRepos = repos
    .filter((r) => r.label.trim() && r.url.trim())
    .map((r) => ({ label: r.label.trim(), url: r.url.trim() }));

  return (
    <div className="rounded-lg border bg-card p-6 text-card-foreground shadow-sm">
      <h3 className="mb-4 text-lg font-semibold">Add New Project</h3>
      <form
        ref={ref}
        action={async (formData) => {
          await createProject(formData);
          ref.current?.reset();
          setSelectedSemesters([]);
          setPeriods([{ startDate: "", endDate: "" }]);
          setRepos([{ label: "", url: "" }]);
          setIsFeatured(true);
        }}
        className="space-y-4"
      >
        <input
          type="hidden"
          name="semesterIdsJson"
          value={JSON.stringify(selectedSemesters)}
        />
        <input
          type="hidden"
          name="periodsJson"
          value={JSON.stringify(validPeriods)}
        />
        <input
          type="hidden"
          name="reposJson"
          value={JSON.stringify(validRepos)}
        />
        <input
          type="hidden"
          name="isFeatured"
          value={isFeatured ? "true" : "false"}
        />

        <div className="grid gap-2">
          <Label htmlFor="title">Title</Label>
          <Input id="title" name="title" required placeholder="Project Name" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="grid gap-2">
            <Label htmlFor="category">Category</Label>
            <select
              id="category"
              name="category"
              defaultValue="Eksperimen"
              className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-xs"
            >
              {PROJECT_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="techStack">Tech Stack</Label>
            <Input
              id="techStack"
              name="techStack"
              placeholder="Next.js, TypeScript, Drizzle"
            />
          </div>
        </div>

        <div className="grid gap-2">
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            name="description"
            required
            placeholder="Short description..."
          />
        </div>

        {semesters.length > 0 && (
          <div className="space-y-2">
            <Label>Semesters (Auto-fills Period)</Label>
            <div className="flex flex-wrap gap-2">
              {semesters.map((sem) => {
                const active = selectedSemesters.includes(sem.id);
                return (
                  <Button
                    key={sem.id}
                    type="button"
                    size="sm"
                    variant={active ? "default" : "outline"}
                    onClick={() => toggleSemester(sem)}
                  >
                    {sem.label}
                  </Button>
                );
              })}
            </div>
          </div>
        )}

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label>Work Periods (Start required, End optional)</Label>
            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={() =>
                setPeriods((prev) => [...prev, { startDate: "", endDate: "" }])
              }
            >
              <Plus className="mr-1 h-3.5 w-3.5" /> Add Period
            </Button>
          </div>
          <div className="space-y-2">
            {periods.map((period, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <Input
                  type="date"
                  value={period.startDate}
                  aria-label={`Period ${idx + 1} start date`}
                  onChange={(e) =>
                    setPeriods((prev) =>
                      prev.map((p, i) =>
                        i === idx ? { ...p, startDate: e.target.value } : p
                      )
                    )
                  }
                />
                <span className="text-xs text-muted-foreground">to</span>
                <Input
                  type="date"
                  value={period.endDate}
                  aria-label={`Period ${idx + 1} end date`}
                  onChange={(e) =>
                    setPeriods((prev) =>
                      prev.map((p, i) =>
                        i === idx ? { ...p, endDate: e.target.value } : p
                      )
                    )
                  }
                />
                {periods.length > 1 && (
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    onClick={() =>
                      setPeriods((prev) => prev.filter((_, i) => i !== idx))
                    }
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label>Repositories (FE Web, BE, Mobile, etc.)</Label>
            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={() =>
                setRepos((prev) => [...prev, { label: "", url: "" }])
              }
            >
              <Plus className="mr-1 h-3.5 w-3.5" /> Add Repo
            </Button>
          </div>
          <div className="space-y-2">
            {repos.map((repo, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <Input
                  placeholder="Label (e.g. FE Web)"
                  value={repo.label}
                  className="w-1/3"
                  onChange={(e) =>
                    setRepos((prev) =>
                      prev.map((r, i) =>
                        i === idx ? { ...r, label: e.target.value } : r
                      )
                    )
                  }
                />
                <Input
                  placeholder="https://github.com/..."
                  value={repo.url}
                  onChange={(e) =>
                    setRepos((prev) =>
                      prev.map((r, i) =>
                        i === idx ? { ...r, url: e.target.value } : r
                      )
                    )
                  }
                />
                {repos.length > 1 && (
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    onClick={() =>
                      setRepos((prev) => prev.filter((_, i) => i !== idx))
                    }
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="grid gap-2">
            <Label htmlFor="demoUrl">Demo URL</Label>
            <Input id="demoUrl" name="demoUrl" placeholder="https://..." />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="imageUrl">Image URL</Label>
            <Input id="imageUrl" name="imageUrl" placeholder="/projects/image.png" />
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 rounded-lg border bg-muted/30 p-3">
          <div className="flex items-center gap-2">
            <Switch
              id="project-featured"
              checked={isFeatured}
              onCheckedChange={setIsFeatured}
            />
            <Label htmlFor="project-featured">Feature on Home (/)</Label>
          </div>
          <div className="flex items-center gap-2">
            <Label htmlFor="featuredOrder" className="text-xs">
              Home Order
            </Label>
            <Input
              id="featuredOrder"
              name="featuredOrder"
              type="number"
              min={1}
              className="h-8 w-20"
              placeholder="1"
            />
          </div>
        </div>

        <Button type="submit" className="w-full">
          Save Project
        </Button>
      </form>
    </div>
  );
}
