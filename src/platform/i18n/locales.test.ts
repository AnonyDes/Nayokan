import { describe, expect, it } from "vitest";
import { localePath, parseLocale } from "./locales";
import { localizedAlternates } from "@/platform/seo/site-metadata";

describe("localePath", () => {
  it("leaves English unprefixed and puts French under /fr", () => {
    expect(localePath("en", "/training/quality-control")).toBe("/training/quality-control");
    expect(localePath("fr", "/training/quality-control")).toBe("/fr/training/quality-control");
    expect(localePath("fr", "/")).toBe("/fr");
  });
});

describe("parseLocale", () => {
  it("falls back to English for anything unknown", () => {
    expect(parseLocale("fr")).toBe("fr");
    expect(parseLocale("de")).toBe("en");
    expect(parseLocale(null)).toBe("en");
  });
});

describe("localizedAlternates", () => {
  it("self-canonicals each locale and lists every language", () => {
    expect(localizedAlternates("/training/quality-control", "fr")).toEqual({
      canonical: "/fr/training/quality-control",
      languages: {
        en: "/training/quality-control",
        fr: "/fr/training/quality-control",
        "x-default": "/training/quality-control",
      },
    });
  });
});
