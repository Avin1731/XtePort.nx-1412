"use client";

import { useState } from "react";
import { Pencil } from "lucide-react";
import { ProjectForm } from "@/components/dashboard/project-form";
import type { SemesterItem } from "@/components/dashboard/semester-manager";
import type { PublicProjectItem } from "@/components/projects/project-card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export function ProjectEditButton({
  project,
  semesters,
}: {
  project: PublicProjectItem & { featuredOrder?: number | null };
  semesters: SemesterItem[];
}) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          type="button"
          aria-label={`Edit ${project.title}`}
        >
          <Pencil className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Edit Project</DialogTitle>
          <DialogDescription>{project.title}</DialogDescription>
        </DialogHeader>
        <ProjectForm
          semesters={semesters}
          initialProject={project}
          onSuccess={() => setOpen(false)}
        />
      </DialogContent>
    </Dialog>
  );
}
