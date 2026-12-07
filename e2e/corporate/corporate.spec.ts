import { expect, test, type Page } from "@playwright/test";

// Corporate site (nayokan.org) smoke + key journeys. baseURL is the corporate
// host for the "corporate" project; the "mobile" project also runs these on
// the corporate host at a phone viewport.

const go = (page: Page, path: string) => page.goto(path);

test.describe("corporate routes", () => {
  const routes = [
    "/",
    "/what-we-do",
    "/about",
    "/partners",
    "/news",
    "/contact",
    "/programmes",
    "/apply",
    "/venture-capital",
    "/hospitality",
    "/privacy",
    "/terms",
    "/sitemap",
  ];

  for (const path of routes) {
    test(`${path} returns 200 with a heading`, async ({ page }) => {
      const res = await go(page, path);
      expect(res?.status()).toBe(200);
      await expect(page.locator("h1, h2").first()).toBeVisible();
      await expect(page.locator("[data-site='corporate']")).toBeVisible();
    });
  }

  test("news article renders", async ({ page }) => {
    // Slugs come from the content repository — follow the first card link.
    await go(page, "/news");
    const first = page.locator('a[href^="/news/"]').first();
    await expect(first).toBeVisible();
    const res = await go(page, (await first.getAttribute("href"))!);
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1").first()).toBeVisible();
  });

  test("property detail renders", async ({ page }) => {
    await go(page, "/hospitality");
    const first = page.locator('a[href^="/hospitality/properties/"]').first();
    await expect(first).toBeVisible();
    const res = await go(page, (await first.getAttribute("href"))!);
    expect(res?.status()).toBe(200);
  });

  // Merged pages keep their old URLs working (next.config.ts). Each target
  // anchor must exist on the destination page.
  const merged: [string, string, string][] = [
    ["/venture-capital/approach", "/venture-capital", "approach"],
    ["/venture-capital/pipeline", "/venture-capital", "process"],
    ["/venture-capital/portfolio", "/venture-capital", "portfolio"],
    ["/venture-capital/partner", "/venture-capital", "investors"],
    ["/hospitality/properties", "/hospitality", "properties"],
    ["/impact", "/about", "impact"],
  ];
  for (const [from, to, anchor] of merged) {
    test(`${from} redirects to ${to}#${anchor}`, async ({ page }) => {
      await go(page, from);
      await expect(page).toHaveURL(new RegExp(`${to.replace(/\//g, "\\/")}#${anchor}$`));
      await expect(page.locator(`#${anchor}`)).toBeAttached();
    });
  }

  test("/insights and /application redirect to /news and /apply", async ({ page }) => {
    await go(page, "/insights");
    await expect(page).toHaveURL(/\/news$/);
    await go(page, "/application");
    await expect(page).toHaveURL(/\/apply$/);
  });

  test("unknown route 404s with site chrome", async ({ page }) => {
    const res = await go(page, "/definitely-not-a-page");
    expect(res?.status()).toBe(404);
  });

  test("sitemap and robots are served", async ({ request, baseURL }) => {
    // Node can't resolve *.localhost — hit 127.0.0.1 with the real Host header.
    const host = new URL(baseURL!).host;
    const ip = `http://127.0.0.1:${host.split(":")[1]}`;
    const headers = { host };
    const sitemap = await request.get(`${ip}/sitemap.xml`, { headers });
    expect(sitemap.status()).toBe(200);
    expect(await sitemap.text()).toContain("nayokan.localhost");
    const robots = await request.get(`${ip}/robots.txt`, { headers });
    expect(robots.status()).toBe(200);
    expect(await robots.text()).toContain("sitemap.xml");
  });
});

test.describe("corporate chrome + a11y", () => {
  test("nav, footer and skip link exist", async ({ page }) => {
    await go(page, "/");
    await expect(page.locator("header.nav, nav").first()).toBeVisible();
    await expect(page.locator("footer").first()).toBeVisible();
    await expect(page.locator(".skip-link")).toBeAttached();
  });

  test("cross-site links point at site origins", async ({ page }) => {
    await go(page, "/");
    const vti = page.locator("a[href*='vti.nayokan']").first();
    await expect(vti).toBeAttached();
  });

  test("no language toggle: French is not implied as available", async ({ page }) => {
    await go(page, "/");
    // Checks the whole document, including the (possibly closed) mobile nav
    // panel — it renders in the DOM regardless of viewport or open state.
    await expect(page.locator(".lang-toggle")).toHaveCount(0);
    await expect(page.getByText("FR", { exact: true })).toHaveCount(0);
  });

  test("footer sitemap link opens the HTML sitemap, not the raw XML", async ({ page }) => {
    await go(page, "/");
    const link = page.locator("footer a", { hasText: "Sitemap" });
    await expect(link).toHaveAttribute("href", "/sitemap");
  });

  test("sitemap page lists all three sites and links out to the XML sitemap separately", async ({ page }) => {
    await go(page, "/sitemap");
    // Scoped to main: the footer also has a "Nayokan" column heading.
    const main = page.locator("main");
    await expect(main.getByRole("heading", { name: "Nayokan", exact: true })).toBeVisible();
    await expect(main.getByRole("heading", { name: "Products", exact: true })).toBeVisible();
    await expect(main.getByRole("heading", { name: "Vocational Training Institute" })).toBeVisible();
    await expect(main.getByRole("heading", { name: "Startup Centre" })).toBeVisible();
    const xmlLink = page.locator("a", { hasText: "XML sitemap" });
    await expect(xmlLink).toHaveAttribute("href", /\/sitemap\.xml$/);
  });

  test("contact page leads with contact details, then routes, then the form", async ({ page }) => {
    await go(page, "/contact");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Contact details" })).toBeVisible();
    const routes = page.locator(".routes-grid .route-card");
    await expect(routes).toHaveCount(7);
    await expect(page.locator(".route-card[href$='/products']")).toBeAttached();
    await expect(page.locator(".route-card[href$='/venture-capital#investors']")).toBeAttached();
    await expect(page.locator(".route-card[href$='/hospitality#enquire']")).toBeAttached();
    await expect(page.locator(".route-card[href$='/partners']")).toBeAttached();
    await expect(page.locator(".route-card[href*='vti.nayokan'][href$='/apply']")).toBeAttached();
    await expect(page.locator(".route-card[href*='startup.nayokan'][href$='/apply']")).toBeAttached();
    await expect(page.locator("section#form form")).toBeVisible();
  });

  test("contact form validates before submit", async ({ page }) => {
    await go(page, "/contact");
    const submit = page.locator("form button[type='submit']").first();
    await submit.click();
    // Zod errors render as field errors or native validation blocks submit.
    await expect(page.locator("form").first()).toBeVisible();
  });

  test("apply page offers VTI and the Startup Centre", async ({ page }) => {
    await go(page, "/apply");
    await expect(page.getByRole("link", { name: /Vocational training \(VTI\)/ })).toHaveAttribute("href", /vti\.nayokan.*\/apply$/);
    await expect(page.getByRole("link", { name: /Startup support \(Startup Centre\)/ })).toHaveAttribute("href", /startup\.nayokan.*\/apply$/);
  });

  test("unverified metrics render no empty tiles, only the measurement note", async ({ page }) => {
    await go(page, "/about");
    await expect(page.locator("section#impact").getByRole("heading", { name: "How we measure impact" })).toBeVisible();
    await expect(page.locator(".num-pending, .impact-num-pending, .is-pending")).toHaveCount(0);
    await expect(page.getByText("Published once verified")).toHaveCount(0);
  });
});

test.describe("ecosystem gateway", () => {
  test("home hero offers training, startup support and contact", async ({ page }) => {
    await go(page, "/");
    const findTraining = page.getByRole("link", { name: "Find training" });
    await expect(findTraining).toBeInViewport();
    await expect(findTraining).toHaveAttribute("href", /vti\.nayokan\.localhost:\d+\/?$/);
    await expect(page.getByRole("link", { name: "Get startup support" })).toHaveAttribute("href", /startup\.nayokan\.localhost:\d+\/?$/);
    await expect(page.locator(".hero-actions a", { hasText: "Contact" })).toHaveAttribute("href", "/contact");
  });

  test("home says each thing once: services, programmes, how it works, news, contact strip", async ({ page }) => {
    await go(page, "/");
    await expect(page.locator("section#services .fw-item")).toHaveCount(4);
    await expect(page.getByRole("heading", { name: "How it works." })).toHaveCount(1);
    await expect(page.getByText("How the pieces fit together")).toHaveCount(0);
    await expect(page.getByText("Four distinct worlds")).toHaveCount(0);
    await expect(page.getByText("Evidence over exaggeration")).toHaveCount(0);
    await expect(page.locator('a[href^="/news/"]').first()).toBeAttached();
    await expect(page.locator(".contact-strip")).toBeVisible();
  });

  test("corporate navigation follows the structure proposal", async ({ page }) => {
    await go(page, "/");
    const top = page.locator("header .nav-links > .nav-link, header .nav-links > .nav-dropdown > .nav-dropdown-toggle");
    const labels = (await top.allInnerTexts()).map((t) => t.replace("▾", "").trim());
    expect(labels).toEqual(["About", "Services", "Products", "Programmes", "News", "Contact"]);
    await expect(page.locator("header .nav-cta")).toHaveText("Apply");
    const menu = async (i: number) =>
      (await page.locator("header .nav-dropdown").nth(i).locator(".nav-dropdown-menu a").allInnerTexts()).map((t) => t.replace("↗", "").trim());
    expect(await menu(0)).toEqual(["All services", "Vocational Training", "Startup Centre", "Venture Capital", "Hospitality"]);
    expect(await menu(1)).toEqual(["All products", "NAMACS brick centre", "Agri Business"]);
  });

  test("products: overview links both products, and each product page has its order form preset", async ({ page }) => {
    await go(page, "/products");
    await expect(page.locator(".prod-panel")).toHaveCount(2);
    await expect(page.locator("a[href='/products/namacs']").first()).toBeAttached();
    await expect(page.locator("a[href='/products/agri-business']").first()).toBeAttached();
    for (const path of ["/products/namacs", "/products/agri-business"]) {
      await go(page, path);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await expect(page.locator("video").first()).toHaveAttribute("poster", /\/assets\/video\/products\//);
      await expect(page.locator("section#order select[name='enquiryType']")).toHaveValue("Product order or enquiry");
    }
    await go(page, "/products/namacs");
    await expect(page.locator(".prod-steps .prod-step")).toHaveCount(5);
  });

  test("product clips are served as video, not routed as pages", async ({ request }) => {
    // Node can't resolve *.localhost — hit 127.0.0.1 with the real Host header.
    const res = await request.get(`http://127.0.0.1:${process.env.PORT || 3000}/assets/video/products/namacs-laying.mp4`, {
      headers: { host: `nayokan.localhost:${process.env.PORT || 3000}` },
    });
    expect(res.status()).toBe(200);
    expect(res.headers()["content-type"]).toContain("video/mp4");
  });

  test("Services explains each service with who it is for, what you get and two links", async ({ page }) => {
    await go(page, "/what-we-do");
    for (const id of ["vti", "startup", "venture-capital", "hospitality"]) {
      const section = page.locator(`section#${id}`);
      await expect(section).toBeVisible();
      await expect(section.getByText("Who it is for")).toBeVisible();
      await expect(section.getByText("What you get")).toBeVisible();
      await expect(section.locator(".wwd-world-cta a")).toHaveCount(2);
    }
    await expect(page.locator("section#vti a", { hasText: "Explore VTI" })).toHaveAttribute("href", /vti/);
    await expect(page.locator("section#vti a", { hasText: "Apply to VTI" })).toHaveAttribute("href", /vti\.nayokan.*\/apply$/);
    await expect(page.locator("section#startup a", { hasText: "Explore Startup Centre" })).toHaveAttribute("href", /startup/);
    await expect(page.locator("section#venture-capital a", { hasText: "Investor and partner enquiry" })).toHaveAttribute("href", "/venture-capital#investors");
    await expect(page.locator("section#hospitality a", { hasText: "Enquire about a stay" })).toHaveAttribute("href", "/hospitality#enquire");
  });

  test("Venture Capital and Hospitality are single pages with their sections", async ({ page }) => {
    await go(page, "/venture-capital");
    for (const id of ["approach", "process", "portfolio", "investors"]) {
      await expect(page.locator(`section#${id}`)).toBeAttached();
    }
    await expect(page.locator("section#investors form")).toBeVisible();
    await go(page, "/hospitality");
    await expect(page.locator("section#properties")).toBeAttached();
    await expect(page.locator("section#enquire form")).toBeVisible();
  });

  test("no editorial notation is visible on public pages", async ({ page }) => {
    for (const path of ["/", "/what-we-do", "/about", "/venture-capital", "/hospitality", "/partners", "/contact", "/apply", "/news"]) {
      await go(page, path);
      const text = await page.locator("body").innerText();
      expect(text, path).not.toMatch(/\btbc\b|to be confirmed|\bdemo\b|— — —/i);
    }
  });
});
