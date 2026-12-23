import { describe, expect, it } from "vitest";
import { trainingRegistrationSchema } from "./schemas";
import { QUALITY_CONTROL_TRAINING, registrationOpen } from "@/platform/content/trainings";

const valid = {
  fullName: "Test Trainee",
  phone: "+237 600 000 000",
  email: "",
  town: "Yaoundé",
  profile: "student",
  consentContact: "on",
};

describe("trainingRegistrationSchema", () => {
  it("accepts a registration without an email", () => {
    expect(trainingRegistrationSchema.safeParse(valid).success).toBe(true);
  });

  it.each([
    ["fullName", { fullName: " " }],
    ["phone", { phone: "1234" }],
    ["email", { email: "not-an-email" }],
    ["town", { town: "" }],
    ["profile", { profile: "" }],
    ["profile", { profile: "Student" }],
    ["consentContact", { consentContact: undefined }],
  ])("rejects a bad %s", (field, patch) => {
    const result = trainingRegistrationSchema.safeParse({ ...valid, ...patch });
    expect(result.success).toBe(false);
    expect(result.error?.issues[0].path[0]).toBe(field);
  });
});

describe("registrationOpen", () => {
  it("is open on the deadline day in Cameroon and closed after it", () => {
    expect(registrationOpen(QUALITY_CONTROL_TRAINING, new Date("2027-01-07T22:59:00Z"))).toBe(true);
    expect(registrationOpen(QUALITY_CONTROL_TRAINING, new Date("2027-01-07T23:00:00Z"))).toBe(false);
  });
});
