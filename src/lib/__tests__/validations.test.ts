import { describe, it, expect } from "vitest";
import {
  contactFormSchema,
  newsletterSchema,
  callBackSchema,
  sanitiseForLog,
} from "@/lib/validations";

const validContact = {
  fullName: "Jane Doe",
  organisation: "Acme Ltd",
  email: "jane@example.com",
  phone: "+27 82 555 1234",
  practiceArea: "employment-law",
  preferredContactMethod: "Email" as const,
  summary: "I would like to enquire about an employment dispute matter please.",
  consent: true,
  company_website: "",
};

describe("contactFormSchema", () => {
  it("accepts a fully valid submission", () => {
    const result = contactFormSchema.safeParse(validContact);
    expect(result.success).toBe(true);
  });

  it("allows an empty organisation", () => {
    const result = contactFormSchema.safeParse({ ...validContact, organisation: "" });
    expect(result.success).toBe(true);
  });

  it("rejects a name shorter than 2 characters", () => {
    const result = contactFormSchema.safeParse({ ...validContact, fullName: "J" });
    expect(result.success).toBe(false);
  });

  it("rejects an invalid email", () => {
    const result = contactFormSchema.safeParse({ ...validContact, email: "not-an-email" });
    expect(result.success).toBe(false);
  });

  it("rejects phone numbers with letters", () => {
    const result = contactFormSchema.safeParse({ ...validContact, phone: "call me" });
    expect(result.success).toBe(false);
  });

  it("rejects a summary shorter than 20 characters", () => {
    const result = contactFormSchema.safeParse({ ...validContact, summary: "too short" });
    expect(result.success).toBe(false);
  });

  it("rejects when consent is not given", () => {
    const result = contactFormSchema.safeParse({ ...validContact, consent: false });
    expect(result.success).toBe(false);
  });

  it("rejects an invalid preferredContactMethod", () => {
    const result = contactFormSchema.safeParse({
      ...validContact,
      preferredContactMethod: "Fax",
    });
    expect(result.success).toBe(false);
  });

  it("rejects a filled honeypot field", () => {
    const result = contactFormSchema.safeParse({
      ...validContact,
      company_website: "http://spam.example",
    });
    expect(result.success).toBe(false);
  });
});

describe("newsletterSchema", () => {
  it("accepts a valid opt-in", () => {
    const result = newsletterSchema.safeParse({
      email: "reader@example.com",
      consent: true,
      company_website: "",
    });
    expect(result.success).toBe(true);
  });

  it("requires explicit consent", () => {
    const result = newsletterSchema.safeParse({
      email: "reader@example.com",
      consent: false,
    });
    expect(result.success).toBe(false);
  });

  it("rejects an invalid email", () => {
    const result = newsletterSchema.safeParse({ email: "bad", consent: true });
    expect(result.success).toBe(false);
  });
});

describe("callBackSchema", () => {
  const validCallBack = {
    name: "John Smith",
    phone: "0821234567",
    preferredTime: "Morning" as const,
    topic: "Contract review",
    consent: true,
    company_website: "",
  };

  it("accepts a valid call-back request", () => {
    expect(callBackSchema.safeParse(validCallBack).success).toBe(true);
  });

  it("allows an omitted topic", () => {
    const { topic: _topic, ...rest } = validCallBack;
    expect(callBackSchema.safeParse(rest).success).toBe(true);
  });

  it("rejects an invalid preferredTime", () => {
    const result = callBackSchema.safeParse({ ...validCallBack, preferredTime: "Evening" });
    expect(result.success).toBe(false);
  });

  it("requires consent", () => {
    const result = callBackSchema.safeParse({ ...validCallBack, consent: false });
    expect(result.success).toBe(false);
  });
});

describe("sanitiseForLog", () => {
  it("returns an empty string for undefined", () => {
    expect(sanitiseForLog(undefined)).toBe("");
  });

  it("returns an empty string for an empty string", () => {
    expect(sanitiseForLog("")).toBe("");
  });

  it("collapses whitespace and trims", () => {
    expect(sanitiseForLog("  hello   world \n\t here ")).toBe("hello world here");
  });

  it("truncates to the default max length of 200", () => {
    const long = "a".repeat(500);
    expect(sanitiseForLog(long)).toHaveLength(200);
  });

  it("respects a custom max length", () => {
    expect(sanitiseForLog("abcdef", 3)).toBe("abc");
  });
});
