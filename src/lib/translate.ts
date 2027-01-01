import { unstable_cache } from "next/cache";
import type { Locale } from "@/lib/i18n";

const MAX_CACHE_ENTRIES = 2000;
const translationCache = new Map<string, string>();

function getCacheKey(locale: Locale, text: string): string {
  return `${locale}:${text}`;
}

function setCacheEntry(key: string, value: string) {
  if (translationCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = translationCache.keys().next().value;
    if (oldestKey !== undefined) {
      translationCache.delete(oldestKey);
    }
  }
  translationCache.set(key, value);
}

const fetchGeminiTranslationsCached = unstable_cache(
  async (targetLocale: Locale, texts: string[]): Promise<string[]> => {
    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY missing");
    }

    const model = process.env.GEMINI_MODEL?.trim() || "gemini-3.5-flash-lite";
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      model
    )}:generateContent?key=${encodeURIComponent(apiKey)}`;

    const targetLanguageName =
      targetLocale === "id" ? "Indonesian (Bahasa Indonesia)" : "English";

    const systemInstruction = [
      `You are a precise translator for a software engineering portfolio. Translate each string in the input JSON array into ${targetLanguageName}.`,
      "STRICT RULES:",
      "1. Return ONLY a JSON object with shape { \"translations\": string[] } matching the exact length and order of the input array.",
      "2. If an input string is already naturally written in the target language, return it unchanged.",
      "3. Keep ALL technical terms, programming languages, frameworks, libraries, brand/project names, URLs, Markdown formatting, and code blocks (`...`, ```...```) untranslated.",
      "4. Do NOT translate developer/IT terms such as: TypeScript, JavaScript, Next.js, PostgreSQL, Drizzle, Tailwind CSS, Frontend Developer, Backend Developer, DevOps, Fullstack Developer, Software, API, REST, GraphQL, Git, root, pull, push, fork, commit, PR, merge, deploy.",
      "5. General phrases like 'Software Engineer' or descriptive sentences/blog articles/guestbook messages in any language SHOULD be translated naturally into the target language.",
    ].join("\n");

    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: AbortSignal.timeout(8_000),
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemInstruction }] },
        contents: [
          {
            role: "user",
            parts: [{ text: JSON.stringify({ texts }) }],
          },
        ],
        generationConfig: {
          temperature: 0.1,
          responseMimeType: "application/json",
        },
      }),
    });

    if (!response.ok) {
      throw new Error(`Gemini translate failed: ${response.status}`);
    }

    const data = (await response.json()) as {
      candidates?: Array<{
        content?: { parts?: Array<{ text?: string }> };
      }>;
    };

    const rawText =
      data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ?? "";
    if (!rawText) {
      throw new Error("Empty Gemini translation response");
    }

    const parsed = JSON.parse(rawText) as { translations?: unknown[] };
    const translations = Array.isArray(parsed.translations)
      ? parsed.translations
      : null;

    if (!translations || translations.length !== texts.length) {
      throw new Error("Mismatched translation length");
    }

    return translations.map((item, idx) =>
      typeof item === "string" && item.trim().length > 0 ? item : texts[idx]
    );
  },
  ["gemini-translate-batch"],
  { revalidate: 86_400 }
);

/**
 * Translates an array of dynamic strings (titles, descriptions, blog posts,
 * guestbook messages in any language) into the active locale (`en` or `id`)
 * using Gemini with L1 in-memory cache, L2 Next.js Data Cache, and safe fallback.
 */
export async function translateBatch(
  texts: Array<string | null | undefined>,
  targetLocale: Locale
): Promise<string[]> {
  const normalized = texts.map((item) => item ?? "");
  if (normalized.every((item) => item.trim().length === 0)) {
    return normalized;
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return normalized;
  }

  const missingIndices: number[] = [];
  const missingTexts: string[] = [];
  const uniqueMissingMap = new Map<string, number>();
  const results = [...normalized];

  normalized.forEach((text, index) => {
    const trimmed = text.trim();
    if (!trimmed) {
      results[index] = text;
      return;
    }

    const cached = translationCache.get(getCacheKey(targetLocale, text));
    if (cached !== undefined) {
      results[index] = cached;
      return;
    }

    if (!uniqueMissingMap.has(text)) {
      uniqueMissingMap.set(text, missingTexts.length);
      missingTexts.push(text);
    }
    missingIndices.push(index);
  });

  if (missingTexts.length === 0) {
    return results;
  }

  try {
    const translations = await fetchGeminiTranslationsCached(
      targetLocale,
      missingTexts
    );

    missingTexts.forEach((sourceText, idx) => {
      const translated = translations[idx];
      if (typeof translated === "string" && translated.trim().length > 0) {
        setCacheEntry(getCacheKey(targetLocale, sourceText), translated);
      }
    });

    for (const originalIdx of missingIndices) {
      const sourceText = normalized[originalIdx];
      const cached = translationCache.get(getCacheKey(targetLocale, sourceText));
      if (cached !== undefined) {
        results[originalIdx] = cached;
      }
    }

    return results;
  } catch {
    return results;
  }
}
