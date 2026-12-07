import { NextResponse } from "next/server";
import { linkPostToProjectRecord } from "@/actions/blog";
import {
  isUuid,
  requireAdminApi,
} from "@/lib/portfolio-validation";

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const guard = await requireAdminApi();
  if (!guard.ok) return guard.response;

  const { id } = await context.params;
  if (!isUuid(id)) {
    return NextResponse.json({ error: "Invalid post UUID" }, { status: 400 });
  }

  let body: { projectId?: unknown };
  try {
    body = (await req.json()) as { projectId?: unknown };
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (
    body.projectId !== undefined &&
    body.projectId !== null &&
    typeof body.projectId !== "string"
  ) {
    return NextResponse.json({ error: "Invalid projectId" }, { status: 400 });
  }

  const projectId =
    typeof body.projectId === "string" && body.projectId.trim()
      ? body.projectId.trim()
      : null;

  const result = await linkPostToProjectRecord(id, projectId);
  if ("error" in result) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }

  return NextResponse.json(result.data);
}
