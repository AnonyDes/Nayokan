import { describe, expect, it } from "vitest";
import type { Programme } from "./types";
import { formatOpeningDate, publicProgrammeStatus } from "./programme-status";

const NOW = new Date("2026-11-25T12:00:00Z");
const prog = (over: Partial<Pick<Programme, "status" | "opensOn" | "provenance">> = {}) => ({
  status: "under_development" as Programme["status"],
  provenance: { isDemo: false },
  ...over,
});

describe("formatOpeningDate", () => {
  it("formats an ISO date in English without shifting the day", () => {
    expect(formatOpeningDate("2027-01-12")).toBe("12 January 2027");
    expect(formatOpeningDate("2027-01-12T00:00:00+01:00")).toBe("12 January 2027");
  });
  it("rejects invalid dates", () => {
    expect(formatOpeningDate("soon")).toBeUndefined();
    expect(formatOpeningDate("2027-02-31")).toBeUndefined();
  });
});

describe("publicProgrammeStatus", () => {
  it("is Open for open and closing-soon programmes", () => {
    expect(publicProgrammeStatus(prog({ status: "open" }), NOW)).toMatchObject({ kind: "open", label: "Open", open: true });
    expect(publicProgrammeStatus(prog({ status: "closing_soon" }), NOW)).toMatchObject({ kind: "open", label: "Open" });
  });

  it("is Opening <date> with a confirmed future date", () => {
    expect(publicProgrammeStatus(prog({ opensOn: "2027-01-12" }), NOW)).toEqual({
      kind: "opening",
      label: "Opening 12 January 2027",
      open: false,
      opensOn: "2027-01-12",
    });
  });

  it("treats an opening date of today as still upcoming", () => {
    expect(publicProgrammeStatus(prog({ opensOn: "2026-11-25" }), NOW).kind).toBe("opening");
  });

  it("is Waitlist with no date, a past date, an invalid date or an unconfirmed date", () => {
    for (const p of [
      prog(),
      prog({ opensOn: "2026-11-24" }),
      prog({ opensOn: "next spring" }),
      prog({ opensOn: "2027-01-12", provenance: { isDemo: true, unconfirmedFields: ["opensOn"] } }),
      prog({ status: "closed" }),
      prog({ status: "upcoming" }),
      prog({ status: "pilot" }),
    ]) {
      expect(publicProgrammeStatus(p, NOW)).toEqual({ kind: "waitlist", label: "Waitlist", open: false });
    }
  });

  it("never says In development", () => {
    for (const status of ["open", "closing_soon", "upcoming", "closed", "pilot", "under_development"] as const) {
      expect(publicProgrammeStatus(prog({ status }), NOW).label).not.toMatch(/development/i);
    }
  });
});
