// The Startup Centre pathway, defined once. /programme#pathway renders it in
// full; every other page shows a short summary built from this same list and
// links there, so the count and the names never drift apart.
//
// Source: the six monthly milestones of the /programme page (approved design).
// The earlier five-stage home version and the six-stage /commercialization
// version were retired when the pages were merged (docs/architecture/ia-proposal.md).

export const PATHWAY_HREF = "/programme#pathway";

export interface Milestone {
  num: string;
  month: string;
  track: string;
  lead: string;
  sub: string;
  /** One line for summaries; condensed from `desc`, no new claims. */
  summary: string;
  desc: string;
  deliverables: string[];
  review: string;
  unlock: string;
  isFinal: boolean;
}

export const MILESTONES: Milestone[] = [
  {
    num: "M01",
    month: "Month 01",
    track: "Mentor Pairing",
    lead: "Onboarding",
    sub: "& Commercial Charter",
    summary: "Your venture is mapped onto the commercialization framework and paired with a lead mentor.",
    desc: "Venture mapped onto the Nayokan commercialization framework. Operating budget, KPIs, and dedicated mentor pairings established. Intellectual property protocol and capitalization charter formalized.",
    deliverables: [
      "Commercialization Roadmap & KPI Architecture",
      "Lead Mentor & Industry Advisor Pairing",
      "IP & Governance Baseline Protocol",
    ],
    review: "Director & Lead Mentor Sign-Off",
    unlock: "Unlocks Sprint 02 Capital & Lab Access",
    isFinal: false,
  },
  {
    num: "M02",
    month: "Month 02",
    track: "Model Design",
    lead: "Model",
    sub: "& Unit Economics",
    summary: "Business model, pricing and unit economics tested against Cameroonian and CEMAC market realities.",
    desc: "Business model design, pricing architecture, and cost waterfall validated. Unit economics (CAC, LTV, gross margin) tested against Cameroonian and CEMAC market realities.",
    deliverables: [
      "Dynamic 3-Year Financial & Unit Economics Model",
      "Pricing Thesis & Target Margin Structure",
      "Operational Venture Architecture",
    ],
    review: "Financial & Unit Economics Gate",
    unlock: "Unlocks Pilot Budget & Testing Facilities",
    isFinal: false,
  },
  {
    num: "M03",
    month: "Month 03",
    track: "Field Validation",
    lead: "Market Pilots",
    sub: "& Commercial LoIs",
    summary: "First customer pilots and letters of intent, with prototypes tested in the field.",
    desc: "First customer pilots and binding letters of intent secured. Technical prototypes tested in live field environments with corporate, agricultural, or industrial partners.",
    deliverables: [
      "Minimum 2 Live Operational Pilots",
      "Binding Commercial Letters of Intent (LoI)",
      "Field Feasibility & Usage Telemetry",
    ],
    review: "Partner & Customer Validation Review",
    unlock: "Unlocks Production Engineering Allocation",
    isFinal: false,
  },
  {
    num: "M04",
    month: "Month 04",
    track: "Product Engine",
    lead: "Product Build",
    sub: "& Distribution Channels",
    summary: "The product is built against what the pilots showed, and distribution partners are engaged.",
    desc: "Engineering build iterated against real-world pilot telemetry. Supply chain, local manufacturing, and strategic distribution channel partnerships engaged.",
    deliverables: [
      "Commercial-Grade v1.0 Production Architecture",
      "Distribution & Supply Chain Partner MOUs",
      "Regulatory & Compliance Clearances",
    ],
    review: "Engineering & GTM Readiness Review",
    unlock: "Unlocks Investment Structuring Sprint",
    isFinal: false,
  },
  {
    num: "M05",
    month: "Month 05",
    track: "Due Diligence",
    lead: "Investment",
    sub: "Readiness & Data Room",
    summary: "Financial statements, cap table, corporate structure and data room prepared for due diligence.",
    desc: "Audited financial statements, cap table model, corporate structuring, and institutional data room prepared for rigorous venture capital due diligence.",
    deliverables: [
      "Fully Populated Institutional Data Room",
      "Clean Cap Table & Equity Allocation Model",
      "Board Governance Charter & Legal Structuring",
    ],
    review: "Nayokan Investment Committee Pre-Screen",
    unlock: "Fast-Tracks to Term Sheet Review",
    isFinal: false,
  },
  {
    num: "M06",
    month: "Month 06",
    track: "→ VC Fund",
    lead: "Handover",
    sub: "to Nayokan VC Fund",
    summary: "Ventures ready to grow move into the Nayokan Venture Capital pipeline, or into strategic partnerships.",
    desc: "Venture completes commercialization and transitions directly into the Nayokan VC pipeline for term sheet evaluation, or graduates into the active Nayokan Alumni Syndicate.",
    deliverables: [
      "Direct Term Sheet & Investment Committee Presentation",
      "Syndicated Co-Investor Introductions",
      "Ongoing Portfolio Operations & Advisory Support",
    ],
    review: "Final Investment Committee Handover",
    unlock: "Direct Venture Capital Equity Financing",
    isFinal: true,
  },
];

/** "six" for the current pathway; used in headings so the count is never typed by hand. */
const WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
export const MILESTONE_COUNT_WORD = WORDS[MILESTONES.length] ?? String(MILESTONES.length);
