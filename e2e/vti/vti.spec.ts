import { expect, test, type Page } from "@playwright/test";

// VTI site (vti.nayokan.org) smoke + application journey.

const go = (page: Page, path: string) => page.goto(path);

test.describe("vti routes", () => {
  const routes = [
    "/",
    "/programmes",
    "/programmes/agro-industrialization-export-systems-market-access",
    "/programmes/local-manufacturing-sustainable-construction",
    "/how-to-join",
    "/about",
    "/contact",
    "/apply",
    "/apply/success",
    "/privacy",
    "/terms",
  ];

  for (const path of routes) {
    test(`${path} returns 200`, async ({ page }) => {
      const res = await go(page, path);
      expect(res?.status()).toBe(200);
      await expect(page.locator("[data-site='vti']")).toBeVisible();
      await expect(page.locator("h1, h2").first()).toBeVisible();
    });
  }

  test("unknown route 404s", async ({ page }) => {
    const res = await go(page, "/definitely-not-a-page");
    expect(res?.status()).toBe(404);
  });

  test("sitemap lists the new pages and programme URLs, not the retired cluster pages", async ({ request, baseURL }) => {
    const host = new URL(baseURL!).host;
    const ip = `http://127.0.0.1:${host.split(":")[1]}`;
    const res = await request.get(`${ip}/sitemap.xml`, { headers: { host } });
    expect(res.status()).toBe(200);
    const body = await res.text();
    expect(body).toContain("/programmes/");
    for (const path of ["/how-to-join", "/about", "/contact"]) expect(body).toContain(path);
    expect(body).not.toContain("/clusters");
  });

  test("retired cluster URLs redirect to the clusters section on About", async ({ request, baseURL }) => {
    const host = new URL(baseURL!).host;
    const ip = `http://127.0.0.1:${host.split(":")[1]}`;
    for (const path of ["/clusters", "/clusters/agri-food-production"]) {
      const res = await request.get(`${ip}${path}`, { headers: { host }, maxRedirects: 0 });
      expect(res.status(), path).toBeGreaterThanOrEqual(301);
      expect(res.status(), path).toBeLessThanOrEqual(308);
      expect(res.headers()["location"], path).toMatch(/\/about#clusters$/);
    }
  });

  test("robots.txt points at the vti sitemap", async ({ request, baseURL }) => {
    const host = new URL(baseURL!).host;
    const ip = `http://127.0.0.1:${host.split(":")[1]}`;
    const res = await request.get(`${ip}/robots.txt`, { headers: { host } });
    expect(res.status()).toBe(200);
    expect(await res.text()).toContain("vti.nayokan");
  });
});

const AGRO = "agro-industrialization-export-systems-market-access";
const MANUFACTURING = "local-manufacturing-sustainable-construction";

test.describe("vti programme catalogue", () => {
  test("lists the two training offerings and no retired demo programmes", async ({ page }) => {
    await go(page, "/programmes");
    const cards = page.locator("a.ed-card");
    await expect(cards).toHaveCount(2);
    await expect(page.getByRole("heading", { name: "Local Manufacturing & Sustainable Construction", level: 3 })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Agro-Industrialization, Export Systems & Market Access", level: 3 })).toBeVisible();
    const text = await page.locator("main").innerText();
    for (const retired of ["Professional Growth Engineering", "Skills for Industrialisation", "Hospitality Operations", "Industry Application Certification"]) {
      expect(text).not.toContain(retired);
    }
  });

  test("each card links to a working detail page", async ({ page }) => {
    for (const slug of [AGRO, MANUFACTURING]) {
      await go(page, "/programmes");
      await page.locator(`a.ed-card[href="/programmes/${slug}"]`).click();
      await expect(page).toHaveURL(new RegExp(`/programmes/${slug}$`));
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    }
  });

  test("detail pages never present unconfirmed facts as real", async ({ page }) => {
    for (const slug of [AGRO, MANUFACTURING]) {
      await go(page, `/programmes/${slug}`);
      const text = await page.locator("main").innerText();
      expect(text, slug).not.toMatch(/export station|million fcfa|guaranteed (income|contract)|\btbc\b|to be confirmed|\bdemo\b/i);
      // No programme is open, so there is no apply button, only interest registration on /apply.
      await expect(page.getByRole("link", { name: /^Apply to/ })).toHaveCount(0);
      const interest = page.getByRole("link", { name: /Register interest/ }).first();
      await expect(interest).toBeVisible();
      await expect(interest).toHaveAttribute("href", "/apply#form");
      // "Where this connects" no longer points at the retired cluster pages.
      await expect(page.locator('main a[href^="/clusters"]')).toHaveCount(0);
    }
  });

  test("the agro-industrialization page states that training is not a guarantee", async ({ page }) => {
    await go(page, `/programmes/${AGRO}`);
    await expect(page.getByText(/does not itself mean regulatory approval/i)).toBeVisible();
  });

  test("retired programme URLs redirect instead of 404ing", async ({ request, baseURL }) => {
    const host = new URL(baseURL!).host;
    const ip = `http://127.0.0.1:${host.split(":")[1]}`;
    const get = (path: string) => request.get(`${ip}${path}`, { headers: { host }, maxRedirects: 0 });
    const retired = await get("/programmes/professional-growth-engineering");
    expect(retired.status()).toBe(308);
    expect(retired.headers()["location"]).toBe("/programmes");
    const agri = await get("/programmes/agri-food-post-harvest");
    expect(agri.status()).toBe(308);
    expect(agri.headers()["location"]).toBe(`/programmes/${AGRO}`);
  });
});

test.describe("vti structure", () => {
  test("overview: hero, programmes, how to join, location, contact strip, and no form", async ({ page }) => {
    await go(page, "/");
    const main = page.locator("main");
    await expect(main.locator("#programmes a.ed-card")).toHaveCount(2);
    await expect(main.locator("#how-to-join .rail-step")).toHaveCount(4);
    await expect(main.locator('#how-to-join a[href="/how-to-join"]')).toBeVisible();
    await expect(main.locator("#location")).toContainText("Yaoundé");
    await expect(main.locator(".contact-strip")).toBeVisible();
    await expect(main.locator("form")).toHaveCount(0);
    await expect(main.locator('a[href^="/clusters"]')).toHaveCount(0);
  });

  test("how to join covers eligibility, steps, dates and fees without inventing them", async ({ page }) => {
    await go(page, "/how-to-join");
    const main = page.locator("main");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(/how to join/i);
    for (const id of ["#join-eligibility", "#join-steps", "#join-dates", "#join-documents"]) {
      await expect(main.locator(id)).toBeVisible();
    }
    await expect(main.locator("#join-dates .publishing-note")).toContainText(/fees/i);
    await expect(main.locator('a[href="/apply"]').first()).toBeVisible();
    await expect(main.locator('a[href="/contact"]').first()).toBeVisible();
    const text = await main.innerText();
    expect(text).not.toMatch(/\btbc\b|to be confirmed|fcfa|xaf/i);
  });

  test("about has the clusters section listing every cluster", async ({ page }) => {
    await go(page, "/about");
    const clusters = page.locator("main #clusters");
    await expect(clusters).toBeVisible();
    await expect(clusters.locator(".cluster-card")).toHaveCount(6);
    await expect(clusters.getByRole("heading", { name: "Agri-food & Production" })).toBeVisible();
    await expect(page.locator("main #pathway")).toBeVisible();
    await expect(page.locator("main #location")).toContainText("Yaoundé");
  });

  test("contact shows details first, then the enquiry form at #form", async ({ page }) => {
    await go(page, "/contact");
    const main = page.locator("main");
    await expect(main.locator(".contact-details")).toBeVisible();
    await expect(main.locator("#form form")).toHaveCount(1);
    const detailsBox = await main.locator(".contact-details").boundingBox();
    const formBox = await main.locator("#form").boundingBox();
    expect(detailsBox!.y).toBeLessThan(formBox!.y);
    const options = await main.locator("#fp option:not([disabled])").allInnerTexts();
    expect(options).toContain("General question");
  });
});

test.describe("vti interest and application", () => {
  test("apply says applications are not currently open and carries the waitlist form", async ({ page }) => {
    await go(page, "/apply");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(/not currently open/i);
    await expect(page.locator("main form")).toHaveCount(1);
    await page.getByRole("link", { name: /Register interest/ }).first().click();
    await expect(page).toHaveURL(/\/apply#form$/);
    await expect(page.locator("#form form")).toBeVisible();
  });

  test("the interest form offers exactly the two current programmes", async ({ page }) => {
    await go(page, "/apply");
    const options = await page.locator("#fp option:not([disabled])").allInnerTexts();
    expect(options).toEqual([
      "Local Manufacturing & Sustainable Construction",
      "Agro-Industrialization, Export Systems & Market Access",
    ]);
  });

  test("the only interest forms on the site are on /apply and /contact", async ({ page }) => {
    for (const path of ["/", "/programmes", "/how-to-join", "/about"]) {
      await go(page, path);
      await expect(page.locator("main form"), path).toHaveCount(0);
    }
  });
});
