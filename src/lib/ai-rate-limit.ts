import { createHash } from "node:crypto";
import { eq, sql } from "drizzle-orm";
import { db } from "@/lib/db";
import { aiChatUsage } from "@/db/schema";

const WINDOW_DURATION_MS = 60 * 60 * 1000; // 1 hour sliding window
const DEFAULT_WINDOW_LIMIT = 8;
const DEFAULT_VISITOR_DAILY_LIMIT = 20;
const DEFAULT_GLOBAL_DAILY_LIMIT = 250;

export class RateLimitError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "RateLimitError";
  }
}

function parsePositiveInt(envVal: string | undefined, fallback: number): number {
  const num = Number(envVal);
  return Number.isInteger(num) && num > 0 ? num : fallback;
}

export function getClientHash(ip: string): string {
  const salt = process.env.AUTH_SECRET || "a1412-default-salt";
  return createHash("sha256").update(`${ip}|${salt}`).digest("hex");
}

export async function checkAndConsumeAiQuota(ip: string): Promise<void> {
  const windowLimit = parsePositiveInt(
    process.env.AI_WINDOW_LIMIT,
    DEFAULT_WINDOW_LIMIT
  );
  const visitorDailyLimit = parsePositiveInt(
    process.env.AI_VISITOR_DAILY_LIMIT,
    DEFAULT_VISITOR_DAILY_LIMIT
  );
  const globalDailyLimit = parsePositiveInt(
    process.env.AI_DAILY_QUOTA_LIMIT,
    DEFAULT_GLOBAL_DAILY_LIMIT
  );

  const clientHash = getClientHash(ip);
  const bucketDate = new Date().toISOString().slice(0, 10);
  const now = new Date();

  const [globalTotals] = await db
    .select({
      total: sql<number>`COALESCE(SUM(${aiChatUsage.requestCount}), 0)::int`,
    })
    .from(aiChatUsage)
    .where(eq(aiChatUsage.bucketDate, bucketDate));

  if ((globalTotals?.total ?? 0) >= globalDailyLimit) {
    throw new RateLimitError(
      "Daily AI assistant quota has been reached. You can still use quick FAQ chips or send your message directly to Avin."
    );
  }

  const existing = await db.query.aiChatUsage.findFirst({
    where: (table, { and: andOp, eq: eqOp }) =>
      andOp(
        eqOp(table.clientHash, clientHash),
        eqOp(table.bucketDate, bucketDate)
      ),
  });

  if (!existing) {
    await db.insert(aiChatUsage).values({
      clientHash,
      bucketDate,
      requestCount: 1,
      windowStartedAt: now,
      windowCount: 1,
      lastRequestAt: now,
    });
    return;
  }

  if (existing.requestCount >= visitorDailyLimit) {
    throw new RateLimitError(
      "You have reached today's AI chat limit. Feel free to browse the portfolio or forward your message directly to Avin."
    );
  }

  const windowElapsed = now.getTime() - existing.windowStartedAt.getTime();
  const isNewWindow = windowElapsed >= WINDOW_DURATION_MS;
  const nextWindowCount = isNewWindow ? 1 : existing.windowCount + 1;

  if (!isNewWindow && existing.windowCount >= windowLimit) {
    throw new RateLimitError(
      "Too many AI requests in a short time. Please wait a bit or send your message directly to Avin."
    );
  }

  await db
    .update(aiChatUsage)
    .set({
      requestCount: existing.requestCount + 1,
      windowStartedAt: isNewWindow ? now : existing.windowStartedAt,
      windowCount: nextWindowCount,
      lastRequestAt: now,
    })
    .where(eq(aiChatUsage.id, existing.id));
}
