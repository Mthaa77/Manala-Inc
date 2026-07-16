import { describe, it, expect } from "vitest";
import { estimateReadingTime } from "@/lib/reading-time";

describe("estimateReadingTime", () => {
  it("returns a minimum of 1 minute for empty content", () => {
    const result = estimateReadingTime([]);
    expect(result.words).toBe(0);
    expect(result.minutes).toBe(1);
    expect(result.displayString).toBe("1 min read");
  });

  it("counts words across multiple paragraphs", () => {
    const result = estimateReadingTime(["one two three", "four five"]);
    expect(result.words).toBe(5);
  });

  it("rounds to the nearest whole minute", () => {
    // 330 words / 220 wpm = 1.5 -> rounds to 2
    const content = [Array.from({ length: 330 }, () => "word").join(" ")];
    const result = estimateReadingTime(content);
    expect(result.words).toBe(330);
    expect(result.minutes).toBe(2);
  });

  it("uses singular label for a 1-minute read", () => {
    const result = estimateReadingTime(["short article body"]);
    expect(result.minutes).toBe(1);
    expect(result.displayStringPlural).toBe("1 min read");
    expect(result.compactLabel).toBe("1 min");
  });

  it("uses plural label for multi-minute reads", () => {
    const content = [Array.from({ length: 660 }, () => "word").join(" ")];
    const result = estimateReadingTime(content);
    expect(result.minutes).toBe(3);
    expect(result.displayStringPlural).toBe("3 mins read");
    expect(result.compactLabel).toBe("3 min");
  });

  it("ignores extra whitespace when counting words", () => {
    const result = estimateReadingTime(["  spaced    out   words  "]);
    expect(result.words).toBe(3);
  });
});
