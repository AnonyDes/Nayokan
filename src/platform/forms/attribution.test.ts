import { describe, expect, it } from "vitest";
import {
  appendLines,
  attributionLines,
  cleanCampaign,
  cleanHeardAbout,
  cleanSourcePage,
  formatCampaign,
  parseCampaign,
  readCampaign,
  sourcePageParam,
} from "./attribution";
import { enquirySchema, startupApplicationSchema } from "./schemas";

describe("parseCampaign", () => {
  it("keeps utm_source, utm_medium, utm_campaign and ref", () => {
    expect(parseCampaign("?utm_source=newsletter&utm_medium=email&utm_campaign=jan&ref=abc&x=1")).toEqual({
      utm_source: "newsletter",
      utm_medium: "email",
      utm_campaign: "jan",
      ref: "abc",
    });
  });

  it("returns null when no campaign parameter is present", () => {
    expect(parseCampaign("?programme=p004")).toBeNull();
    expect(parseCampaign("")).toBeNull();
    expect(parseCampaign("?utm_source=%20%20")).toBeNull();
  });

  it("ignores confirmation pages, whose ref is the submission reference", () => {
    expect(parseCampaign("?ref=APP/VTI/2026/001", "/apply/success")).toBeNull();
    expect(parseCampaign("?ref=partner", "/apply")).toEqual({ ref: "partner" });
  });

  it("strips newlines and caps length", () => {
    const parsed = parseCampaign(`?utm_campaign=${encodeURIComponent("a\nHeard about us: x")}&utm_source=${"s".repeat(500)}`);
    expect(parsed?.utm_campaign).toBe("a Heard about us: x");
    expect(parsed?.utm_source).toHaveLength(100);
  });
});

describe("readCampaign", () => {
  it("round-trips stored JSON and rejects junk", () => {
    expect(readCampaign(JSON.stringify({ utm_source: "x", other: "y" }))).toEqual({ utm_source: "x" });
    expect(readCampaign("not json")).toBeNull();
    expect(readCampaign(JSON.stringify({ utm_source: 3 }))).toBeNull();
    expect(readCampaign(null)).toBeNull();
  });
});

describe("formatCampaign", () => {
  it("lists parameters in a fixed order", () => {
    expect(formatCampaign({ ref: "abc", utm_source: "li" })).toBe("utm_source=li, ref=abc");
    expect(formatCampaign(null)).toBe("");
  });
});

describe("clean helpers", () => {
  it("accepts only paths for the source page", () => {
    expect(cleanSourcePage("/venture-capital/partner?x=1#top")).toBe("/venture-capital/partner");
    expect(cleanSourcePage("https://evil.example")).toBe("");
    expect(cleanSourcePage("//evil.example")).toBe("");
    expect(cleanSourcePage(undefined)).toBe("");
  });

  it("caps the campaign tag", () => {
    expect(cleanCampaign("x".repeat(400))).toHaveLength(300);
    expect(cleanCampaign("a\r\nb")).toBe("a b");
  });

  it("accepts only the listed heard-about answers", () => {
    expect(cleanHeardAbout("Event")).toBe("Event");
    expect(cleanHeardAbout("Billboard")).toBe("");
    expect(cleanHeardAbout(undefined)).toBe("");
  });
});

describe("sourcePageParam", () => {
  it("prefers the submitted page, in the existing slug style", () => {
    expect(sourcePageParam("/venture-capital/partner/", "venture-capital")).toBe("venture-capital/partner");
    expect(sourcePageParam("/", "contact")).toBe("home");
    expect(sourcePageParam("", "contact")).toBe("contact");
    expect(sourcePageParam(undefined, "hospitality")).toBe("hospitality");
  });
});

describe("attributionLines / appendLines", () => {
  it("builds labelled lines and skips empty values", () => {
    expect(
      attributionLines({ site: "vti", sourcePage: "/apply", campaign: "utm_source=x", heardAbout: "Event" }),
    ).toEqual(["Source page: /apply (vti)", "Campaign: utm_source=x", "Heard about us: Event"]);
    expect(attributionLines({ site: "vti", sourcePage: "", campaign: "", heardAbout: "" })).toEqual([]);
    expect(attributionLines({ sourcePage: "/contact" })).toEqual(["Source page: /contact"]);
  });

  it("appends after the user's text with a blank line", () => {
    expect(appendLines("Hello", ["Source page: /contact"])).toBe("Hello\n\nSource page: /contact");
    expect(appendLines("Hello", [])).toBe("Hello");
    expect(appendLines("", ["Campaign: x"])).toBe("Campaign: x");
    expect(appendLines(undefined, [])).toBe("");
  });
});

describe("schemas carry attribution without rejecting submissions", () => {
  const enquiry = { name: "A", email: "a@example.org", enquiryType: "Other", message: "Hi" };

  it("cleans values instead of failing validation", () => {
    const parsed = enquirySchema.safeParse({
      ...enquiry,
      sourcePage: "javascript:alert(1)",
      campaign: "c".repeat(1000),
      heardAbout: "Billboard",
    });
    expect(parsed.success).toBe(true);
    expect(parsed.data).toMatchObject({ sourcePage: "", heardAbout: "" });
    expect(parsed.data?.campaign).toHaveLength(300);
  });

  it("is optional", () => {
    const parsed = enquirySchema.safeParse(enquiry);
    expect(parsed.success).toBe(true);
    expect(parsed.data).toMatchObject({ sourcePage: "", campaign: "", heardAbout: "" });
  });

  it("keeps the startup innovation source separate from heard-about", () => {
    const parsed = startupApplicationSchema.safeParse({
      fullName: "A",
      email: "a@example.org",
      ventureName: "V",
      problem: "P",
      solution: "S",
      sector: "Health",
      stage: "Idea",
      source: "Corporate spin-out",
      heardAbout: "Social media",
      consentReview: "on",
      confirmAccurate: "on",
      consentContact: "on",
    });
    expect(parsed.data).toMatchObject({ source: "Corporate spin-out", heardAbout: "Social media" });
  });
});
