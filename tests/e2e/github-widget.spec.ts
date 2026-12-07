import { expect, test } from "@playwright/test";

test.describe("Multi-account GitHub activity widget and unified social links", () => {
  test("validates limit parameter and returns structured payload on GET /api/github/activity", async ({
    request,
  }) => {
    const zeroLimit = await request.get("/api/github/activity?limit=0");
    expect(zeroLimit.status()).toBe(400);

    const highLimit = await request.get("/api/github/activity?limit=15");
    expect(highLimit.status()).toBe(400);

    const res = await request.get("/api/github/activity?limit=5");
    expect([200, 503]).toContain(res.status());

    if (res.status() === 200) {
      const cacheHeader = res.headers()["cache-control"] || "";
      expect(cacheHeader).toContain("no-store");

      const body = (await res.json()) as {
        available: boolean;
        accounts: Array<{ username: string; profileUrl: string }>;
        updatedRepos: Array<{ fullName: string; url: string }>;
        fetchedAt: string;
      };
      expect(Array.isArray(body.accounts)).toBe(true);
      expect(body.accounts.map((a) => a.username)).toEqual(
        expect.arrayContaining(["Avin1731", "Xte-1412"])
      );
      for (const repo of body.updatedRepos) {
        expect(repo.fullName).toMatch(/^[^/]+\/[^/]+$/);
      }
    }
  });

  test("renders unified social links on / and multi-account GitHub widget on /about cleanly", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(
      page.locator('a[href="https://www.linkedin.com/in/avinpaliling/"]').first()
    ).toBeVisible();
    await expect(
      page.locator('a[href="https://www.threads.com/@vinx177"]').first()
    ).toBeVisible();
    await expect(
      page.locator('a[href="https://www.instagram.com/vinx177/"]').first()
    ).toBeVisible();
    await expect(
      page
        .locator('a[href="https://discordapp.com/users/819799820549095464"]')
        .first()
    ).toBeVisible();
    await expect(
      page.locator('a[href="mailto:avinpaliling2004@gmail.com"]').first()
    ).toBeVisible();

    await page.goto("/about");
    await expect(
      page.getByRole("heading", { name: /GitHub Activity/i })
    ).toBeVisible();
    await expect(
      page.locator('a[href="https://github.com/Avin1731"]').first()
    ).toBeVisible();
    await expect(
      page.locator('a[href="https://github.com/Xte-1412"]').first()
    ).toBeVisible();

    await page.setViewportSize({ width: 390, height: 844 });
    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(hasOverflow).toBe(false);
  });
});
