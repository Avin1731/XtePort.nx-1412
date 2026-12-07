"use client";

import { useRef, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { createProject, updateProject } from "@/actions/projects";
import type { SemesterItem } from "@/components/dashboard/semester-manager";
import type { PublicProjectItem } from "@/components/projects/project-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { PROJECT_CATEGORIES } from "@/lib/portfolio-constants";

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

export function ProjectForm({
  semesters = [],
  initialProject,
  onSuccess,
}: {
  semesters?: SemesterItem[];
  initialProject?: PublicProjectItem & { featuredOrder?: number | null };
  onSuccess?: () => void;
}) {
  const ref = useRef<HTMLFormElement>(null);
  const isEditing = Boolean(initialProject);

  const [selectedSemesters, setSelectedSemesters] = useState<string[]>(() =>
    initialProject ? initialProject.semesters.map((s) => s.id) : []
  );
  const [periods, setPeriods] = useState<PeriodDraft[]>(() =>
    initialProject && initialProject.periods.length > 0
      ? initialProject.periods.map((p) => ({
          startDate: toDateInputValue(p.startDate),
          endDate: p.endDate ? toDateInputValue(p.endDate) : "",
        }))
      : [{ startDate: "", endDate: "" }]
  );
  const [repos, setRepos] = useState<RepoDraft[]>(() =>
    initialProject && initialProject.repos.length > 0
      ? initialProject.repos.map((r) => ({ label: r.label, url: r.url }))
      : [{ label: "", url: "" }]
  );
  const [isFeatured, setIsFeatured] = useState<boolean>(
    initialProject ? initialProject.isFeatured : true
  );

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
    <div
      className={
        isEditing
          ? "space-y-4"
          : "rounded-lg border bg-card p-6 text-card-foreground shadow-sm"
      }
    >
      {!isEditing && (
        <h3 className="mb-4 text-lg font-semibold">Add New Project</h3>
      )}
      <form
        ref={ref}
        action={async (formData) => {
          if (initialProject) {
            await updateProject(initialProject.id, formData);
            onSuccess?.();
            return;
          }
          await createProject(formData);
          ref.current?.reset();
          setSelectedSemesters([]);
          setPeriods([{ startDate: "", endDate: "" }]);
          setRepos([{ label: "", url: "" }]);
          setIsFeatured(true);
          onSuccess?.();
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
          <Label htmlFor={isEditing ? "edit-title" : "title"}>Title</Label>
          <Input
            id={isEditing ? "edit-title" : "title"}
            name="title"
            required
            defaultValue={initialProject?.title ?? ""}
            placeholder="Project Name"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="grid gap-2">
            <Label htmlFor={isEditing ? "edit-category" : "category"}>
              Category
            </Label>
            <select
              id={isEditing ? "edit-category" : "category"}
              name="category"
              defaultValue={initialProject?.category ?? "Eksperimen"}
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
            <Label htmlFor={isEditing ? "edit-techStack" : "techStack"}>
              Tech Stack
            </Label>
            <Input
              id={isEditing ? "edit-techStack" : "techStack"}
              name="techStack"
              defaultValue={initialProject?.techStack ?? ""}
              placeholder="Next.js, TypeScript, Drizzle"
            />
          </div>
        </div>

        <div className="grid gap-2">
          <Label htmlFor={isEditing ? "edit-description" : "description"}>
            Description
          </Label>
          <Textarea
            id={isEditing ? "edit-description" : "description"}
            name="description"
            required
            defaultValue={initialProject?.description ?? ""}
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
            <Label htmlFor={isEditing ? "edit-demoUrl" : "demoUrl"}>
              Demo URL
            </Label>
            <Input
              id={isEditing ? "edit-demoUrl" : "demoUrl"}
              name="demoUrl"
              defaultValue={initialProject?.demoUrl ?? ""}
              placeholder="https://..."
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor={isEditing ? "edit-imageUrl" : "imageUrl"}>
              Image URL
            </Label>
            <Input
              id={isEditing ? "edit-imageUrl" : "imageUrl"}
              name="imageUrl"
              defaultValue={initialProject?.imageUrl ?? ""}
              placeholder="/projects/image.png"
            />
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 rounded-lg border bg-muted/30 p-3">
          <div className="flex items-center gap-2">
            <Switch
              id={isEditing ? "edit-project-featured" : "project-featured"}
              checked={isFeatured}
              onCheckedChange={setIsFeatured}
            />
            <Label
              htmlFor={isEditing ? "edit-project-featured" : "project-featured"}
            >
              Feature on Home (/)
            </Label>
          </div>
          <div className="flex items-center gap-2">
            <Label
              htmlFor={isEditing ? "edit-featuredOrder" : "featuredOrder"}
              className="text-xs"
            >
              Home Order
            </Label>
            <Input
              id={isEditing ? "edit-featuredOrder" : "featuredOrder"}
              name="featuredOrder"
              type="number"
              min={1}
              defaultValue={initialProject?.featuredOrder ?? ""}
              className="h-8 w-20"
              placeholder="1"
            />
          </div>
        </div>

        <Button type="submit" className="w-full">
          {isEditing ? "Update Project" : "Save Project"}
        </Button>
      </form>
    </div>
  );
}
