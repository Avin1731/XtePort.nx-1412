import { NextResponse } from "next/server";
import {
  AiUnavailableError,
  askPortfolioAssistant,
  type ChatHistoryTurn,
} from "@/lib/ai-chatbot";
import { getPortfolioRagContext } from "@/lib/ai-context";
import { RateLimitError, checkAndConsumeAiQuota } from "@/lib/ai-rate-limit";

const MAX_MESSAGE_LENGTH = 350;
const MAX_HISTORY_TURNS = 4;
const MAX_HISTORY_TEXT = 500;

function extractClientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return req.headers.get("x-real-ip")?.trim() || "127.0.0.1";
}

function parseHistory(raw: unknown): ChatHistoryTurn[] | null {
  if (raw === undefined || raw === null) return [];
  if (!Array.isArray(raw) || raw.length > MAX_HISTORY_TURNS) return null;

  const parsed: ChatHistoryTurn[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object") return null;
    const record = item as Record<string, unknown>;
    if (record.role !== "user" && record.role !== "assistant") return null;
    if (typeof record.text !== "string") return null;
    const trimmed = record.text.trim();
    if (!trimmed || trimmed.length > MAX_HISTORY_TEXT) return null;
    parsed.push({ role: record.role, text: trimmed });
  }
  return parsed;
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const rawMessage = typeof body.message === "string" ? body.message.trim() : "";
  if (!rawMessage || rawMessage.length > MAX_MESSAGE_LENGTH) {
    return NextResponse.json(
      {
        error: `Message must be between 1 and ${MAX_MESSAGE_LENGTH} characters.`,
      },
      { status: 400 }
    );
  }

  const history = parseHistory(body.history);
  if (!history) {
    return NextResponse.json(
      {
        error: `History must be an array of at most ${MAX_HISTORY_TURNS} valid turns.`,
      },
      { status: 400 }
    );
  }

  try {
    const clientIp = extractClientIp(req);
    await checkAndConsumeAiQuota(clientIp);

    const context = await getPortfolioRagContext();
    const result = await askPortfolioAssistant({
      message: rawMessage,
      history,
      context,
    });

    return NextResponse.json(result, { status: 200 });
  } catch (err) {
    if (err instanceof RateLimitError) {
      return NextResponse.json(
        { error: err.message, suggestContact: true },
        { status: 429 }
      );
    }
    if (err instanceof AiUnavailableError) {
      return NextResponse.json(
        { error: err.message, suggestContact: true },
        { status: 503 }
      );
    }
    console.error("POST /api/chat error:", err);
    return NextResponse.json(
      { error: "Internal server error", suggestContact: true },
      { status: 500 }
    );
  }
}
