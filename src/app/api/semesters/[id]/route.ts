import { NextResponse } from "next/server";
import { deleteSemesterRecord } from "@/actions/semesters";
import { handleApiError, requireAdminApi } from "@/lib/portfolio-validation";

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const guard = await requireAdminApi();
  if (!guard.ok) return guard.response;

  try {
    const { id } = await context.params;
    const result = await deleteSemesterRecord(id);
    return NextResponse.json(result);
  } catch (err) {
    return handleApiError(err);
  }
}
