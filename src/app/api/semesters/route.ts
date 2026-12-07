import { NextResponse } from "next/server";
import { createSemesterRecord, getSemesters } from "@/actions/semesters";
import { handleApiError, requireAdminApi } from "@/lib/portfolio-validation";

export async function GET() {
  try {
    const data = await getSemesters();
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
    const created = await createSemesterRecord({
      number: body.number,
      label: body.label,
      startDate: body.startDate,
      endDate: body.endDate,
    });
    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    return handleApiError(err);
  }
}
