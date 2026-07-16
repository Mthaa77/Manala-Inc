import { describe, it, expect, beforeEach } from "vitest";
import { useReadingList } from "@/lib/reading-list-store";

const STORAGE_KEY = "manala-reading-list";

function reset() {
  window.localStorage.clear();
  useReadingList.setState({ savedSlugs: [], hasHydrated: false });
}

describe("useReadingList store", () => {
  beforeEach(reset);

  it("starts empty and unhydrated", () => {
    const state = useReadingList.getState();
    expect(state.savedSlugs).toEqual([]);
    expect(state.hasHydrated).toBe(false);
  });

  it("adds a slug and persists it to localStorage", () => {
    useReadingList.getState().add("popia-explained");
    expect(useReadingList.getState().savedSlugs).toEqual(["popia-explained"]);
    expect(JSON.parse(window.localStorage.getItem(STORAGE_KEY)!)).toEqual([
      "popia-explained",
    ]);
  });

  it("does not add duplicates", () => {
    const { add } = useReadingList.getState();
    add("a");
    add("a");
    expect(useReadingList.getState().savedSlugs).toEqual(["a"]);
  });

  it("toggle adds then removes a slug", () => {
    const { toggle } = useReadingList.getState();
    toggle("x");
    expect(useReadingList.getState().savedSlugs).toEqual(["x"]);
    toggle("x");
    expect(useReadingList.getState().savedSlugs).toEqual([]);
  });

  it("remove is a no-op for an unsaved slug", () => {
    useReadingList.getState().add("a");
    useReadingList.getState().remove("b");
    expect(useReadingList.getState().savedSlugs).toEqual(["a"]);
  });

  it("clear empties the list", () => {
    const s = useReadingList.getState();
    s.add("a");
    s.add("b");
    useReadingList.getState().clear();
    expect(useReadingList.getState().savedSlugs).toEqual([]);
  });

  it("has() returns false until hydrated", () => {
    // Manually seed state without marking hydrated.
    useReadingList.setState({ savedSlugs: ["a"], hasHydrated: false });
    expect(useReadingList.getState().has("a")).toBe(false);
    useReadingList.setState({ hasHydrated: true });
    expect(useReadingList.getState().has("a")).toBe(true);
    expect(useReadingList.getState().has("z")).toBe(false);
  });

  it("snapshot returns a copy, not the live array", () => {
    useReadingList.getState().add("a");
    const snap = useReadingList.getState().snapshot();
    snap.push("mutated");
    expect(useReadingList.getState().savedSlugs).toEqual(["a"]);
  });

  it("hydrate loads persisted slugs and is idempotent", () => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(["saved-1", "saved-2"]));
    useReadingList.getState().hydrate();
    expect(useReadingList.getState().hasHydrated).toBe(true);
    expect(useReadingList.getState().savedSlugs).toEqual(["saved-1", "saved-2"]);

    // A second hydrate should not overwrite current state.
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(["different"]));
    useReadingList.getState().hydrate();
    expect(useReadingList.getState().savedSlugs).toEqual(["saved-1", "saved-2"]);
  });

  it("hydrate tolerates malformed storage payloads", () => {
    window.localStorage.setItem(STORAGE_KEY, "{not json");
    useReadingList.getState().hydrate();
    expect(useReadingList.getState().savedSlugs).toEqual([]);

    reset();
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ nope: true }));
    useReadingList.getState().hydrate();
    expect(useReadingList.getState().savedSlugs).toEqual([]);
  });

  it("filters out non-string entries from storage", () => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(["ok", 5, null, "fine"]));
    useReadingList.getState().hydrate();
    expect(useReadingList.getState().savedSlugs).toEqual(["ok", "fine"]);
  });
});
