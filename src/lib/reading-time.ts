/**
 * Reading time estimator for insight articles.
 *
 * Legal writing is denser than general prose, so we use a slightly
 * conservative 220 words-per-minute average (the typical blog reading
 * speed is 250-300 wpm). The estimate is intentionally approximate —
 * it exists to set reader expectations, not to bill time.
 */

export interface ReadingTimeEstimate {
  /** Whole-minute estimate (minimum 1). */
  minutes: number;
  /** Total word count across all paragraphs. */
  words: number;
  /** Display string e.g. "5 min read". */
  displayString: string;
  /** Pluralised display string e.g. "5 mins read" / "1 min read". */
  displayStringPlural: string;
  /** Compact duration label e.g. "5 min" / "1 min" (no "read" suffix). */
  compactLabel: string;
}

const WORDS_PER_MINUTE = 220;

/**
 * Estimate reading time for an insight article.
 *
 * Joins all paragraphs, splits on whitespace, counts the resulting
 * tokens as words. Rounds to the nearest integer, with a minimum of
 * 1 minute (we never want to display "0 min read").
 *
 * Pluralisation: returns both singular ("1 min read") and plural
 * ("5 mins read") forms so consumers can choose. The compact label
 * is the same regardless of plurality ("1 min" / "5 min") because
 * "5 mins" reads awkwardly as a unit tag.
 */
export function estimateReadingTime(content: string[]): ReadingTimeEstimate {
  const text = content.join(" ").trim();
  // An empty array should still produce "1 min read" rather than NaN.
  const words = text.length === 0 ? 0 : text.split(/\s+/).filter(Boolean).length;
  const rawMinutes = words / WORDS_PER_MINUTE;
  const rounded = Math.round(rawMinutes);
  const minutes = Math.max(1, rounded);
  // Grammar fix: "1 min read" (singular) vs "5 mins read" (plural).
  // The compact label stays singular-form ("5 min") because unit tags
  // like "5 min" / "3 hr" / "2 day" read more naturally as abbreviated
  // quantities than their pluralised forms.
  const displayString = `${minutes} min read`;
  const displayStringPlural = `${minutes} ${minutes === 1 ? "min" : "mins"} read`;
  const compactLabel = `${minutes} min`;
  return {
    minutes,
    words,
    displayString,
    displayStringPlural,
    compactLabel,
  };
}
