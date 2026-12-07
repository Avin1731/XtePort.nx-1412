import { NextResponse } from "next/server";
import { createProjectRecord, getPublicProjects } from "@/actions/projects";
import {
  ValidationError,
  handleApiError,
  isProjectCategory,
  requireAdminApi,
} from "@/lib/portfolio-validation";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const categoryParam = searchParams.get("category")?.trim();
    const semesterParam = searchParams.get("semester")?.trim();
    const q = searchParams.get("q")?.trim();

    let category;
    if (categoryParam) {
      if (!isProjectCategory(categoryParam)) {
        throw new ValidationError("Invalid project category");
      }
      category = categoryParam;
    }

    let semester: number | undefined;
    if (semesterParam) {
      const parsed = Number(semesterParam);
      if (!Number.isInteger(parsed) || parsed < 1) {
        throw new ValidationError("Invalid semester filter");
      }
      semester = parsed;
    }

    const data = await getPublicProjects({ category, semester, q });
    return NextResponse.json({ data });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function POST(req: Request) {
  const guard = await requireAdminApi();
  if (!guard.ok) return guard.response;

  try {
    const body = (await req.json()) as Record<string, unknown>;
    const created = await createProjectRecord(body as never);
    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    return handleApiError(err);
  }
}
