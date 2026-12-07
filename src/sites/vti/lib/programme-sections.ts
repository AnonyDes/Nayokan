import type { Programme, RichBlock } from "@/platform/content/types";
import { isUnconfirmed } from "@/platform/content/governance";
import type { MetaRailItem } from "@/ui/components/meta-rail";
import { programmeStatus } from "@/ui/components/programme-card";

// Editorial section order for a VTI programme. CMS headings map onto these
// keys; a section the CMS does not supply yet is left out rather than filled
// with invented content. Shared by the programme detail page and How to join,
// which reads individual sections (who it is for, requirements) by key.
export const SECTION_ORDER = [
  { key: "overview", title: "Overview", match: ["overview"] },
  { key: "why", title: "Why it matters", match: ["why it matters"] },
  { key: "audience", title: "Who it is for", match: ["target audience", "who it is for", "audience"] },
  { key: "learn", title: "What participants learn", match: ["objectives", "what participants learn", "learning outcomes", "curriculum"] },
  { key: "practice", title: "Practical activities", match: ["practical activities", "practical work"] },
  { key: "structure", title: "Programme structure", match: ["programme structure", "structure", "modules"] },
  { key: "pathway", title: "From training to enterprise", match: ["from training to enterprise", "from certificate to market", "after the programme"] },
  { key: "requirements", title: "Requirements", match: ["requirements", "entry requirements", "eligibility"] },
  { key: "outcomes", title: "Outcomes", match: ["outcomes"] },
  { key: "details", title: "Programme details", match: ["programme details"] },
] as const;

export type SectionKey = (typeof SECTION_ORDER)[number]["key"];

export type ProgrammeSection = { key: string; title: string; blocks: RichBlock[] };

/** The programme body split into known sections, in editorial order; empty sections are dropped. */
export function programmeSections(p: Programme): ProgrammeSection[] {
  const found: ProgrammeSection[] = [];
  let current: ProgrammeSection | null = null;
  for (const b of p.body ?? []) {
    if (b.type === "heading" && b.level === 2) {
      const text = b.text.toLowerCase();
      const known = SECTION_ORDER.find((s) => s.match.some((m) => text === m));
      current = { key: known?.key ?? text, title: known?.title ?? b.text, blocks: [] };
      found.push(current);
    } else if (current) {
      current.blocks.push(b);
    } else {
      current = { key: "overview", title: "Overview", blocks: [b] };
      found.push(current);
    }
  }
  if (!found.some((s) => s.key === "overview")) {
    found.unshift({ key: "overview", title: "Overview", blocks: [{ type: "paragraph", text: p.summary }] });
  }
  // Related opportunities are rendered as linked cards, not as prose.
  const body = found.filter((s) => !s.key.startsWith("related"));
  const ordered: ProgrammeSection[] = [];
  for (const s of SECTION_ORDER) {
    const section = body.find((b) => b.key === s.key);
    if (section && section.blocks.length > 0) ordered.push(section);
  }
  return [...ordered, ...body.filter((b) => b.blocks.length > 0 && !SECTION_ORDER.some((s) => s.key === b.key))];
}

/** One known section's blocks, or undefined when the programme does not state it. */
export function programmeSection(p: Programme, key: SectionKey): RichBlock[] | undefined {
  return programmeSections(p).find((s) => s.key === key)?.blocks;
}

/** Confirmed practical facts for a programme (format, duration, location…); unconfirmed or missing values drop out. */
export function programmeFacts(p: Programme): MetaRailItem[] {
  const fact = (label: string, value: string | undefined, field: string): MetaRailItem => ({
    label,
    value,
    unconfirmed: isUnconfirmed(p.provenance, field),
  });
  const status = programmeStatus(p);
  const intake = p.applicationDeadline
    ? `${status.label} · deadline ${new Date(p.applicationDeadline).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}`
    : status.label;
  return [
    { label: "Format", value: p.type },
    fact("Duration", p.duration, "duration"),
    fact("Location", p.location, "location"),
    fact("Delivery", p.deliveryMode, "deliveryMode"),
    fact("Certification", p.certification, "certification"),
    { label: "Status", value: isUnconfirmed(p.provenance, "applicationDeadline") ? status.label : intake },
  ];
}

/** Where a VTI waitlist / register-interest link goes: the single interest form on /apply. */
export const VTI_INTEREST_HREF = "/apply#form";

/** The steps to join, shown in full on How to join and in short on the Overview. */
export const JOIN_STEPS = [
  {
    num: "01",
    title: "Choose a programme",
    desc: "Read the programme pages to see what each one covers and who it is for.",
    tag: "Programmes",
  },
  {
    num: "02",
    title: "Register your interest",
    desc: "While a programme is not yet open, leave your details on the Apply page so the VTI team can contact you when applications open.",
    tag: "Waitlist",
  },
  {
    num: "03",
    title: "Apply when intake opens",
    desc: "Complete the online application: your details, your programme choice and your motivation.",
    tag: "Apply",
  },
  {
    num: "04",
    title: "Hear from the VTI team",
    desc: "The programme team reviews your application and replies in writing about next steps.",
    tag: "Response",
  },
] as const;
