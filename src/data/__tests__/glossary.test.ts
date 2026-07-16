import { describe, it, expect } from "vitest";
import {
  GLOSSARY_ENTRIES,
  resolveGlossaryEntry,
  parseGlossaryText,
} from "@/data/glossary";

describe("resolveGlossaryEntry", () => {
  it("resolves a canonical acronym", () => {
    const entry = resolveGlossaryEntry("CCMA");
    expect(entry).toBeDefined();
    expect(entry?.acronym).toBe("CCMA");
  });

  it("resolves an alias to its canonical entry", () => {
    const entry = resolveGlossaryEntry("BEE");
    expect(entry?.acronym).toBe("B-BBEE");
  });

  it("returns undefined for an unknown token", () => {
    expect(resolveGlossaryEntry("NOPE")).toBeUndefined();
  });

  it("is case-sensitive (lowercase does not match)", () => {
    expect(resolveGlossaryEntry("ccma")).toBeUndefined();
  });
});

describe("parseGlossaryText", () => {
  it("returns an empty array for empty input", () => {
    expect(parseGlossaryText("")).toEqual([]);
  });

  it("returns a single text segment when there are no matches", () => {
    const segments = parseGlossaryText("no acronyms here");
    expect(segments).toEqual([{ type: "text", text: "no acronyms here" }]);
  });

  it("wraps a matched acronym as a glossary segment", () => {
    const segments = parseGlossaryText("Refer the matter to the CCMA today.");
    const glossary = segments.filter((s) => s.type === "glossary");
    expect(glossary).toHaveLength(1);
    expect(glossary[0].text).toBe("CCMA");
    expect(glossary[0].entry?.acronym).toBe("CCMA");
  });

  it("preserves surrounding plain text around a match", () => {
    const segments = parseGlossaryText("the CCMA process");
    expect(segments[0]).toEqual({ type: "text", text: "the " });
    expect(segments[segments.length - 1]).toEqual({ type: "text", text: " process" });
  });

  it("reconstructs the original text from all segments", () => {
    const input = "The CCMA and the B-BBEE codes both apply.";
    const segments = parseGlossaryText(input);
    expect(segments.map((s) => s.text).join("")).toBe(input);
  });
});

describe("GLOSSARY_ENTRIES data integrity", () => {
  it("has unique acronyms", () => {
    const acronyms = GLOSSARY_ENTRIES.map((e) => e.acronym);
    expect(new Set(acronyms).size).toBe(acronyms.length);
  });

  it("every entry has a full form and definition", () => {
    for (const entry of GLOSSARY_ENTRIES) {
      expect(entry.fullForm.length).toBeGreaterThan(0);
      expect(entry.definition.length).toBeGreaterThan(0);
    }
  });
});
