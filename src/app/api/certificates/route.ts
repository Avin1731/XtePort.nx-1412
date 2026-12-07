import { NextResponse } from "next/server";
import { createCertificateRecord, getCertificates } from "@/actions/certificates";
import {
  ValidationError,
  handleApiError,
  isCertificateCategory,
  requireAdminApi,
} from "@/lib/portfolio-validation";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const categoryParam = searchParams.get("category")?.trim();
    const featuredParam = searchParams.get("featured")?.trim();

    let category;
    if (categoryParam) {
      if (!isCertificateCategory(categoryParam)) {
        throw new ValidationError("Invalid certificate category");
      }
      category = categoryParam;
    }

    let featuredOnly: boolean | undefined;
    if (featuredParam !== undefined) {
      if (featuredParam !== "true" && featuredParam !== "false") {
        throw new ValidationError("Invalid featured filter");
      }
      featuredOnly = featuredParam === "true";
    }

    const data = await getCertificates({ category, featuredOnly });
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
    const created = await createCertificateRecord({
      title: body.title,
      issuer: body.issuer,
      category: body.category,
      issuedAt: body.issuedAt,
      imageUrl: body.imageUrl,
      credentialUrl: body.credentialUrl,
      isFeatured: body.isFeatured,
      featuredOrder: body.featuredOrder,
      projectId: body.projectId,
      postId: body.postId,
    });
    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    return handleApiError(err);
  }
}
