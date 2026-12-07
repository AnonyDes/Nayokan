import { expect, test, type Page } from "@playwright/test";

// Startup Centre site (startup.nayokan.org) smoke + journeys.

const go = (page: Page, path: string) => page.goto(path);

test.describe("startup routes", () => {
  const routes = [
    "/",
    "/programme",
    "/how-to-apply",
    "/opportunities",
    "/about",
    "/contact",
    "/mentors",
    "/portfolio",
    "/apply",
    "/apply/success",
    "/privacy",
    "/terms",
  ];

  for (const path of routes) {
    test(`${path} returns 200`, async ({ page }) => {
      const res = await go(page, path);
      expect(res?.status()).toBe(200);
      await expect(page.locator("[data-site='startup']")).toBeVisible();
      await expect(page.locator("h1, h2").first()).toBeVisible();
    });
  }

  test("unknown route 404s", async ({ page }) => {
    const res = await go(page, "/definitely-not-a-page");
    expect(res?.status()).toBe(404);
  });

  test("sitemap lists the portfolio but no unconsented venture pages", async ({ request, baseURL }) => {
    // Fixture ventures have unconfirmed names, so none may be published.
    const host = new URL(baseURL!).host;
    const ip = `http://127.0.0.1:${host.split(":")[1]}`;
    const res = await request.get(`${ip}/sitemap.xml`, { headers: { host } });
    expect(res.status()).toBe(200);
    const xml = await res.text();
    expect(xml).toContain("/portfolio");
    expect(xml).not.toContain("/portfolio/");
  });

  test("sitemap lists the new pages and drops the merged ones", async ({ request, baseURL }) => {
    const host = new URL(baseURL!).host;
    const ip = `http://127.0.0.1:${host.split(":")[1]}`;
    const xml = await (await request.get(`${ip}/sitemap.xml`, { headers: { host } })).text();
    for (const p of ["/how-to-apply", "/about", "/contact"]) expect(xml).toContain(p);
    for (const p of ["/commercialization", "/university-partnerships", "/programmes"]) expect(xml).not.toContain(p);
  });

  test("robots.txt points at the startup sitemap", async ({ request, baseURL }) => {
    const host = new URL(baseURL!).host;
    const ip = `http://127.0.0.1:${host.split(":")[1]}`;
    const res = await request.get(`${ip}/robots.txt`, { headers: { host } });
    expect(res.status()).toBe(200);
    expect(await res.text()).toContain("startup.nayokan");
  });
});

test.describe("startup structure", () => {
  // Merged pages redirect to the section that replaced them (next.config.ts).
  const redirects: [string, string][] = [
    ["/programmes", "/programme"],
    ["/commercialization", "/programme#pathway"],
    ["/university-partnerships", "/about#higher-institutes"],
  ];
  for (const [from, to] of redirects) {
    test(`${from} redirects to ${to}`, async ({ page }) => {
      const res = await go(page, from);
      expect(res?.status()).toBe(200);
      const url = new URL(page.url());
      expect(`${url.pathname}${url.hash}`).toBe(to);
    });
  }

  test("the pathway is defined once, on /programme#pathway", async ({ page }) => {
    await go(page, "/programme");
    const pathway = page.locator("#pathway");
    await expect(pathway).toBeVisible();
    await expect(pathway.locator(".milestone-card")).toHaveCount(6);
  });

  test("home: two routes, pathway summary with the same count, dates, contact strip", async ({ page }) => {
    await go(page, "/");
    const routes = page.locator("#routes .cohort-card");
    await expect(routes).toHaveCount(2);
    for (const href of await routes.evaluateAll((els) => els.map((e) => e.getAttribute("href")))) {
      expect(href).toBe("/apply");
    }
    await expect(page.locator("#pathway-summary .pipeline-stage")).toHaveCount(6);
    await expect(page.locator('#pathway-summary a[href="/programme#pathway"]')).toBeVisible();
    await expect(page.locator("#dates")).toBeVisible();
    await expect(page.locator(".contact-strip")).toBeVisible();
    // Portfolio and higher institutes moved off the home page.
    await expect(page.locator("#higher-institutes")).toHaveCount(0);
    await expect(page.locator(".portfolio")).toHaveCount(0);
  });

  test("how to apply: eligibility, criteria note, steps, dates, what to prepare", async ({ page }) => {
    await go(page, "/how-to-apply");
    for (const id of ["eligibility", "criteria", "steps", "dates", "prepare"]) {
      await expect(page.locator(`#${id}`)).toBeVisible();
    }
    await expect(page.locator("#prepare .deliver-card")).toHaveCount(6);
    await expect(page.locator('main a[href="/apply"]').first()).toBeVisible();
    await expect(page.locator('main a[href="/contact"]').first()).toBeVisible();
    await expect(page.locator("main")).not.toContainText(/\btbc\b/i);
  });

  test("about: higher institutes section and links to mentors and portfolio", async ({ page }) => {
    await go(page, "/about");
    await expect(page.locator("#higher-institutes")).toBeVisible();
    await expect(page.locator('main a[href="/mentors"]').first()).toBeVisible();
    await expect(page.locator('main a[href="/portfolio"]').first()).toBeVisible();
  });

  test("contact: details first, then the enquiry route", async ({ page }) => {
    await go(page, "/contact");
    await expect(page.locator(".contact-details")).toBeVisible();
    const form = page.locator("#form");
    await expect(form).toBeVisible();
    await expect(form.locator('a[href*="/contact#form"]')).toBeVisible();
  });

  test("main menu leaves out Portfolio and Mentors", async ({ page }) => {
    await go(page, "/");
    const header = page.locator("header").first();
    await expect(header.getByRole("link", { name: /^Portfolio$/ })).toHaveCount(0);
    await expect(header.getByRole("link", { name: /^Mentors$/ })).toHaveCount(0);
  });
});

test.describe("startup journeys", () => {
  test("opportunities table filters by category", async ({ page }) => {
    await go(page, "/opportunities");
    await expect(page.locator(".opp-row").first()).toBeVisible();
    const count = await page.locator(".opp-row").count();
    await page.getByRole("button", { name: /Funding/ }).click();
    const filtered = await page.locator(".opp-row").count();
    expect(filtered).toBeLessThan(count);
    expect(filtered).toBeGreaterThan(0);
  });

  test("unconsented ventures are not published", async ({ page }) => {
    await go(page, "/portfolio");
    await expect(page.locator('a[href^="/portfolio/"]')).toHaveCount(0);
    await expect(page.getByText("Published with consent").first()).toBeVisible();
    const res = await go(page, "/portfolio/agri-processing-venture");
    expect(res?.status()).toBe(404);
  });

  test("six-step innovator application renders", async ({ page }) => {
    await go(page, "/apply");
    await expect(page.locator(".form-progress")).toBeVisible();
    await expect(page.getByText(/Step 01 · Applicant/i).first()).toBeVisible();
    await page.getByRole("button", { name: /Continue to Step 02/i }).click();
    await expect(page.getByText(/Step 02 · Institution/i).first()).toBeVisible();
  });

  test("application blocks submit without required consent", async ({ page }) => {
    await go(page, "/apply");
    for (let i = 0; i < 5; i++) {
      await page.getByRole("button", { name: /Continue to Step/i }).click();
    }
    await page.getByRole("button", { name: /Submit application/i }).click();
    await expect(page.getByRole("checkbox", { name: /may review this submission/ })).toBeFocused();
  });
});
