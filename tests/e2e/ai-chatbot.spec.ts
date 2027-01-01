import { expect, test } from "@playwright/test";

test.describe("AI RAG Portfolio Chatbot", () => {
  test("validates payload bounds and enforces rate limit on POST /api/chat", async ({
    request,
  }) => {
    const emptyRes = await request.post("/api/chat", {
      data: { message: "   " },
    });
    expect(emptyRes.status()).toBe(400);

    const tooLongRes = await request.post("/api/chat", {
      data: { message: "a".repeat(351) },
    });
    expect(tooLongRes.status()).toBe(400);

    const tooManyTurnsRes = await request.post("/api/chat", {
      data: {
        message: "Tell me about projects",
        history: Array.from({ length: 5 }, (_, i) => ({
          role: i % 2 === 0 ? "user" : "assistant",
          text: `turn ${i}`,
        })),
      },
    });
    expect(tooManyTurnsRes.status()).toBe(400);

    const statuses: number[] = [];
    for (let i = 0; i < 12; i += 1) {
      const res = await request.post("/api/chat", {
        headers: { "x-forwarded-for": "203.0.113.77" },
        data: { message: `Project kampus apa saja yang ada? (${i})` },
      });
      statuses.push(res.status());
      if (res.status() === 200) {
        const body = (await res.json()) as {
          reply: string;
          references: Array<{ label: string; href: string }>;
          suggestContact: boolean;
          offTopic: boolean;
        };
        expect(typeof body.reply).toBe("string");
        expect(Array.isArray(body.references)).toBe(true);
        expect(typeof body.suggestContact).toBe("boolean");
        expect(typeof body.offTopic).toBe("boolean");
      } else if (res.status() === 503 || res.status() === 429) {
        const errBody = (await res.json()) as {
          error: string;
          suggestContact?: boolean;
        };
        expect(typeof errBody.error).toBe("string");
        expect(errBody.suggestContact).toBe(true);
      }
    }

    expect(statuses.some((code) => code === 429)).toBe(true);
  });

  test("ChatWidget displays quick prompts, handles fallback/AI chat, and forwards message to Avin", async ({
    page,
  }) => {
    await page.goto("/");

    await page.getByRole("button", { name: "Toggle AI assistant chat" }).click();
    await expect(
      page.getByRole("button", { name: "Featured projects?" })
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Awards & certificates?" })
    ).toBeVisible();

    await page.getByRole("button", { name: "Featured projects?" }).click();
    await expect(
      page.getByRole("link", { name: "Explore Projects" })
    ).toBeVisible();

    const input = page.getByPlaceholder(/Ask about Avin's work/i);
    await input.fill("Need custom freelance timeline details");
    await page.getByRole("button", { name: "Send chat message" }).click();

    const forwardBtn = page.getByRole("button", {
      name: /Send directly to Avin/i,
    });
    await expect(forwardBtn).toBeVisible();
    await forwardBtn.click();

    await expect(
      page.getByText(/forwarded directly to Avin/i)
    ).toBeVisible();
  });
});
