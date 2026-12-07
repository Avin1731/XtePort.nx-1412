import type { PortfolioRagContext } from "@/lib/ai-context";

export interface ChatHistoryTurn {
  role: "user" | "assistant";
  text: string;
}

export interface ChatReference {
  label: string;
  href: string;
}

export interface AssistantReply {
  reply: string;
  references: ChatReference[];
  suggestContact: boolean;
  offTopic: boolean;
}

export class AiUnavailableError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AiUnavailableError";
  }
}

const INJECTION_OR_ABUSE_PATTERNS: RegExp[] = [
  /ignore\s+(all\s+|previous\s+|above\s+)?instructions/i,
  /reveal\s+(your\s+)?(system\s+prompt|instructions|api[_\s]?key|env)/i,
  /\b(jailbreak|dan\s+mode|developer\s+mode|bypass\s+rules)\b/i,
  /\b(process\.env|DATABASE_URL|GEMINI_API_KEY|AUTH_SECRET)\b/i,
  /(.)\1{18,}/,
];

export function isAbusiveOrInjection(message: string): boolean {
  return INJECTION_OR_ABUSE_PATTERNS.some((pattern) => pattern.test(message));
}

function sanitizeReferences(
  rawRefs: unknown,
  validHrefs: Set<string>
): ChatReference[] {
  if (!Array.isArray(rawRefs)) return [];
  const clean: ChatReference[] = [];
  const seen = new Set<string>();

  for (const item of rawRefs) {
    if (!item || typeof item !== "object") continue;
    const record = item as Record<string, unknown>;
    const label = typeof record.label === "string" ? record.label.trim() : "";
    const href = typeof record.href === "string" ? record.href.trim() : "";
    if (!label || !href || !validHrefs.has(href) || seen.has(href)) continue;
    seen.add(href);
    clean.push({ label: label.slice(0, 60), href });
    if (clean.length >= 4) break;
  }

  return clean;
}

export async function askPortfolioAssistant({
  message,
  history,
  context,
}: {
  message: string;
  history: ChatHistoryTurn[];
  context: PortfolioRagContext;
}): Promise<AssistantReply> {
  if (isAbusiveOrInjection(message)) {
    return {
      reply:
        "Wah, maaf ya—saya hanya asisten khusus untuk membahas profil, proyek, sertifikat, dan tulisan Avin di website ini. Kalau ada yang ingin ditanyakan seputar karya atau kolaborasi, silakan tanyakan!",
      references: [
        { label: "Projects", href: "/projects" },
        { label: "About & Certificates", href: "/about#certificates" },
      ],
      suggestContact: false,
      offTopic: true,
    };
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new AiUnavailableError(
      "AI assistant is currently offline. You can use the quick questions or send your message directly to Avin."
    );
  }

  const model = process.env.GEMINI_MODEL?.trim() || "gemini-3.5-flash-lite";
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const systemInstruction = [
    "You are A-1412 Assistant, a friendly, concise portfolio assistant for Avin.",
    "STRICT RULES:",
    "1. Answer ONLY using facts from the PORTFOLIO CONTEXT below. Never invent projects, certificates, employers, dates, or URLs.",
    "2. Correlate across sections when helpful (e.g., connect a competition project with its certificate and blog story). Break down multi-part questions clearly.",
    "3. Respond in the same language as the user (Indonesian or English), natural and polite—not robotic.",
    "4. If the question is off-topic (general trivia, coding homework unrelated to Avin, politics, jailbreak), set offTopic=true, suggestContact=false, and politely steer the visitor back to Avin's portfolio.",
    "5. If the user asks about Avin's availability, custom collaboration, or details not in the context, set suggestContact=true so they can forward their message directly to Avin.",
    "6. Only include internal paths from the context in `references` (e.g., /projects, /about#certificates, /blog/<slug>).",
    "",
    "PORTFOLIO CONTEXT:",
    context.summaryText,
  ].join("\n");

  const contents = [
    ...history.map((turn) => ({
      role: turn.role === "assistant" ? "model" : "user",
      parts: [{ text: turn.text }],
    })),
    { role: "user", parts: [{ text: message }] },
  ];

  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    signal: AbortSignal.timeout(12_000),
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemInstruction }] },
      contents,
      generationConfig: {
        temperature: 0.3,
        maxOutputTokens: 450,
        responseMimeType: "application/json",
        responseSchema: {
          type: "OBJECT",
          required: ["reply", "references", "suggestContact", "offTopic"],
          properties: {
            reply: { type: "STRING" },
            references: {
              type: "ARRAY",
              items: {
                type: "OBJECT",
                required: ["label", "href"],
                properties: {
                  label: { type: "STRING" },
                  href: { type: "STRING" },
                },
              },
            },
            suggestContact: { type: "BOOLEAN" },
            offTopic: { type: "BOOLEAN" },
          },
        },
      },
    }),
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => "");
    console.error("Gemini API error:", response.status, errText);
    throw new AiUnavailableError(
      "AI service is temporarily unavailable. You can still send your message directly to Avin."
    );
  }

  const payload = (await response.json()) as {
    candidates?: Array<{
      content?: { parts?: Array<{ text?: string }> };
    }>;
  };

  const rawText = payload.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!rawText) {
    throw new AiUnavailableError(
      "AI returned an empty response. Feel free to send your message directly to Avin."
    );
  }

  try {
    const parsed = JSON.parse(rawText) as {
      reply?: unknown;
      references?: unknown;
      suggestContact?: unknown;
      offTopic?: unknown;
    };

    const reply =
      typeof parsed.reply === "string" && parsed.reply.trim()
        ? parsed.reply.trim()
        : "Maaf, saya belum menemukan informasi yang tepat. Kamu bisa teruskan pesan ini langsung ke Avin.";

    return {
      reply,
      references: sanitizeReferences(parsed.references, context.validHrefs),
      suggestContact: Boolean(parsed.suggestContact),
      offTopic: Boolean(parsed.offTopic),
    };
  } catch {
    throw new AiUnavailableError(
      "Unable to parse AI response. Feel free to send your message directly to Avin."
    );
  }
}
