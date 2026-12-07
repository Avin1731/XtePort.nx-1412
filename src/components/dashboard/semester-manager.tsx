"use client";

import { useRef } from "react";
import { CalendarDays, Trash2 } from "lucide-react";
import { createSemesterAction, deleteSemesterAction } from "@/actions/semesters";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export interface SemesterItem {
  id: string;
  number: number;
  label: string;
  startDate: Date;
  endDate: Date;
}

function formatShortDate(date: Date) {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
}

export function SemesterManager({ semesters }: { semesters: SemesterItem[] }) {
  const formRef = useRef<HTMLFormElement>(null);

  return (
    <div className="rounded-lg border bg-card p-6 text-card-foreground shadow-sm space-y-4">
      <div className="flex items-center gap-2">
        <CalendarDays className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-semibold">Manage Semesters</h3>
      </div>

      <form
        ref={formRef}
        action={async (formData) => {
          await createSemesterAction(formData);
          formRef.current?.reset();
        }}
        className="space-y-3"
      >
        <div className="grid grid-cols-2 gap-3">
          <div className="grid gap-1.5">
            <Label htmlFor="sem-number">Semester #</Label>
            <Input
              id="sem-number"
              name="number"
              type="number"
              min={1}
              required
              placeholder="e.g. 3"
            />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="sem-label">Label</Label>
            <Input
              id="sem-label"
              name="label"
              required
              placeholder="Semester 3"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="grid gap-1.5">
            <Label htmlFor="sem-start">Start Date</Label>
            <Input id="sem-start" name="startDate" type="date" required />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="sem-end">End Date</Label>
            <Input id="sem-end" name="endDate" type="date" required />
          </div>
        </div>

        <Button type="submit" variant="secondary" className="w-full">
          Add Semester
        </Button>
      </form>

      {semesters.length > 0 && (
        <div className="space-y-2 border-t pt-3">
          {semesters.map((sem) => (
            <div
              key={sem.id}
              className="flex items-center justify-between rounded-md border px-3 py-2 text-sm"
            >
              <div className="flex items-center gap-2">
                <Badge variant="outline">#{sem.number}</Badge>
                <span className="font-medium">{sem.label}</span>
                <span className="text-xs text-muted-foreground">
                  ({formatShortDate(sem.startDate)} – {formatShortDate(sem.endDate)})
                </span>
              </div>
              <form action={deleteSemesterAction.bind(null, sem.id)}>
                <Button variant="ghost" size="icon" type="submit" aria-label={`Delete ${sem.label}`}>
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </form>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
