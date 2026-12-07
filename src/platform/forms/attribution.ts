// Form attribution (W-05): which page a form was sent from, which campaign
// brought the visitor, and how they say they heard about Nayokan.
//
// Pure, isomorphic helpers: used by the client (capture + hidden inputs) and
// by the server actions (sanitise + label lines). The submission RPCs have no
// dedicated columns yet, so the values travel as labelled lines appended to
// an existing free-text parameter.

/** Neutral answers for "How did you hear about us?". */
export const HEARD_ABOUT_OPTIONS = [
  "Search engine",
  "Social media",
  "Friend or colleague",
  "Higher institute or other institution",
  "Partner organisation",
  "Event",
  "News or media",
  "Other",
] as const;
export type HeardAbout = (typeof HEARD_ABOUT_OPTIONS)[number];

/** Landing-URL parameters kept as the campaign tag, in display order. */
export const CAMPAIGN_PARAMS = ["utm_source", "utm_medium", "utm_campaign", "ref"] as const;
export type CampaignParam = (typeof CAMPAIGN_PARAMS)[number];
export type Campaign = Partial<Record<CampaignParam, string>>;

/** sessionStorage key for the captured campaign tag. */
export const CAMPAIGN_STORAGE_KEY = "nayokan:campaign";

const MAX_PARAM = 100;
const MAX_CAMPAIGN = 300;
const MAX_PAGE = 200;

/**
 * Collapse whitespace (including newlines, so a value can never forge an extra
 * labelled line), drop other control characters, trim and cap.
 */
export function cleanText(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/\s+/g, " ")
    .replace(/[\u0000-\u001f\u007f]/g, "")
    .trim()
    .slice(0, max);
}

/**
 * Read the campaign parameters from a query string. Returns null when none are
 * present. Confirmation pages (`…/success`) are skipped: their `ref` is the
 * submission reference, not a referral code.
 */
export function parseCampaign(search: string, pathname = ""): Campaign | null {
  if (/\/success\/?$/.test(pathname)) return null;
  const params = new URLSearchParams(search);
  const out: Campaign = {};
  for (const key of CAMPAIGN_PARAMS) {
    const v = cleanText(params.get(key), MAX_PARAM);
    if (v) out[key] = v;
  }
  return Object.keys(out).length ? out : null;
}

/** Validate a stored campaign (JSON from sessionStorage). */
export function readCampaign(raw: string | null | undefined): Campaign | null {
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;
    const out: Campaign = {};
    for (const key of CAMPAIGN_PARAMS) {
      const v = cleanText((parsed as Record<string, unknown>)[key], MAX_PARAM);
      if (v) out[key] = v;
    }
    return Object.keys(out).length ? out : null;
  } catch {
    return null;
  }
}

/** `utm_source=newsletter, utm_medium=email, ref=abc` — the hidden input value. */
export function formatCampaign(campaign: Campaign | null | undefined): string {
  if (!campaign) return "";
  return CAMPAIGN_PARAMS.filter((k) => campaign[k])
    .map((k) => `${k}=${campaign[k]}`)
    .join(", ");
}

/** Server-side clean-up of the submitted hidden page value: a path, nothing else. */
export function cleanSourcePage(value: unknown): string {
  const v = cleanText(value, MAX_PAGE).replace(/[?#].*$/, "");
  return v.startsWith("/") && !v.startsWith("//") && !/\s/.test(v) ? v : "";
}

export const cleanCampaign = (value: unknown): string => cleanText(value, MAX_CAMPAIGN);

export function cleanHeardAbout(value: unknown): HeardAbout | "" {
  const v = cleanText(value, 60);
  return (HEARD_ABOUT_OPTIONS as readonly string[]).includes(v) ? (v as HeardAbout) : "";
}

/**
 * `p_source_page` value. Prefers the submitted path, written in the existing
 * slug style ("/venture-capital/partner/" → "venture-capital/partner",
 * "/" → "home"); falls back to the form's fixed value.
 */
export function sourcePageParam(sourcePage: string | undefined, fallback: string): string {
  if (!sourcePage) return fallback;
  return sourcePage.replace(/^\/+|\/+$/g, "") || "home";
}

export interface Attribution {
  site?: string | null;
  sourcePage?: string;
  campaign?: string;
  heardAbout?: string;
}

/** Labelled lines for the free-text RPC parameter. Empty values are omitted. */
export function attributionLines({ site, sourcePage, campaign, heardAbout }: Attribution): string[] {
  const lines: string[] = [];
  if (sourcePage) lines.push(`Source page: ${site ? `${sourcePage} (${site})` : sourcePage}`);
  if (campaign) lines.push(`Campaign: ${campaign}`);
  if (heardAbout) lines.push(`Heard about us: ${heardAbout}`);
  return lines;
}

/** Append attribution lines after the user's own text, separated by a blank line. */
export function appendLines(base: string | null | undefined, lines: string[]): string {
  const text = base?.trim() ?? "";
  if (!lines.length) return text;
  return text ? `${text}\n\n${lines.join("\n")}` : lines.join("\n");
}
