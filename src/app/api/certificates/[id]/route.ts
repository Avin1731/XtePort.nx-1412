import { NextResponse } from "next/server";
import { deleteCertificateRecord } from "@/actions/certificates";
import { handleApiError, requireAdminApi } from "@/lib/portfolio-validation";

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const guard = await requireAdminApi();
  if (!guard.ok) return guard.response;

  try {
    const { id } = await context.params;
    const result = await deleteCertificateRecord(id);
    return NextResponse.json(result);
  } catch (err) {
    return handleApiError(err);
  }
}
