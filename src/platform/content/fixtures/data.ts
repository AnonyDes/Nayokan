import type {
  Article,
  Cluster,
  Mentor,
  Opportunity,
  Partner,
  Person,
  Programme,
  Property,
  Provenance,
  PublicMetric,
  SiteId,
  SiteNavigation,
  SiteSettings,
  Story,
  Venture,
} from "../types";
import { siteUrl } from "@/platform/sites/registry";
import { getPersonPhoto } from "@/ui/media/people";

// All content below is sourced verbatim from the approved Genspark design
// package (Designs/*.html) and the Copy doc. Every record is demo content:
// provenance.isDemo = true, and unconfirmed fields are listed so the public
// sites leave them out (platform/content/governance.ts). Nothing here is
// verified production data.

const demo = (unconfirmedFields: string[] = []): Provenance => ({
  isDemo: true,
  unconfirmedFields,
});

// For the rare record that is genuine, confirmed Nayokan content supplied
// directly by the site owner (not a design/Copy-doc placeholder). Renders
// in full, with no field withheld. Use sparingly and only once a name,
// role, figure or photo has actually been confirmed — see docs/content-gaps.md.
const confirmed = (): Provenance => ({ isDemo: false });

// Real Nayokan photographs (VTI computer-lab launch, Yaoundé). 01–05 are
// portrait 563x1000; 06–08 landscape 1024x768. No other photography exists
// yet: never reference generated or stock images here.
const PHOTO_SIZE: Record<string, [number, number]> = {
  "nayokan-06.jpg": [1024, 768],
  "nayokan-07.jpg": [1024, 768],
  "nayokan-08.jpg": [1024, 768],
};
const photo = (id: string, file: string, alt: string, caption?: string) => ({
  id,
  src: `/assets/photos/${file}`,
  alt,
  width: PHOTO_SIZE[file]?.[0] ?? 563,
  height: PHOTO_SIZE[file]?.[1] ?? 1000,
  caption,
});

// ---------------------------------------------------------------------------
// Site settings + navigation
// ---------------------------------------------------------------------------

// WhatsApp and admissions hours are not yet supplied by Nayokan (decision D9):
// the values stay absent and the fields stay unconfirmed, so the footer and
// Contact page show no line for them.
const UNCONFIRMED_CONTACT = ["whatsapp", "admissionsHours"];

// Email and phone numbers confirmed by Nayokan (7 Dec 2026), shared by all sites.
const EMAIL = "info@nayokan.org";
const PHONES = "+237 678 905 593 / +237 692 952 742 / +237 654 428 212";

// Location confirmed by Nayokan (7 Dec 2026) as a Google Plus Code: the site is
// not yet listed on Google Maps, and Maps resolves the code to the exact spot.
const LOCATION = "RFVH+33J, Yaoundé, Cameroon";

export const siteSettings: Record<SiteId, SiteSettings> = {
  corporate: {
    site: "corporate",
    name: "Nayokan",
    tagline: "Building people, enterprises and productive systems for Cameroon.",
    contactEmail: EMAIL,
    phone: PHONES,
    address: LOCATION,
    defaultSeo: {
      description:
        "Nayokan is a digital ecosystem building people, enterprises and productive systems for Cameroon — vocational training, a startup centre, venture capital and hospitality.",
    },
    provenance: demo(UNCONFIRMED_CONTACT),
  },
  vti: {
    site: "vti",
    name: "Nayokan VTI",
    tagline: "Practical skills and entrepreneurial clusters for young Cameroonians.",
    contactEmail: EMAIL,
    phone: PHONES,
    address: LOCATION,
    defaultSeo: {
      description:
        "Nayokan Vocational Training Institute: practical skills training and entrepreneurial cluster onboarding in Yaoundé, Cameroon.",
    },
    provenance: demo(UNCONFIRMED_CONTACT),
  },
  startup: {
    site: "startup",
    name: "Nayokan Startup Centre",
    tagline: "Commercializing innovation from idea to scale.",
    contactEmail: EMAIL,
    phone: PHONES,
    address: LOCATION,
    defaultSeo: {
      description:
        "Nayokan Startup Centre: a structured commercialization pathway moving ventures from validated concept to real market traction.",
    },
    provenance: demo(UNCONFIRMED_CONTACT),
  },
};

// Navigation follows the approved structure proposal
// (docs/architecture/ia-proposal.md): the same skeleton on every site —
// offer · how to apply · about · contact, plus an Apply CTA. Legal links live
// in the footer bottom bar only (no duplicate Legal column).
const ecosystemColumn = (exclude: SiteId) => ({
  heading: "Nayokan",
  links: [
    exclude !== "corporate" && { id: "f-corp", label: "Nayokan", href: siteUrl("corporate"), crossSite: true },
    exclude !== "vti" && { id: "f-vti", label: "Vocational Training Institute", href: siteUrl("vti"), crossSite: true },
    exclude !== "startup" && { id: "f-sc", label: "Startup Centre", href: siteUrl("startup"), crossSite: true },
    { id: "f-vc", label: "Venture Capital", href: siteUrl("corporate", "/venture-capital"), crossSite: exclude !== "corporate" },
    { id: "f-h", label: "Hospitality", href: siteUrl("corporate", "/hospitality"), crossSite: exclude !== "corporate" },
  ].filter(Boolean) as SiteNavigation["primary"],
});

export const navigation: Record<SiteId, SiteNavigation> = {
  corporate: {
    site: "corporate",
    primary: [
      { id: "n-about", label: "About", href: "/about" },
      {
        id: "n-services",
        label: "Services",
        href: "/what-we-do",
        children: [
          { id: "n-s-all", label: "All services", href: "/what-we-do" },
          { id: "n-s-vti", label: "Vocational Training", href: siteUrl("vti"), crossSite: true },
          { id: "n-s-sc", label: "Startup Centre", href: siteUrl("startup"), crossSite: true },
          { id: "n-s-vc", label: "Venture Capital", href: "/venture-capital" },
          { id: "n-s-h", label: "Hospitality", href: "/hospitality" },
        ],
      },
      {
        id: "n-products",
        label: "Products",
        href: "/products",
        children: [
          { id: "n-p-all", label: "All products", href: "/products" },
          { id: "n-p-namacs", label: "NAMACS brick centre", href: "/products/namacs" },
          { id: "n-p-agri", label: "Agri Business", href: "/products/agri-business" },
        ],
      },
      { id: "n-programmes", label: "Programmes", href: "/programmes" },
      { id: "n-news", label: "News", href: "/news" },
      { id: "n-contact", label: "Contact", href: "/contact" },
    ],
    cta: { label: "Apply", href: "/apply" },
    footerColumns: [
      {
        heading: "Services",
        links: [
          { id: "f-vti", label: "Vocational Training Institute", href: siteUrl("vti"), crossSite: true },
          { id: "f-sc", label: "Startup Centre", href: siteUrl("startup"), crossSite: true },
          { id: "f-vc", label: "Venture Capital", href: "/venture-capital" },
          { id: "f-h", label: "Hospitality", href: "/hospitality" },
          { id: "f-programmes", label: "All programmes", href: "/programmes" },
        ],
      },
      {
        heading: "Products",
        links: [
          { id: "f-namacs", label: "NAMACS brick centre", href: "/products/namacs" },
          { id: "f-agri", label: "Agri Business", href: "/products/agri-business" },
          { id: "f-products", label: "All products", href: "/products" },
        ],
      },
      {
        heading: "Nayokan",
        links: [
          { id: "f-about", label: "About", href: "/about" },
          { id: "f-wwd", label: "Services overview", href: "/what-we-do" },
          { id: "f-news", label: "News", href: "/news" },
          { id: "f-partners", label: "Partners", href: "/partners" },
          { id: "f-sitemap", label: "Sitemap", href: "/sitemap" },
        ],
      },
      {
        heading: "Get in touch",
        links: [
          { id: "f-contact", label: "Contact", href: "/contact" },
          { id: "f-apply", label: "Apply", href: "/apply" },
        ],
      },
    ],
  },
  // VTI + Startup navs are derived (not designed) — pendingConfirmation.
  vti: {
    site: "vti",
    pendingConfirmation: true,
    primary: [
      { id: "n-home", label: "Overview", href: siteUrl("vti", "/") },
      { id: "n-programmes", label: "Programmes", href: "/programmes" },
      { id: "n-join", label: "How to join", href: "/how-to-join" },
      { id: "n-about", label: "About VTI", href: "/about" },
      { id: "n-contact", label: "Contact", href: "/contact" },
    ],
    cta: { label: "Apply", href: "/apply" },
    footerColumns: [
      {
        heading: "Institute",
        links: [
          { id: "f-overview", label: "Overview", href: siteUrl("vti", "/") },
          { id: "f-programmes", label: "Programmes", href: "/programmes" },
          { id: "f-join", label: "How to join", href: "/how-to-join" },
          { id: "f-about", label: "About VTI", href: "/about" },
        ],
      },
      {
        heading: "Get in touch",
        links: [
          { id: "f-contact", label: "Contact", href: "/contact" },
          { id: "f-apply", label: "Apply", href: "/apply" },
        ],
      },
      ecosystemColumn("vti"),
    ],
  },
  startup: {
    site: "startup",
    pendingConfirmation: true,
    primary: [
      { id: "n-home", label: "Overview", href: siteUrl("startup", "/") },
      { id: "n-programme", label: "Programme", href: "/programme" },
      { id: "n-how", label: "How to apply", href: "/how-to-apply" },
      { id: "n-opps", label: "Opportunities", href: "/opportunities" },
      { id: "n-about", label: "About", href: "/about" },
      { id: "n-contact", label: "Contact", href: "/contact" },
    ],
    cta: { label: "Apply", href: "/apply" },
    footerColumns: [
      {
        heading: "Centre",
        links: [
          { id: "f-programme", label: "Programme", href: "/programme" },
          { id: "f-how", label: "How to apply", href: "/how-to-apply" },
          { id: "f-opps", label: "Opportunities", href: "/opportunities" },
          { id: "f-about", label: "About", href: "/about" },
          { id: "f-portfolio", label: "Portfolio", href: "/portfolio" },
          { id: "f-mentors", label: "Mentors", href: "/mentors" },
        ],
      },
      {
        heading: "Get in touch",
        links: [
          { id: "f-contact", label: "Contact", href: "/contact" },
          { id: "f-apply", label: "Apply", href: "/apply" },
        ],
      },
      ecosystemColumn("startup"),
    ],
  },
};

// ---------------------------------------------------------------------------
// Programmes (programmes.html — corporate directory of all divisions)
// ---------------------------------------------------------------------------

export const programmes: Programme[] = [
  // VTI training offerings. Sourced from the Nayokan brochure and the
  // Nayokan × Gloway presentation; see docs/content/vti-programmes-source-matrix.md.
  // Both are in development: no intake, duration, fee or certification is
  // published until Nayokan confirms it. The earlier six demo VTI programmes
  // were retired (their old URLs redirect from next.config.ts).
  {
    id: "prog-vti-manufacturing-construction",
    site: "vti",
    world: "vti",
    slug: "local-manufacturing-sustainable-construction",
    name: "Local Manufacturing & Sustainable Construction",
    summary:
      "Practical training across local manufacturing and durable construction: making products, working with equipment, applying quality standards and building. NAMACS is the principal structure for this field.",
    type: "Vocational programme",
    status: "under_development",
    applicationOpen: false,
    seo: {
      title: "Local Manufacturing & Sustainable Construction",
      description:
        "A Nayokan VTI training field covering local manufacturing, equipment, quality and durable construction, with digital technology across the chain.",
    },
    body: [
      { type: "heading", level: 2, text: "Overview" },
      {
        type: "paragraph",
        text: "Local manufacturing and sustainable construction is one of the two principal fields Nayokan has set out for productive-sector training. It follows the chain from making and equipping to quality and construction, and treats digital technology as part of that chain rather than a separate subject.",
      },
      {
        type: "paragraph",
        text: "Training is offered through the Nayokan Vocational Training Institute. NAMACS is named in the Nayokan brochure as the principal structure for this field.",
      },
      { type: "heading", level: 2, text: "Why it matters" },
      {
        type: "paragraph",
        text: "Goods made locally and structures built to last are two of the clearest places where skills turn directly into productive enterprise. Nayokan's approach is to train for the whole chain rather than a single trade, so that capability can grow into work and into enterprise.",
      },
      { type: "heading", level: 2, text: "Who it is for" },
      {
        type: "paragraph",
        text: "The field is intended for young people and women looking for practical skills for productive work, in line with Nayokan's mission of economic transformation for youth and women. Entry requirements have not yet been published.",
      },
      { type: "heading", level: 2, text: "What participants learn" },
      {
        type: "paragraph",
        text: "The curriculum is still being developed. The areas below describe the field, not a finished timetable.",
      },
      {
        type: "list",
        items: [
          "Manufacturing: producing goods locally.",
          "Equipment: working with the equipment that production depends on.",
          "Quality: checking that products and work meet a consistent standard.",
          "Construction: building with a focus on durability.",
          "Digital technology: applied across each stage of the chain.",
        ],
      },
      { type: "heading", level: 2, text: "From training to enterprise" },
      {
        type: "paragraph",
        text: "Nayokan's ecosystem runs from competence and innovation through incubation and financing to employment and enterprise growth. Training in this field sits at the start of that route. Where a participant's work grows into an enterprise, the Nayokan Startup Centre is the route for incubation.",
      },
      { type: "heading", level: 2, text: "Programme details" },
      {
        type: "callout",
        text: "Duration, schedule, fees, entry requirements and certification will be published once Nayokan confirms them. Register your interest and the VTI team will be in touch.",
      },
    ],
    provenance: confirmed(),
  },
  {
    id: "prog-vti-agro-export",
    site: "vti",
    world: "vti",
    slug: "agro-industrialization-export-systems-market-access",
    name: "Agro-Industrialization, Export Systems & Market Access",
    summary:
      "A professional certificate that links local food processing to the systems that move products to market: packaging and quality, customs and transit, transport and logistics. Being developed by Nayokan Association with Gloway.",
    type: "Professional certificate",
    status: "under_development",
    applicationOpen: false,
    seo: {
      title: "Agro-Industrialization, Export Systems & Market Access",
      description:
        "A professional certificate in development at Nayokan VTI with Gloway: food processing, packaging and quality, customs and transit, and transport and logistics.",
    },
    body: [
      { type: "heading", level: 2, text: "Overview" },
      {
        type: "paragraph",
        text: "Transform locally. Move efficiently. Trade competitively.",
      },
      {
        type: "paragraph",
        text: "Processing without a market is not industrialization. This professional certificate prepares food processors, trade operators and small businesses to transform products locally, move them efficiently and trade competitively, by connecting food processing to the standards, logistics and buyer requirements that decide whether a product reaches a market.",
      },
      {
        type: "paragraph",
        text: "It is being developed by Nayokan Association with Gloway, Nayokan's principal partner for agrobusiness and agro-food. Nayokan is a Gloway Education Partner. It sits within the policy context of Cameroon's SND30, import substitution and agro-industrialization.",
      },
      { type: "heading", level: 2, text: "Why it matters" },
      {
        type: "paragraph",
        text: "Cameroon needs more than local transformation. It needs transformed products that can move through standards, logistics and buyers. A processor can transform well and still fail if the product is not packaged, compliant, costed, documented and connected to buyers.",
      },
      {
        type: "paragraph",
        text: "The programme starts from market requirements and works backwards. Production is built for a market from the beginning, instead of searching for a buyer after the stock is made.",
      },
      { type: "heading", level: 2, text: "Who it is for" },
      {
        type: "paragraph",
        text: "Food processors, trade operators and small and medium enterprises. Each module is tied to a job function, an enterprise need or a trade operation.",
      },
      { type: "heading", level: 2, text: "What participants learn" },
      {
        type: "list",
        items: [
          "Food processing: hygiene, preservation, standardization and value addition.",
          "Packaging and quality: food-grade packaging, labelling, traceability and product consistency.",
          "Customs and transit: trade documents, customs workflow and clearance coordination.",
          "Transport and logistics: warehousing, cold chain, inland transport, freight and containers.",
        ],
      },
      { type: "heading", level: 2, text: "Practical activities" },
      {
        type: "paragraph",
        text: "Real Cameroonian foods become the classroom. Learners work with actual products, such as leafy vegetables like ndolé, beans and dry foods, specialty foods, and prepared or wrapped foods, so that training leads to better processing, packaging, costing and readiness. The aim is local value addition before products enter domestic or export distribution.",
      },
      {
        type: "paragraph",
        text: "The programme is also designed to introduce learners to real export workflows: receiving, inspecting, consolidating, preparing and loading goods, and sourcing, compliance, costing and shipment visibility, through Gloway's systems.",
      },
      { type: "heading", level: 2, text: "From certificate to market" },
      {
        type: "paragraph",
        text: "The certificate is the start of a pathway from skills to market participation:",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Certify: complete a practical assessment.",
          "Incubate: strengthen the enterprise and the product.",
          "Qualify: meet supplier and product requirements.",
          "List: eligible profiles can be considered for the Gloway supplier network.",
          "Access: requests for quotation and supply opportunities.",
        ],
      },
      {
        type: "callout",
        tone: "warn",
        text: "Completing the training does not itself mean regulatory approval, supplier qualification or a guaranteed export contract. Opportunities depend on demand, quality, capacity and reliability.",
      },
      {
        type: "paragraph",
        text: "Eligible trained processors can also be supported toward export compliance onboarding, including preparation for FDA facility registration where it applies to businesses targeting the U.S. market. This is preparation support, not an approval.",
      },
      { type: "heading", level: 2, text: "Programme details" },
      {
        type: "callout",
        text: "This programme is in development with its partners. Duration, schedule, fees, entry requirements, assessment and the recognition of the certificate will be published once confirmed. Register your interest and the VTI team will be in touch.",
      },
    ],
    provenance: confirmed(),
  },
  {
    id: "prog-004",
    site: "startup",
    world: "startup",
    slug: "innovation-commercialization",
    code: "P/004",
    name: "Innovation Commercialization",
    summary:
      "Industry-application-focused programme moving ventures from validated concept to real market traction.",
    type: "Commercialization",
    status: "open",
    location: "Yaoundé + partner sites",
    applicationOpen: true,
    provenance: demo(),
  },
  {
    id: "prog-005",
    site: "startup",
    world: "startup",
    slug: "higher-institute-research-commercialization",
    code: "P/005",
    name: "Higher Institute Research Commercialization",
    summary:
      "Structured commercialization pathway for research from partner Cameroonian higher institutes.",
    type: "Commercialization",
    status: "open",
    location: "National",
    applicationOpen: true,
    provenance: demo(),
  },
  {
    id: "prog-006",
    site: "startup",
    world: "startup",
    slug: "founder-fellowship",
    code: "P/006",
    name: "Founder Fellowship",
    summary:
      "A cohort-based fellowship for founders working on productive-sector ventures with proven traction.",
    type: "Fellowship",
    status: "upcoming",
    location: "Yaoundé",
    applicationOpen: false,
    provenance: demo(["applicationDeadline"]),
  },
  {
    id: "prog-007",
    site: "corporate",
    world: "venture_capital",
    slug: "seed-ticket-programme",
    code: "P/007",
    name: "Seed Ticket Programme",
    summary:
      "Structured seed capital for ventures graduating from the Startup Centre pipeline.",
    type: "Capital",
    status: "open",
    location: "By referral",
    applicationOpen: true,
    provenance: demo(),
  },
  {
    id: "prog-008",
    site: "corporate",
    world: "venture_capital",
    slug: "growth-co-investment-vehicle",
    code: "P/008",
    name: "Growth Co-investment Vehicle",
    summary:
      "Institutional co-investment vehicle for growth-stage productive-sector ventures.",
    type: "Capital",
    status: "upcoming",
    location: "Institutional partners",
    applicationOpen: false,
    provenance: demo(["applicationDeadline"]),
  },
  {
    id: "prog-009",
    site: "corporate",
    world: "hospitality",
    slug: "long-stay-residency",
    code: "P/009",
    name: "Long-stay Residency",
    summary:
      "Extended-stay hospitality for institutional visitors, researchers and partner delegations.",
    type: "Residency",
    status: "open",
    location: "Yaoundé",
    applicationOpen: true,
    provenance: demo(),
  },
];

// ---------------------------------------------------------------------------
// VTI clusters (article.html: "Six clusters are currently being formed")
// ---------------------------------------------------------------------------

export const clusters: Cluster[] = [
  {
    id: "cluster-01",
    slug: "digital-technology",
    code: "C/001",
    name: "Digital & Technology",
    sector: "Digital services",
    location: "Yaoundé",
    summary: "Graduates and small enterprises collaborating around digital services and technology work.",
    statusLabel: "Forming",
    provenance: demo(["memberCount"]),
  },
  {
    id: "cluster-02",
    slug: "agri-food-production",
    code: "C/002",
    name: "Agri-food & Production",
    sector: "Agri-food",
    location: "Yaoundé",
    summary: "Producers and processors working together on agri-food value chains.",
    statusLabel: "Forming",
    provenance: demo(["memberCount"]),
  },
  {
    id: "cluster-03",
    slug: "craft-manufacturing",
    code: "C/003",
    name: "Craft & Manufacturing",
    sector: "Manufacturing",
    location: "Yaoundé",
    summary: "Craft producers and small manufacturers sharing tools, orders and market access.",
    statusLabel: "Forming",
    provenance: demo(["memberCount"]),
  },
  {
    id: "cluster-04",
    slug: "hospitality-services",
    code: "C/004",
    name: "Hospitality & Services",
    sector: "Hospitality",
    location: "Yaoundé",
    summary: "Hospitality and services graduates — including pathways into Nayokan Hospitality operations.",
    statusLabel: "Forming",
    provenance: demo(["memberCount"]),
  },
  {
    id: "cluster-05",
    slug: "health-wellness",
    code: "C/005",
    name: "Health & Wellness",
    sector: "Health",
    location: "Yaoundé",
    summary: "Community health and wellness services delivered through structured small enterprises.",
    statusLabel: "Forming",
    provenance: demo(["memberCount"]),
  },
  {
    id: "cluster-06",
    slug: "creative-economy",
    code: "C/006",
    name: "Creative Economy",
    sector: "Creative",
    location: "Yaoundé",
    summary: "Creative-economy graduates building productive enterprises around cultural work.",
    statusLabel: "Forming",
    provenance: demo(["memberCount"]),
  },
];

// ---------------------------------------------------------------------------
// Ventures — VC portfolio (vc-portfolio.html, anonymised per governance) is
// listed on the corporate site; the Startup Centre portfolio is added in
// Phase 5. Ventures carry no site field: the mapping lives here.
// ---------------------------------------------------------------------------

const vcVentures: Venture[] = [
  {
    id: "vc-001",
    slug: "agri-processing-venture",
    code: "VC/001",
    name: "Agri-processing venture",
    description: "Post-harvest cold-chain for smallholder producers, Central Region.",
    sector: "Agri",
    stage: "Seed",
    location: "Central Region",
    listingStatus: "active",
    provenance: demo(["name"]),
  },
  {
    id: "vc-002",
    slug: "sme-fintech",
    code: "VC/002",
    name: "SME fintech",
    description: "Working capital + payment infrastructure for productive SMEs.",
    sector: "Fintech",
    stage: "Growth",
    location: "Douala",
    listingStatus: "active",
    provenance: demo(["name"]),
  },
  {
    id: "vc-003",
    slug: "digital-health",
    code: "VC/003",
    name: "Digital health",
    description: "Community-based diagnostics platform.",
    sector: "Health",
    stage: "Seed",
    location: "Yaoundé",
    listingStatus: "active",
    provenance: demo(["name"]),
  },
  {
    id: "vc-004",
    slug: "renewable-micro-grid",
    code: "VC/004",
    name: "Renewable micro-grid",
    description: "Productive-use energy in peri-urban zones.",
    sector: "Energy",
    stage: "Seed",
    location: "Peri-urban",
    listingStatus: "active",
    provenance: demo(["name"]),
  },
  {
    id: "vc-005",
    slug: "manufacturing-cluster",
    code: "VC/005",
    name: "Manufacturing cluster",
    description: "Structured cluster of small textile enterprises.",
    sector: "Manufacturing",
    stage: "Growth",
    location: "Bafoussam",
    listingStatus: "active",
    provenance: demo(["name"]),
  },
  {
    id: "vc-006",
    slug: "vocational-edtech",
    code: "VC/006",
    name: "Vocational edtech",
    description: "National-scale vocational skills platform, aligned with VTI.",
    sector: "Edtech",
    stage: "Seed",
    location: "Yaoundé",
    listingStatus: "active",
    provenance: demo(["name"]),
  },
];

// Startup Centre portfolio (startup-centre.html + startup-portfolio.html +
// portfolio-detail.html). Anonymised ventures — names/logos/financials are
// only published after venture consent, so every name is a placeholder.
const startupVentures: Venture[] = [
  {
    id: "sc-001",
    slug: "agri-processing-venture",
    code: "V/01",
    name: "Agri-processing venture",
    description:
      "Post-harvest processing and cold-chain logistics for smallholder producers in the Central Region.",
    sector: "Agri-tech · Logistics",
    stage: "Commercialization",
    location: "Central Region",
    listingStatus: "active",
    facts: [
      { label: "Stage", value: "Commercialization" },
      { label: "Sector", value: "Agri-tech · Logistics" },
      { label: "Founded", value: "2024", tbc: true },
      { label: "Region", value: "Central · Cameroon" },
      { label: "Round", value: "Seed", tbc: true },
      { label: "Employees", value: "—", tbc: true },
    ],
    body: [
      { type: "heading", level: 2, text: "What the venture does" },
      {
        type: "paragraph",
        text: "The venture operates a hub-and-spoke model connecting smallholder producers to formal markets through post-harvest processing infrastructure and cold-chain logistics — reducing post-harvest loss and improving unit economics for producers and buyers alike.",
      },
      {
        type: "paragraph",
        text: "Its productive infrastructure was designed with support from Nayokan mentors and aligns with the priorities of the VTI Agri-Food & Production cluster, from which two of its operations leads were recruited.",
      },
      { type: "heading", level: 2, text: "Traction to date" },
      {
        type: "list",
        items: [
          "Operational hub covering multiple producer villages.",
          "Structured off-take agreements with regional buyers.",
          "Cross-cluster supply relationships with Nayokan Hospitality.",
          "Team drawn partly from VTI Agri-Food cluster graduates.",
        ],
      },
      { type: "heading", level: 2, text: "Why Nayokan supports it" },
      {
        type: "paragraph",
        text: "The venture demonstrates the productive-systems thesis in action: capability built in VTI, organized into cluster activity, commercialized through the Startup Centre, and positioned for capital deployment through Venture Capital.",
      },
      { type: "heading", level: 2, text: "What comes next" },
      {
        type: "paragraph",
        text: "Commercialization stage focus is expansion into additional producer regions and formalising off-take agreements with export partners. VC referral is anticipated subject to standard portfolio review.",
      },
    ],
    provenance: demo(["name", "logo", "facts"]),
  },
  {
    id: "sc-002",
    slug: "digital-health-venture",
    code: "V/02",
    name: "Digital health venture",
    description: "Community-first digital tools bringing basic diagnostics to underserved regions.",
    sector: "Health",
    stage: "Pre-seed",
    location: "Yaoundé",
    listingStatus: "active",
    provenance: demo(["name", "logo"]),
  },
  {
    id: "sc-003",
    slug: "craft-manufacturing-venture",
    code: "V/03",
    name: "Craft-manufacturing venture",
    description: "Structured cluster of small textile enterprises building shared quality standards.",
    sector: "Manufacturing",
    stage: "Cluster",
    location: "Bafoussam",
    listingStatus: "active",
    provenance: demo(["name", "logo"]),
  },
  {
    id: "sc-004",
    slug: "sme-fintech-venture",
    code: "V/04",
    name: "SME fintech venture",
    description: "Payments and working-capital infrastructure for productive small enterprises.",
    sector: "Fintech",
    stage: "Seed",
    location: "Douala",
    listingStatus: "active",
    provenance: demo(["name", "logo"]),
  },
  {
    id: "sc-005",
    slug: "vocational-edtech-venture",
    code: "V/05",
    name: "Vocational edtech venture",
    description: "Digital platform extending vocational training beyond Yaoundé, aligned with VTI.",
    sector: "Edtech",
    stage: "Pre-seed",
    location: "Yaoundé",
    listingStatus: "active",
    provenance: demo(["name", "logo"]),
  },
  {
    id: "sc-006",
    slug: "renewable-micro-grid-venture",
    code: "V/06",
    name: "Renewable-energy venture",
    description: "Small-scale productive-use micro-grids powering activity in peri-urban zones.",
    sector: "Energy",
    stage: "Seed",
    location: "Douala · peri-urban",
    listingStatus: "active",
    provenance: demo(["name", "logo"]),
  },
  {
    id: "sc-007",
    slug: "post-harvest-logistics-venture",
    code: "V/07",
    name: "Post-harvest logistics venture",
    description: "Route and route-density optimisation for agricultural cooperatives.",
    sector: "Logistics",
    stage: "Pre-seed",
    location: "Central Region",
    listingStatus: "active",
    provenance: demo(["name", "logo"]),
  },
];

export const venturesBySite: Record<SiteId, Venture[]> = {
  corporate: vcVentures,
  startup: startupVentures,
  vti: [],
};

// ---------------------------------------------------------------------------
// Hospitality properties (hospitality.html + hospitality-properties.html)
// ---------------------------------------------------------------------------

export const properties: Property[] = [
  {
    id: "prop-001",
    slug: "nayokan-guesthouse",
    code: "P/001",
    name: "The Nayokan Guesthouse",
    // Physical facts (rooms, neighbourhood, architecture, rates) are published
    // only once confirmed; until then the record describes purpose, not fabric.
    location: "Yaoundé",
    type: "Guesthouse",
    summary:
      "Guest rooms for institutional visitors, long-stay researchers and partner delegations: quiet, professional and run to institutional standards.",
    body: [
      {
        type: "paragraph",
        text: "The Nayokan Guesthouse is designed to be quiet, professional and productive: a calm base for institutional visitors, visiting researchers and Nayokan partner delegations.",
      },
      { type: "heading", level: 2, text: "The productive-asset angle" },
      {
        type: "paragraph",
        text: "Every Nayokan property is designed to hold its own economically while contributing to Cameroon's productive-asset base, returning value to Nayokan's wider work.",
      },
    ],
    amenities: ["06 rooms", "Boutique", "24h reception", "Working library"],
    gallery: [], // No approved photography yet; pages render the property image brief.
    provenance: demo(["amenities"]),
  },
  {
    id: "prop-002",
    slug: "long-stay-residence",
    code: "P/002",
    name: "Long-stay Residence",
    location: "Yaoundé",
    type: "Long-stay",
    summary:
      "Extended stays for corporate visitors, secondments and multi-week research trips. Serviced, professional, quiet.",
    amenities: ["04 units", "14-night min.", "Weekly housekeeping", "Workspace"],
    gallery: [], // No approved photography yet; pages render the property image brief.
    provenance: demo(["amenities"]),
  },
  {
    id: "prop-003",
    slug: "workspace-reception",
    code: "P/003",
    name: "Workspace & Reception",
    location: "Yaoundé",
    type: "Workspace",
    summary:
      "Dedicated meeting and event rooms for Nayokan cohorts, partner visits and workshops. Available to external partners on request.",
    amenities: ["60 capacity", "Boardroom + event", "On request", "Catering"],
    gallery: [], // No approved photography yet; pages render the property image brief.
    provenance: demo(["amenities"]),
  },
];

// ---------------------------------------------------------------------------
// Articles (insights.html; featured article body from article.html)
// ---------------------------------------------------------------------------

const article = (
  id: string,
  slug: string,
  title: string,
  excerpt: string,
  category: string,
  world: Article["world"],
  authorName: string,
  publishedAt: string,
  readingMinutes: number,
): Article => ({
  id,
  site: "corporate",
  world,
  slug,
  title,
  excerpt,
  category,
  authorName,
  publishedAt,
  readingMinutes,
  body: [],
  provenance: demo(["authorName", "publishedAt"]),
});

export const articles: Article[] = [
  {
    ...article(
      "art-001",
      "inauguration-day-vti-yaounde",
      "Inauguration day — the Nayokan Vocational Training Institute in Yaoundé.",
      "A documentary look at the launch of Nayokan's VTI, the first cohort of trainees, and what this means for the wider productive-systems agenda.",
      "Nayokan Updates",
      "corporate",
      "Nayokan Editorial",
      "2026-09-01",
      8,
    ),
    cover: photo(
      "m-art-001",
      "nayokan-06.jpg",
      "Nayokan VTI inauguration ceremony, Yaoundé.",
      "Fig. 001 — Members of the Nayokan Association at the VTI inauguration, Yaoundé.",
    ),
    body: [
      {
        type: "paragraph",
        text: "The Nayokan Vocational Training Institute opened its doors to its first cohort of trainees this month. What follows is less a ceremonial account than a working note on what the launch means for the wider Nayokan agenda — and for the productive-systems thesis it stands on.",
      },
      {
        type: "paragraph",
        text: "The idea behind Nayokan has always been institutional rather than programmatic. Not a single training, not a single incubation, not a single investment vehicle — but a connected pathway from human capability to productive enterprise to productive assets. The VTI is the front door to that pathway.",
      },
      {
        type: "paragraph",
        text: "Its curriculum is explicit about this. Every module is designed with a downstream destination in mind — an entrepreneurial cluster, a small enterprise, a venture in the Startup Centre pipeline. Practical skills are the starting point, not the endpoint.",
      },
      { type: "quote", text: "Skills alone are not enough. Systems create lasting value." },
      { type: "heading", level: 2, text: "Why vocational training comes first" },
      {
        type: "paragraph",
        text: "Cameroon's economic debate has long oscillated between two poles: the \u201cinnovation economy\u201d narrative and the \u201cindustrial base\u201d narrative. Nayokan's position is that neither works without the other, and that both rest on a foundation neither one always names — productive human capability.",
      },
      {
        type: "paragraph",
        text: "That is what the VTI produces. Not degree-holders, not incubatees, not investees — people who can produce. Who can operate machinery, deliver services, structure small enterprises, and — critically — train the next cohort themselves.",
      },
      {
        type: "image",
        media: photo(
          "m-art-001b",
          "nayokan-08.jpg",
          "Trainees at the Nayokan VTI computer lab.",
          "Fig. 002 — VTI training lab in operation. First cohort onboarding session.",
        ),
      },
      { type: "heading", level: 2, text: "The cluster question" },
      {
        type: "paragraph",
        text: "The VTI is not designed to graduate individuals into a generic labour market. It is designed to graduate them into entrepreneurial clusters — structured groups of graduates and small enterprises collaborating around a common productive activity.",
      },
      {
        type: "paragraph",
        text: "Six clusters are currently being formed, covering digital & technology, agri-food & production, craft & manufacturing, hospitality & services, health & wellness, and the creative economy. Each cluster shares tools, market access, mentorship and — in time — access to Nayokan Startup Centre and Venture Capital resources.",
      },
      { type: "heading", level: 2, text: "What happens next" },
      {
        type: "paragraph",
        text: "The first cohort will move through the practical modules over the coming months. Cluster formation begins in parallel. The Startup Centre commercialization pathway will be opened to select cluster ventures in early 2027.",
      },
      {
        type: "paragraph",
        text: "The full capability → production → markets → innovation → capital → assets pathway now has an operating front door. The remaining work is to run it — cohort after cohort, cluster after cluster, year after year.",
      },
      {
        type: "paragraph",
        text: "We will return with more from inside the VTI in the coming issues.",
      },
    ],
  },
  {
    ...article(
      "art-010",
      "training-lab-day-one",
      "Inside the Nayokan training lab.",
      "See trainees at their workstations during the launch of Nayokan’s computer lab in Yaoundé.",
      "VTI Note",
      "vti",
      "VTI Editorial",
      "2026-09-05",
      1,
    ),
    cover: photo(
      "m-art-010",
      "nayokan-08.jpg",
      "Trainees at the Nayokan VTI computer lab.",
      "Trainees at the VTI computer lab in Yaoundé.",
    ),
    body: [
      {
        type: "paragraph",
        text: "These photos show trainees at their computers during the launch of the Nayokan Vocational Training Institute’s lab in Yaoundé.",
      },
      {
        type: "image",
        media: photo(
          "m-art-010b",
          "nayokan-01.jpg",
          "Trainees at their workstations with Nayokan staff at the front of the room.",
          "Inside the computer lab during the launch.",
        ),
      },
    ],
  },
  {
    ...article(
      "art-011",
      "commercialization-playbook-central-africa",
      "Building a commercialization playbook for Central Africa.",
      "How the Startup Centre structures the path from research to market across a six-milestone framework.",
      "Startup Feature",
      "startup",
      "Startup Centre Editorial",
      "2026-08-20",
      7,
    ),
    // No approved Startup Centre photography yet; the article renders its image brief.
    body: [
      {
        type: "paragraph",
        text: "Central African higher institutes produce substantial research, but very little of it crosses into commercial deployment. The Nayokan Startup Centre was founded to bridge that specific fracture.",
      },
      {
        type: "paragraph",
        text: "The commercialization playbook is a 26-week milestone-driven framework. It takes validated technical concepts and guides founding teams through unit economics, customer validation, intellectual property structuring, and pilot deployment.",
      },
      { type: "quote", text: "Innovation is only completed when a customer derives repeatable value from it." },
      { type: "heading", level: 2, text: "The six milestones" },
      {
        type: "paragraph",
        text: "Each cohort moves through six milestones: Onboarding & Mentor Pairing, Model & Unit Economics, Market Pilots, Product & Distribution, Investment Readiness, and Handover to the Venture Capital pipeline or alumni network.",
      },
      {
        type: "paragraph",
        text: "Teams are paired with sector-specific mentors and granted direct access to Nayokan ecosystem infrastructure, ensuring ventures solve real market constraints within Cameroon and the wider CEMAC region.",
      },
    ],
  },
  article(
    "art-002",
    "commercializing-higher-institute-research-central-africa",
    "Commercializing higher institute research in Central Africa.",
    "How the Startup Centre's research commercialization pathway moves higher institute work toward real market application.",
    "Innovation",
    "startup",
    "Startup Centre",
    "2026-08-01",
    6,
  ),
  article(
    "art-003",
    "why-vocational-training-must-precede-innovation",
    "Why vocational training must precede any innovation agenda.",
    "The capability foundation that innovation narratives tend to skip.",
    "Skills",
    "vti",
    "VTI",
    "2026-08-01",
    5,
  ),
  article(
    "art-004",
    "cluster-formation-practical-guide-graduates",
    "Cluster formation — a practical guide for graduates.",
    "What joining a productive entrepreneurial cluster actually involves after VTI training.",
    "Entrepreneurship",
    "vti",
    "VTI",
    "2026-07-01",
    7,
  ),
  article(
    "art-005",
    "building-demand-cameroonian-products-beyond-cameroon",
    "Building demand for Cameroonian products beyond Cameroon.",
    "Market access and demand-building work across the commercialization pathway.",
    "Markets",
    "startup",
    "Startup Centre",
    "2026-07-01",
    9,
  ),
  article(
    "art-006",
    "productive-systems-thesis-capability-to-capital",
    "The productive-systems thesis — capability to capital.",
    "The long-form argument behind Nayokan's six-stage system.",
    "Development",
    "corporate",
    "Nayokan",
    "2026-06-01",
    12,
  ),
  article(
    "art-007",
    "what-a-working-commercialization-pipeline-looks-like",
    "What a working commercialization pipeline actually looks like.",
    "Inside the stages, gates and support model of the Startup Centre pipeline.",
    "Innovation",
    "startup",
    "Startup Centre",
    "2026-06-01",
    8,
  ),
  article(
    "art-008",
    "practical-curricula-productive-economies-framework",
    "Practical curricula for productive economies — a working framework.",
    "How the VTI designs modules with a downstream destination in mind.",
    "Skills",
    "vti",
    "VTI",
    "2026-05-01",
    6,
  ),
  article(
    "art-009",
    "new-hospitality-property-joins-asset-base",
    "A new hospitality property joins the Nayokan asset base.",
    "The productive-asset logic behind Nayokan Hospitality's growing portfolio.",
    "Nayokan Updates",
    "hospitality",
    "Hospitality",
    "2026-05-01",
    4,
  ),
];

// ---------------------------------------------------------------------------
// Stories (index.html + impact.html "Stories of impact")
// ---------------------------------------------------------------------------

export const stories: Story[] = [
  {
    id: "story-002",
    site: "corporate",
    world: "vti",
    slug: "training-lab-day-one",
    title: "Inside the Nayokan training lab.",
    excerpt: "See trainees at their workstations during the launch of Nayokan’s computer lab in Yaoundé.",
    type: "cohort",
    cover: photo("m-story-002", "nayokan-01.jpg", "Trainees at their workstations with Nayokan staff at the front of the room."),
    provenance: confirmed(),
  },
  {
    id: "story-001",
    site: "corporate",
    world: "vti",
    slug: "inauguration-day-vti-yaounde",
    title: "Inaugurating the Nayokan Vocational Training Institute — the first cohort.",
    excerpt:
      "A documentary look at the launch of VTI and the first cohort of trainees to walk through its doors.",
    type: "cohort",
    cover: photo("m-story-001", "nayokan-06.jpg", "Nayokan leadership and staff at the launch of the VTI computer lab, Yaoundé."),
    provenance: demo(),
  },
  {
    id: "story-003",
    site: "corporate",
    world: "startup",
    slug: "commercialization-playbook-central-africa",
    title: "Building a commercialization playbook for Central Africa.",
    excerpt: "How the Startup Centre structures the path from research to market.",
    type: "enterprise",
    provenance: demo(),
  },
];

// ---------------------------------------------------------------------------
// Partners (partners.html walls — all names pending written confirmation)
// ---------------------------------------------------------------------------

const partner = (
  id: string,
  name: string,
  category: Partner["category"],
  relationship?: string,
): Partner => ({
  id,
  name,
  category,
  relationship,
  provenance: demo(["name", "logo"]),
});

export const partners: Partner[] = [
  // Confirmed: Nayokan × Gloway Education Partner MoU signed (owner confirmed 10 Dec 2026).
  // Logo taken from the signed MoU. Commercial terms and funding are not published.
  {
    id: "ptn-c-gloway",
    name: "Gloway",
    category: "corporate",
    website: "https://gloway.trade",
    relationship: "Gloway Education Partner",
    logo: {
      id: "ptn-c-gloway-logo",
      src: "/assets/partners/gloway-logo.png",
      alt: "Gloway",
      width: 900,
      height: 243,
    },
    provenance: confirmed(),
  },
  // § 01 Higher Institutes & research
  partner("ptn-u-yaounde", "University of Yaoundé I", "university"),
  partner("ptn-u-douala", "University of Douala", "university"),
  partner("ptn-u-buea", "University of Buea", "university"),
  partner("ptn-u-bamenda", "University of Bamenda", "university"),
  partner("ptn-u-minresi", "MINRESI", "university", "Research partner"),
  partner("ptn-u-minesup", "MINESUP", "university", "Research partner"),
  // § 02 Ministries & public sector
  partner("ptn-g-minefop", "MINEFOP", "government"),
  partner("ptn-g-minpmeesa", "MINPMEESA", "government"),
  partner("ptn-g-minresi", "MINRESI", "government"),
  partner("ptn-g-minesup", "MINESUP", "government"),
  // § 03 Development partners
  partner("ptn-d-idreams", "i-DREAMS", "development"),
  partner("ptn-d-scino", "SCINO 360", "development"),
  partner("ptn-d-conceptionx", "Conception X", "development"),
  partner("ptn-d-enovation", "Enovation", "development"),
  // § 04 Corporate & private sector (unnamed in design)
  partner("ptn-c-01", "Corporate partner", "corporate"),
  partner("ptn-c-02", "Corporate partner", "corporate"),
  partner("ptn-c-03", "Corporate partner", "corporate"),
  partner("ptn-c-04", "Corporate partner", "corporate"),
];

// ---------------------------------------------------------------------------
// People (about.html leadership). Named entries and their photos are supplied
// by Nayokan. Operational-lead roles are withheld pending approval.
// ---------------------------------------------------------------------------

export const people: Person[] = [
  {
    id: "ppl-board-uphie-chinje",
    name: "Prof. Uphie Chinje",
    initials: "UC",
    position: "Board Member / Advisor",
    division: "Governance",
    bio: "Materials Engineer educated at Imperial College of Science and Technology, University of London, UK. Former Director of the Local Materials Promotion Authority (MIPROMALO) and Rector of the University of Ngaoundéré. She advocates for an education system that develops practical skills to support Cameroon's industrialisation and development by Cameroonians.",
    photo: getPersonPhoto("uphie-chinje", "Portrait of Prof. Uphie Chinje."),
    provenance: confirmed(),
  },
  {
    id: "ppl-cofounder-yogo-melo",
    name: "Yogo Melo",
    initials: "YM",
    position: "Co-Founder",
    division: "Nayokan · Founding",
    bio: "Senior Systems Engineer at Ameris Bank, previously in infrastructure engineering at Disney Signature Experiences and AAA. Bachelor's degree in Economics and Management from the Catholic University of Central Africa. Based in Atlanta; specializes in enterprise infrastructure, cloud technologies and automation.",
    photo: getPersonPhoto("yogo-melo", "Portrait of Yogo Melo, Co-Founder of Nayokan."),
    provenance: confirmed(),
  },
  {
    id: "ppl-board-kanjo",
    name: "Kanjo",
    initials: "K",
    position: "Board Member / Advisor",
    division: "Governance",
    bio: "Associate at McKinsey & Company, previously in Sales Strategy at Kenvue. MBA from Rotman, Master of Engineering from the University of Waterloo, and BEng from the University of Sheffield. Based in Toronto; bilingual in English and French.",
    photo: getPersonPhoto("kanjo", "Portrait of Kanjo, Board Member and Advisor to Nayokan."),
    provenance: confirmed(),
  },
  {
    id: "ppl-board-lenora-ebule",
    name: "Lenora Ebule",
    initials: "LE",
    position: "Board Member / Advisor",
    division: "Governance",
    bio: "Lenora is the founder and principal consultant of Gelden Consulting. She has over 20 years of experience helping Fortune 500 companies, startups and growing businesses improve how they operate. She helps entrepreneurs put the right processes and systems in place to turn ideas into businesses that can grow. She holds an MBA in Global Business Strategy and Operations and a bachelor’s degree in Finance and Accounting. She is a certified Lean Six Sigma Black Belt.",
    photo: getPersonPhoto("lenora-ebule", "Portrait of Lenora Ebule."),
    provenance: confirmed(),
  },
  {
    id: "ppl-board-ryan-tebo",
    name: "Dr. Ryan Tebo",
    initials: "RT",
    position: "Board Member",
    division: "Governance",
    bio: "Dr. Ryan Tebo is a technology professional, researcher, and leader with expertise in enterprise data infrastructure, artificial intelligence, and IT consulting. He holds a Doctor of Business Administration (DBA) and an MBA. His research focuses on how organizations use AI to make decisions. He is passionate about using technology, data, and leadership to help businesses innovate and improve how they work.",
    photo: getPersonPhoto("ryan-tebo", "Portrait of Dr. Ryan Tebo."),
    provenance: confirmed(),
  },
  {
    id: "ppl-board-fabrice-abunde",
    name: "Dr. Fabrice Abunde",
    initials: "FA",
    position: "Board Member / Advisor",
    division: "Governance",
    bio: "Dr. Fabrice Abunde is a researcher, entrepreneur and business model innovation architect. He holds a PhD in Mathematical Optimization, has authored over 25 peer-reviewed publications and is a former Valedictorian of the University of Buea and recipient of Cameroon’s Presidential Award of Excellence. He is Founding Member and Managing Director of Oasis Company (Oasis-Travels) and of Abunde Foods, and Co-Founder and CEO of Gloway™. He created Wedge Labs™, a university-to-market framework that helps students and researchers turn academic knowledge into viable ventures, and serves in an applied innovation leadership role in the Startup Innovation Lab at Seven International University.",
    photo: getPersonPhoto("fabrice-abunde", "Portrait of Dr. Fabrice Abunde."),
    provenance: confirmed(),
  },
  {
    id: "ppl-founder",
    name: "Founder / President",
    initials: "FN",
    position: "Institutional leadership · Strategy",
    division: "Nayokan · Founding",
    provenance: demo(["name", "photo"]),
  },
  {
    id: "ppl-vti",
    name: "Director · VTI",
    initials: "DV",
    position: "Vocational Training Institute lead",
    division: "VTI",
    provenance: demo(["name", "photo"]),
  },
  {
    id: "ppl-startup",
    name: "Director · Startup Centre",
    initials: "DS",
    position: "Innovation & commercialization",
    division: "Startup Centre",
    provenance: demo(["name", "photo"]),
  },
  {
    id: "ppl-vc",
    name: "Managing Partner · VC",
    initials: "MP",
    position: "Venture Capital · Portfolio",
    division: "Venture Capital",
    provenance: demo(["name", "photo"]),
  },
];

// ---------------------------------------------------------------------------
// Metrics — every value null + unverified. Never fabricate.
// ---------------------------------------------------------------------------

const metric = (
  id: string,
  label: string,
  world: PublicMetric["world"],
  sourceLabel?: string,
  description?: string,
): PublicMetric => ({
  id,
  label,
  value: null,
  verified: false,
  world,
  sourceLabel,
  description,
});

export const metrics: PublicMetric[] = [
  metric(
    "m-people-trained",
    "People trained",
    "vti",
    "Individuals through Nayokan VTI programmes.",
    "Cumulative graduates and current trainees across VTI cohorts since the institute's inauguration.",
  ),
  metric(
    "m-programmes",
    "Programmes across four worlds",
    "corporate",
    "Active programmes running inside the ecosystem.",
    "Training, cluster formation, commercialization, mentorship, hospitality and venture support programmes.",
  ),
  metric(
    "m-enterprises",
    "Enterprises supported",
    "corporate",
    "Small enterprises, clusters and ventures.",
    "Enterprises receiving structured Nayokan support — including cluster members, Startup Centre ventures and VC portfolio companies.",
  ),
  metric(
    "m-partners",
    "Institutional partners",
    "corporate",
    "Higher institutes, ministries, corporates & organizations.",
    "Active and in-conversation institutional partners across Cameroon's public and private sector.",
  ),
  metric("m-vti-trainees", "Trainees", "vti", "Individuals through the vocational curriculum."),
  metric("m-startup-pipeline", "Ventures in pipeline", "startup", "Ventures currently in the commercialization pathway."),
  metric(
    "m-vc-deployed",
    "Capital deployed",
    "venture_capital",
    "Financial figures published only after partner and portfolio consent.",
  ),
  metric(
    "m-hosp-properties",
    "Properties operating",
    "hospitality",
    "Refined guesthouses and productive-asset facilities in Yaoundé.",
  ),
];

// ---------------------------------------------------------------------------
// Startup Centre opportunities (startup-opportunities.html — OPP/001–007)
// ---------------------------------------------------------------------------

const opportunity = (
  slug: string,
  code: string,
  title: string,
  summary: string,
  category: Opportunity["category"],
  status: Opportunity["status"],
  deadline?: string,
): Opportunity => ({
  id: `opp-${slug}`,
  slug,
  code,
  title,
  // summary is carried in eligibility for now — the contract has no teaser
  // field; widening tracked in the content-contract note.
  eligibility: summary,
  category,
  status,
  deadline,
  provenance: demo(["deadline"]),
});

export const opportunities: Opportunity[] = [
  opportunity("innovator-programme-c03", "OPP/001", "Innovator Programme · Cohort 03", "26-week structured commercialization programme.", "programme", "open", "Rolling"),
  opportunity("agri-food-innovation-challenge", "OPP/002", "Agri-Food Innovation Challenge", "Prize-supported call for post-harvest technology ventures.", "challenge", "upcoming", "Q1 · date tbc"),
  opportunity("corporate-startup-partnership", "OPP/003", "Corporate–Startup Partnership Call", "Introductions between corporates and shortlisted ventures.", "partnership", "open", "Rolling"),
  opportunity("university-fellowship", "OPP/004", "Higher Institute Fellowship — Startup Centre", "12-month applied fellowship for higher institute researchers.", "programme", "upcoming", "date tbc"),
  opportunity("fintech-for-smes", "OPP/005", "Fintech for SMEs — Sector Call", "Call for productive-sector fintech solutions.", "call", "upcoming", "date tbc"),
  opportunity("mentor-cycle", "OPP/006", "Mentor Applications · Next Cycle", "Applications open for mentors joining the next programme cycle.", "mentor", "upcoming", "date tbc"),
  opportunity("grant-facility-early-ventures", "OPP/007", "Grant Facility — Early Ventures", "Seed grants for pre-commercial ventures. Subject to funder confirmation.", "funding", "expired", "tbc"),
];

// ---------------------------------------------------------------------------
// Startup Centre mentors (startup-mentors.html — names withheld pending
// approval; initials + roles only)
// ---------------------------------------------------------------------------

const mentor = (
  initials: string,
  role: string,
  expertise: string[],
  availability: Mentor["availability"],
): Mentor => ({
  id: `men-${initials.toLowerCase()}`,
  name: "Mentor Name",
  initials,
  role,
  expertise,
  availability,
  provenance: demo(["name", "photo", "bio"]),
});

export const mentors: Mentor[] = [
  mentor("AK", "Founder · Agri-tech venture, Yaoundé", ["Commercialization", "Agri"], "open"),
  mentor("MN", "Researcher · University of Yaoundé I", ["Research", "IP"], "open"),
  mentor("SO", "Operator · Digital services, Douala", ["Product", "Go-to-market"], "by_request"),
  mentor("CD", "Investor · Central African fund", ["Capital", "Structuring"], "open"),
  mentor("LB", "Founder · Fintech SME, Douala", ["Fintech", "Fundraising"], "open"),
  mentor("NE", "Corporate innovator · Telco", ["B2B", "Enterprise sales"], "by_request"),
  mentor("TT", "Public-sector strategist", ["Policy", "Public-private"], "open"),
  mentor("PR", "Craft-sector founder", ["Manufacturing", "Exports"], "open"),
];

// ---------------------------------------------------------------------------
// Higher institute partners wall (startup-university-partnerships.html) — all
// partnerships are placeholders until written confirmation.
// ---------------------------------------------------------------------------

const universityPartner = (name: string, tag: string, location: string): Partner => ({
  id: `up-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
  name,
  category: "university",
  tag,
  location,
  relationship: "Higher institute partnership",
  provenance: demo(["name", "relationship"]),
});

export const universityPartners: Partner[] = [
  universityPartner("University of Yaoundé I", "Research", "Yaoundé · Central"),
  universityPartner("University of Douala", "Applied", "Douala · Littoral"),
  universityPartner("University of Buea", "Applied", "Buea · SW"),
  universityPartner("University of Bamenda", "Applied", "Bamenda · NW"),
  universityPartner("University of Dschang", "Applied", "Dschang · West"),
  universityPartner("University of Ngaoundéré", "Applied", "Ngaoundéré · Adamawa"),
  universityPartner("MINRESI", "Public", "Ministry · Research"),
  universityPartner("MINESUP", "Public", "Ministry · Higher Ed"),
];
