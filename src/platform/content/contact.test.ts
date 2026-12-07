import { describe, expect, it } from "vitest";
import { confirmedContactLines } from "./contact";
import { siteSettings } from "./fixtures/data";

const full = {
  contactEmail: "hello@example.org",
  phone: "+237 600 00 00 00",
  whatsapp: "+237 600-00-00-01",
  address: "1 Example Street, Yaoundé",
  admissionsHours: "Monday to Friday, 08:00 to 16:00",
};

describe("confirmedContactLines", () => {
  it("returns every confirmed line with the right links, in order", () => {
    const lines = confirmedContactLines({ ...full, provenance: { isDemo: false } });
    expect(lines.map((l) => l.field)).toEqual(["contactEmail", "phone", "whatsapp", "address", "admissionsHours"]);
    expect(lines.find((l) => l.field === "contactEmail")?.href).toBe("mailto:hello@example.org");
    expect(lines.find((l) => l.field === "phone")?.href).toBe("tel:+237600000000");
    expect(lines.find((l) => l.field === "whatsapp")?.href).toBe("https://wa.me/237600000001");
    expect(lines.find((l) => l.field === "address")?.href).toBeUndefined();
    expect(lines.find((l) => l.field === "admissionsHours")?.href).toBeUndefined();
  });

  it("withholds unconfirmed and empty values", () => {
    const lines = confirmedContactLines({
      ...full,
      phone: "  ",
      provenance: { isDemo: true, unconfirmedFields: ["contactEmail", "whatsapp", "admissionsHours"] },
    });
    expect(lines.map((l) => l.field)).toEqual(["address"]);
  });

  it("returns nothing when nothing is confirmed, so the block is hidden", () => {
    expect(confirmedContactLines({ provenance: { isDemo: true } })).toEqual([]);
    expect(
      confirmedContactLines({ ...full, provenance: { isDemo: true, unconfirmedFields: Object.keys(full) } }),
    ).toEqual([]);
  });

  it("splits several phone numbers into one tel: line each", () => {
    const lines = confirmedContactLines({
      phone: "+237 678 905 593 / +237 692 952 742",
      provenance: { isDemo: false },
    });
    expect(lines.map((l) => [l.key, l.value, l.href])).toEqual([
      ["phone", "+237 678 905 593", "tel:+237678905593"],
      ["phone-1", "+237 692 952 742", "tel:+237692952742"],
    ]);
  });

  it("shows the confirmed email, phones and location for fixture sites; hours and WhatsApp stay withheld (D9)", () => {
    for (const settings of Object.values(siteSettings)) {
      expect(confirmedContactLines(settings).map((l) => l.value)).toEqual([
        "info@nayokan.org",
        "+237 678 905 593",
        "+237 692 952 742",
        "+237 654 428 212",
        "RFVH+33J, Yaoundé, Cameroon",
      ]);
    }
  });
});
