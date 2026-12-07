import { NextResponse } from "next/server";
import { auth } from "@/auth";

export const PROJECT_CATEGORIES = [
  "Kampus",
  "Eksperimen",
  "Lomba",
  "Fork",
] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export const CERTIFICATE_CATEGORIES = [
  "Lomba",
  "Sertifikasi",
  "Penghargaan",
] as const;

export type CertificateCategory = (typeof CERTIFICATE_CATEGORIES)[number];

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function isUuid(value: string): boolean {
  return UUID_REGEX.test(value);
}

export function isProjectCategory(value: string): value is ProjectCategory {
  return (PROJECT_CATEGORIES as readonly string[]).includes(value);
}

export function isCertificateCategory(
  value: string
): value is CertificateCategory {
  return (CERTIFICATE_CATEGORIES as readonly string[]).includes(value);
}

export function parseRequiredDate(value: unknown, fieldName: string): Date {
  if (typeof value !== "string" || !value.trim()) {
    throw new ValidationError(`${fieldName} is required`);
  }
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    throw new ValidationError(`Invalid ${fieldName}`);
  }
  return parsed;
}

export function parseOptionalDate(value: unknown, fieldName: string): Date | null {
  if (value === null || value === undefined || value === "") {
    return null;
  }
  if (typeof value !== "string") {
    throw new ValidationError(`Invalid ${fieldName}`);
  }
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    throw new ValidationError(`Invalid ${fieldName}`);
  }
  return parsed;
}

export class ValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ValidationError";
  }
}

export class ConflictError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ConflictError";
  }
}

export class NotFoundError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "NotFoundError";
  }
}

/**
 * Computes the latest activity date across project periods for deterministic sorting.
 */
export function computeProjectSortDate(
  periods: Array<{ startDate: Date; endDate: Date | null }>,
  fallback: Date = new Date()
): Date {
  if (periods.length === 0) return fallback;
  let latest = periods[0].endDate ?? periods[0].startDate;
  for (const period of periods) {
    const candidate = period.endDate ?? period.startDate;
    if (candidate.getTime() > latest.getTime()) {
      latest = candidate;
    }
  }
  return latest;
}

/**
 * Guard for admin-only Route Handlers returning 401 (unauthenticated) or 403 (non-admin).
 */
export async function requireAdminApi() {
  const session = await auth();
  if (!session?.user) {
    return {
      ok: false as const,
      response: NextResponse.json({ error: "Unauthorized" }, { status: 401 }),
    };
  }
  if (session.user.role !== "admin") {
    return {
      ok: false as const,
      response: NextResponse.json({ error: "Forbidden" }, { status: 403 }),
    };
  }
  return { ok: true as const, session };
}

export function handleApiError(err: unknown) {
  if (err instanceof ValidationError) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
  if (err instanceof NotFoundError) {
    return NextResponse.json({ error: err.message }, { status: 404 });
  }
  if (err instanceof ConflictError) {
    return NextResponse.json({ error: err.message }, { status: 409 });
  }
  console.error("API route error:", err);
  return NextResponse.json({ error: "Internal server error" }, { status: 500 });
}
