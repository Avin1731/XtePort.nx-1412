import { expect, test } from "@playwright/test";

test.describe("Internationalization (EN/ID) & Language Toggle", () => {
  test("defaults to English and switches persistently between EN and ID", async ({
    page,
  }) => {
    await page.goto("/");

    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.getByRole("link", { name: "Projects" }).first()).toBeVisible();
    await expect(page.getByRole("link", { name: "About" }).first()).toBeVisible();

    const toggle = page.getByRole("button", { name: /Switch language/i });
    await expect(toggle).toBeVisible();
    await toggle.click();

    await expect(page.locator("html")).toHaveAttribute("lang", "id");
    await expect(page.getByRole("link", { name: "Tentang" }).first()).toBeVisible();
    await expect(page.getByRole("link", { name: "Proyek" }).first()).toBeVisible();
    await expect(page.getByRole("link", { name: "Buku Tamu" }).first()).toBeVisible();

    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("lang", "id");
    await expect(page.getByRole("link", { name: "Tentang" }).first()).toBeVisible();

    await page.goto("/about");
    await expect(
      page.getByRole("heading", { name: /Aktivitas GitHub/i })
    ).toBeVisible();

    await page.setViewportSize({ width: 390, height: 844 });
    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(hasOverflow).toBe(false);

    await page
      .getByRole("button", { name: /Open navigation menu|Buka menu navigasi/i })
      .click();
    await page
      .getByRole("dialog")
      .getByRole("button", { name: /Switch language|Ganti bahasa/i })
      .click();
    await page.keyboard.press("Escape");
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(
      page.getByRole("heading", { name: /GitHub Activity/i })
    ).toBeVisible();
  });
});
