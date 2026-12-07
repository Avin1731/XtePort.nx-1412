import { expect, test, type Page } from "@playwright/test";

const TEST_SECRET = process.env.E2E_AUTH_SECRET || "e2e_local_test_secret";

async function signInAs(page: Page, email: string) {
  const csrfResponse = await page.request.get("/api/auth/csrf");
  expect(csrfResponse.ok()).toBeTruthy();
  const { csrfToken } = (await csrfResponse.json()) as { csrfToken: string };

  const loginResponse = await page.request.post(
    "/api/auth/callback/e2e-credentials",
    {
      form: {
        csrfToken,
        email,
        secret: TEST_SECRET,
        json: "true",
      },
    }
  );
  expect(loginResponse.ok()).toBeTruthy();
}

test.describe("Projects multi-semester, multi-repo, certificates & blog links", () => {
  test("enforces auth and validation on semesters, projects, and certificates APIs", async ({
    page,
    request,
  }) => {
    const unauthSemester = await request.post("/api/semesters", {
      data: {
        number: 5,
        label: "Semester 5",
        startDate: "2026-09-01T00:00:00.000Z",
        endDate: "2027-01-31T00:00:00.000Z",
      },
    });
    expect(unauthSemester.status()).toBe(401);

    const unauthCert = await request.post("/api/certificates", {
      data: {
        title: "Unauthorized Cert",
        issuer: "Test",
        category: "Sertifikasi",
        issuedAt: "2026-05-01T00:00:00.000Z",
      },
    });
    expect(unauthCert.status()).toBe(401);

    await signInAs(page, "visitor@example.com");
    const nonAdminSemester = await page.request.post("/api/semesters", {
      data: {
        number: 5,
        label: "Semester 5",
        startDate: "2026-09-01T00:00:00.000Z",
        endDate: "2027-01-31T00:00:00.000Z",
      },
    });
    expect(nonAdminSemester.status()).toBe(403);

    await signInAs(page, process.env.ADMIN_EMAIL || "admin@example.com");
    const invalidDateSemester = await page.request.post("/api/semesters", {
      data: {
        number: 6,
        label: "Semester 6",
        startDate: "2027-06-01T00:00:00.000Z",
        endDate: "2027-01-01T00:00:00.000Z",
      },
    });
    expect(invalidDateSemester.status()).toBe(400);

    const duplicateSemester = await page.request.post("/api/semesters", {
      data: {
        number: 3,
        label: "Duplicate Sem 3",
        startDate: "2025-09-01T00:00:00.000Z",
        endDate: "2026-01-31T00:00:00.000Z",
      },
    });
    expect(duplicateSemester.status()).toBe(409);

    const invalidFilter = await page.request.get("/api/projects?category=Invalid");
    expect(invalidFilter.status()).toBe(400);

    const kampProjects = await page.request.get(
      "/api/projects?category=Kampus&semester=3"
    );
    expect(kampProjects.status()).toBe(200);
    const kampPayload = (await kampProjects.json()) as {
      data: Array<{
        title: string;
        semesters: Array<{ number: number }>;
        periods: Array<{ startDate: string }>;
        repos: Array<{ label: string; url: string }>;
      }>;
    };
    const pad = kampPayload.data.find(
      (item) => item.title === "PAD Multi-Semester Platform"
    );
    expect(pad).toBeDefined();
    expect(pad?.semesters.map((s) => s.number)).toEqual(
      expect.arrayContaining([3, 4])
    );
    expect(pad?.periods.length).toBeGreaterThanOrEqual(2);
    expect(pad?.repos.map((r) => r.label)).toEqual(
      expect.arrayContaining(["FE Web", "BE API"])
    );
  });

  test("renders home curated showcase, /projects filters & multi-repo, /about modal, and blog related project", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", { name: /Featured Projects/i })
    ).toBeVisible();
    await expect(page.getByText("PAD Multi-Semester Platform")).toBeVisible();
    await expect(page.getByText("Cloud Practitioner Certification")).toBeVisible();
    await expect(page.getByText("Juara 1 Civic Tech Hackathon")).toBeVisible();

    await page.goto("/projects");
    await expect(page.getByText("FE Web")).toBeVisible();
    await expect(page.getByText("BE API")).toBeVisible();

    await page.getByRole("link", { name: /^(Campus|Kampus)$/i }).click();
    await expect(page).toHaveURL(/\/projects\?.*category=Kampus/);
    await expect(page.getByText("PAD Multi-Semester Platform")).toBeVisible();
    await expect(page.getByText("CLI Starter Kit")).toHaveCount(0);

    await page.getByRole("link", { name: /^(Competition|Lomba)$/i }).click();
    await expect(page).toHaveURL(/\/projects\?.*category=Lomba/);
    await expect(page.getByText("Hackathon AI Civic")).toBeVisible();
    await expect(page.getByRole("link", { name: /Read Story/i })).toBeVisible();

    await page.getByRole("link", { name: /Read Story/i }).click();
    await expect(page).toHaveURL(/\/blog\/automated-ci-gfm-tables/);
    await expect(page.getByText(/Related Project/i)).toBeVisible();
    await expect(page.getByText("Hackathon AI Civic")).toBeVisible();

    await page.goto("/about");
    await expect(
      page.getByRole("heading", { name: /Certificates & Awards/i })
    ).toBeVisible();
    await page
      .getByRole("button", { name: /Juara 1 Civic Tech Hackathon/i })
      .click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await expect(page.getByRole("link", { name: /Verify Credential/i })).toBeVisible();
  });
});
