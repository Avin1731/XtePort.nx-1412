import { NextResponse } from "next/server";
import { getGitHubActivity } from "@/lib/github";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const limitParam = searchParams.get("limit")?.trim();

    let limit = 6;
    if (limitParam !== undefined) {
      const parsed = Number(limitParam);
      if (!Number.isInteger(parsed) || parsed < 1 || parsed > 10) {
        return NextResponse.json(
          { error: "Parameter limit must be an integer between 1 and 10." },
          { status: 400 }
        );
      }
      limit = parsed;
    }

    const payload = await getGitHubActivity(limit);
    if (!payload.available) {
      return NextResponse.json(
        { error: "GitHub activity is temporarily unavailable." },
        { status: 503, headers: { "Cache-Control": "no-store" } }
      );
    }

    return NextResponse.json(payload, {
      status: 200,
      headers: { "Cache-Control": "no-store" },
    });
  } catch (err) {
    console.error("GET /api/github/activity error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
