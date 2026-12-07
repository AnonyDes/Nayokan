import type { NextConfig } from "next";

// VTI programmes retired when the catalogue moved to its two source-backed
// offerings (docs/content/vti-programmes-source-matrix.md). Old URLs keep
// working: the agri-food page maps to the new agro-industrialization
// programme, the rest to the catalogue.
const RETIRED_VTI_SLUGS = [
  "professional-growth-engineering",
  "skills-for-industrialisation",
  "cluster-formation-programme",
  "industry-application-certification",
  "hospitality-operations",
];
const AGRO_SLUG = "agro-industrialization-export-systems-market-access";

// `/programmes/...` on the VTI host, `/vti/programmes/...` on single-host previews.
const vtiProgrammeRedirects = [
  { prefix: "/programmes", has: [{ type: "host" as const, value: "vti\\..*" }] },
  { prefix: "/vti/programmes", has: undefined },
].flatMap(({ prefix, has }) => [
  { source: `${prefix}/agri-food-post-harvest`, destination: `${prefix}/${AGRO_SLUG}`, permanent: true, has },
  { source: `${prefix}/:slug(${RETIRED_VTI_SLUGS.join("|")})`, destination: prefix, permanent: true, has },
]);

// Structure proposal (docs/architecture/ia-proposal.md): merged pages keep
// their old URLs working. Anchors are a contract with the destination pages.
type Redirect = { source: string; destination: string; permanent: boolean; has?: { type: "host"; value: string }[] };
const onHost = (sub: string) => [{ type: "host" as const, value: `${sub}\\..*` }];
// Each sub-site rule runs on its own host and on single-host previews (/vti/..., /startup/...).
const siteRules = (sub: "vti" | "startup", rules: [string, string][]): Redirect[] =>
  rules.flatMap(([from, to]) => [
    { source: from, destination: to, permanent: true, has: onHost(sub) },
    { source: `/${sub}${from}`, destination: `/${sub}${to}`, permanent: true },
  ]);

const structureRedirects: Redirect[] = [
  // Corporate (paths that exist only on the corporate tree)
  { source: "/venture-capital/approach", destination: "/venture-capital#approach", permanent: true },
  { source: "/venture-capital/pipeline", destination: "/venture-capital#process", permanent: true },
  { source: "/venture-capital/portfolio", destination: "/venture-capital#portfolio", permanent: true },
  { source: "/venture-capital/partner", destination: "/venture-capital#investors", permanent: true },
  { source: "/hospitality/properties", destination: "/hospitality#properties", permanent: true },
  { source: "/impact", destination: "/about#impact", permanent: true },
  { source: "/insights", destination: "/news", permanent: true },
  { source: "/news/commercializing-university-research-central-africa", destination: "/news/commercializing-higher-institute-research-central-africa", permanent: true },
  { source: "/insights/commercializing-university-research-central-africa", destination: "/news/commercializing-higher-institute-research-central-africa", permanent: true },
  { source: "/insights/:slug", destination: "/news/:slug", permanent: true },
  { source: "/application", destination: "/apply", permanent: true },
  // Startup Centre
  ...siteRules("startup", [
    ["/programmes", "/programme"],
    ["/commercialization", "/programme#pathway"],
    ["/university-partnerships", "/about#higher-institutes"],
  ]),
  // VTI
  ...siteRules("vti", [
    ["/clusters", "/about#clusters"],
    ["/clusters/:slug", "/about#clusters"],
  ]),
];

const nextConfig: NextConfig = {
  // Off so it doesn't appear in design-fidelity screenshots.
  devIndicators: false,
  // Dev hosts are *.nayokan.localhost (see src/platform/sites/registry.ts).
  allowedDevOrigins: ["*.nayokan.localhost", "nayokan.localhost"],
  async redirects() {
    return [...vtiProgrammeRedirects, ...structureRedirects];
  },
};

export default nextConfig;
