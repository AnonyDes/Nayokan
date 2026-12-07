import { describe, expect, it } from "vitest";
import { filterAnswers, parseProgress, serialiseProgress } from "./progress";

const CONSENTS = ["confirmAccurate", "consentContact"];

describe("serialiseProgress", () => {
  it("never stores consent keys or empty answers", () => {
    const json = serialiseProgress(
      { fullName: "Aïcha", email: "", confirmAccurate: "on", consentContact: "on", programme: "p004" },
      CONSENTS,
      new Date("2026-11-25T10:00:00Z"),
    );
    expect(JSON.parse(json!)).toEqual({
      v: 1,
      savedAt: "2026-11-25T10:00:00.000Z",
      values: { fullName: "Aïcha", programme: "p004" },
    });
  });

  it("returns null when there is nothing to save", () => {
    expect(serialiseProgress({ confirmAccurate: "on", email: "" }, CONSENTS)).toBeNull();
  });
});

describe("parseProgress", () => {
  it("restores answers but skips consents, even if they were stored", () => {
    const raw = JSON.stringify({ v: 1, savedAt: "x", values: { fullName: "A", consentContact: "on", n: 3 } });
    expect(parseProgress(raw, CONSENTS)).toEqual({ fullName: "A" });
  });

  it("ignores missing, malformed or other-version data", () => {
    expect(parseProgress(null, CONSENTS)).toEqual({});
    expect(parseProgress("{nope", CONSENTS)).toEqual({});
    expect(parseProgress(JSON.stringify({ v: 2, values: { a: "b" } }), CONSENTS)).toEqual({});
    expect(parseProgress(JSON.stringify(["a"]), CONSENTS)).toEqual({});
  });
});

describe("filterAnswers", () => {
  it("caps value length", () => {
    expect(filterAnswers({ motivation: "x".repeat(30_000) }, [])["motivation"]).toHaveLength(20_000);
  });
});
