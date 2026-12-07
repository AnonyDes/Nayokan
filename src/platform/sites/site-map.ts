import { siteUrl } from "./registry";
import type { SiteId } from "./types";
import { STARTUP_CENTRE_COPY } from "@/platform/content/worlds";

// The public sitemap page's structure: the section pages of all three sites,
// grouped for a human reader. This is deliberately curated, not generated —
// a sitemap page lists where the site's sections are, not every dynamic leaf
// (each programme, cluster, article, property or portfolio venture). Those
// are reached from their own directory pages, linked below.
//
// Kept separate from the XML sitemaps (app/**/sitemap.ts), which are for
// search engines and do enumerate every dynamic page.

export interface SiteMapLink {
  label: string;
  href: string;
  desc?: string;
}

export interface SiteMapGroup {
  heading: string;
  /** Cross-site links play the world-entry transition. */
  world?: Exclude<SiteId, "corporate">;
  links: SiteMapLink[];
}

export function buildSiteMap(): SiteMapGroup[] {
  // Mirrors the approved structure (docs/architecture/ia-proposal.md).
  return [
    {
      heading: "Nayokan",
      links: [
        { label: "Home", href: siteUrl("corporate", "/"), desc: "What Nayokan is and where to go next" },
        { label: "About", href: siteUrl("corporate", "/about"), desc: "Mission, leadership, timeline and how we measure impact" },
        { label: "Services", href: siteUrl("corporate", "/what-we-do"), desc: "Training, startup support, investment and hospitality" },
        { label: "Programmes", href: siteUrl("corporate", "/programmes"), desc: "Every programme, with its status and dates" },
        { label: "News", href: siteUrl("corporate", "/news"), desc: "Announcements, cohorts, calls and events" },
        { label: "Partners", href: siteUrl("corporate", "/partners"), desc: "How Nayokan works with institutional partners" },
        { label: "Apply", href: siteUrl("corporate", "/apply"), desc: "Choose where to apply: VTI or the Startup Centre" },
        { label: "Contact", href: siteUrl("corporate", "/contact"), desc: "Contact details, who to contact for what, and the enquiry form" },
        { label: "Privacy", href: siteUrl("corporate", "/privacy") },
        { label: "Terms", href: siteUrl("corporate", "/terms") },
      ],
    },
    {
      heading: "Venture Capital",
      links: [
        { label: "Venture Capital", href: siteUrl("corporate", "/venture-capital"), desc: "Approach, process, portfolio and enquiries" },
        { label: "Investor and partner enquiry", href: siteUrl("corporate", "/venture-capital#investors") },
      ],
    },
    {
      heading: "Products",
      links: [
        { label: "Products", href: siteUrl("corporate", "/products"), desc: "What Nayokan makes, and how to order" },
        { label: "NAMACS brick production centre", href: siteUrl("corporate", "/products/namacs"), desc: "Compressed earth bricks, how they are made, and orders" },
        { label: "Agri Business", href: siteUrl("corporate", "/products/agri-business"), desc: "Processed and packed Cameroonian foods, and orders" },
      ],
    },
    {
      heading: "Hospitality",
      links: [
        { label: "Hospitality", href: siteUrl("corporate", "/hospitality"), desc: "Properties and booking enquiries" },
      ],
    },
    {
      heading: "Vocational Training Institute",
      world: "vti",
      links: [
        { label: "VTI home", href: siteUrl("vti", "/"), desc: "Practical skills for work and business" },
        { label: "Programmes", href: siteUrl("vti", "/programmes") },
        { label: "How to join", href: siteUrl("vti", "/how-to-join") },
        { label: "About VTI", href: siteUrl("vti", "/about") },
        { label: "Contact", href: siteUrl("vti", "/contact") },
        { label: "Apply", href: siteUrl("vti", "/apply") },
        { label: "Privacy", href: siteUrl("vti", "/privacy") },
        { label: "Terms", href: siteUrl("vti", "/terms") },
      ],
    },
    {
      heading: "Startup Centre",
      world: "startup",
      links: [
        { label: "Startup Centre home", href: siteUrl("startup", "/"), desc: STARTUP_CENTRE_COPY.positioning },
        { label: "Programme", href: siteUrl("startup", "/programme") },
        { label: "How to apply", href: siteUrl("startup", "/how-to-apply") },
        { label: "Opportunities", href: siteUrl("startup", "/opportunities") },
        { label: "About", href: siteUrl("startup", "/about") },
        { label: "Mentors", href: siteUrl("startup", "/mentors") },
        { label: "Portfolio", href: siteUrl("startup", "/portfolio") },
        { label: "Contact", href: siteUrl("startup", "/contact") },
        { label: "Apply", href: siteUrl("startup", "/apply") },
        { label: "Privacy", href: siteUrl("startup", "/privacy") },
        { label: "Terms", href: siteUrl("startup", "/terms") },
      ],
    },
  ];
}
