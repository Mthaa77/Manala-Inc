import { describe, it, expect } from "vitest";
import { insights, getInsight, getPublishedInsights, getRelatedInsights } from "@/data/insights";
import {
  practiceAreas,
  getPracticeArea,
  getRelatedPracticeAreas,
} from "@/data/practiceAreas";
import { teamMembers, getTeamMember } from "@/data/team";
import { sectors, getSector } from "@/data/sectors";

describe("insights lookups", () => {
  it("getInsight returns the matching insight", () => {
    const first = insights[0];
    expect(getInsight(first.slug)).toBe(first);
  });

  it("getInsight returns undefined for an unknown slug", () => {
    expect(getInsight("does-not-exist")).toBeUndefined();
  });

  it("getPublishedInsights only returns published articles", () => {
    const published = getPublishedInsights();
    expect(published.every((i) => i.published)).toBe(true);
  });

  it("getRelatedInsights returns up to 3 when no slug is given", () => {
    expect(getRelatedInsights().length).toBeLessThanOrEqual(3);
  });

  it("getRelatedInsights filters by practice area and published flag", () => {
    const withArea = insights.find((i) => i.published && i.practiceArea);
    if (withArea?.practiceArea) {
      const related = getRelatedInsights(withArea.practiceArea);
      expect(
        related.every((i) => i.practiceArea === withArea.practiceArea && i.published)
      ).toBe(true);
    }
  });
});

describe("practice area lookups", () => {
  it("getPracticeArea returns the matching area", () => {
    const first = practiceAreas[0];
    expect(getPracticeArea(first.slug)).toBe(first);
  });

  it("getPracticeArea returns undefined for an unknown slug", () => {
    expect(getPracticeArea("unknown")).toBeUndefined();
  });

  it("getRelatedPracticeAreas excludes the given slug", () => {
    const slug = practiceAreas[0].slug;
    const related = getRelatedPracticeAreas(slug);
    expect(related.some((p) => p.slug === slug)).toBe(false);
    expect(related).toHaveLength(practiceAreas.length - 1);
  });
});

describe("team lookups", () => {
  it("getTeamMember returns the matching member", () => {
    const first = teamMembers[0];
    expect(getTeamMember(first.slug)).toBe(first);
  });

  it("getTeamMember returns undefined for an unknown slug", () => {
    expect(getTeamMember("nobody")).toBeUndefined();
  });
});

describe("sector lookups", () => {
  it("getSector returns the matching sector", () => {
    const first = sectors[0];
    expect(getSector(first.slug)).toBe(first);
  });

  it("getSector returns undefined for an unknown slug", () => {
    expect(getSector("unknown")).toBeUndefined();
  });
});
