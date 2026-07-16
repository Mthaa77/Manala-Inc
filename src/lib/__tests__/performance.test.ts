import { describe, it, expect, vi, afterEach } from "vitest";
import {
  createMemoizedSelector,
  debounce,
  getAnimationDuration,
  observeElement,
  IMAGE_SIZES,
} from "@/lib/performance";

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe("createMemoizedSelector", () => {
  it("only recomputes when the input reference changes", () => {
    const selector = vi.fn((data: { n: number }) => data.n * 2);
    const memoized = createMemoizedSelector(selector);

    const input = { n: 5 };
    expect(memoized(input)).toBe(10);
    expect(memoized(input)).toBe(10);
    expect(selector).toHaveBeenCalledTimes(1);

    const newInput = { n: 7 };
    expect(memoized(newInput)).toBe(14);
    expect(selector).toHaveBeenCalledTimes(2);
  });

  it("keeps the previous result when isEqual reports equality", () => {
    const selector = (data: number) => ({ value: data });
    const isEqual = (a: { value: number }, b: { value: number }) => a.value === b.value;
    const memoized = createMemoizedSelector(selector, isEqual);

    const first = memoized(1);
    const second = memoized(1 as number);
    // Different input reference (primitive equal) triggers recompute path,
    // but isEqual keeps the cached object reference.
    expect(second).toBe(first);
  });
});

describe("debounce", () => {
  it("invokes the function only once after the wait period", () => {
    vi.useFakeTimers();
    const fn = vi.fn();
    const debounced = debounce(fn, 200);

    debounced();
    debounced();
    debounced();
    expect(fn).not.toHaveBeenCalled();

    vi.advanceTimersByTime(200);
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it("passes the latest arguments through", () => {
    vi.useFakeTimers();
    const fn = vi.fn();
    const debounced = debounce(fn, 100);

    debounced("a");
    debounced("b");
    vi.advanceTimersByTime(100);
    expect(fn).toHaveBeenCalledWith("b");
  });
});

describe("getAnimationDuration", () => {
  it("returns 0 when reduced motion is preferred", () => {
    expect(getAnimationDuration(500, true)).toBe(0);
  });

  it("returns the duration otherwise", () => {
    expect(getAnimationDuration(500, false)).toBe(500);
  });
});

describe("observeElement", () => {
  it("returns null when the element is missing", () => {
    expect(observeElement(null, () => {})).toBeNull();
  });

  it("returns null when IntersectionObserver is unavailable", () => {
    const original = globalThis.IntersectionObserver;
    // @ts-expect-error deliberately removing for the test
    delete globalThis.IntersectionObserver;
    const el = document.createElement("div");
    expect(observeElement(el, () => {})).toBeNull();
    globalThis.IntersectionObserver = original;
  });

  it("observes the element and returns a cleanup function", () => {
    const observe = vi.fn();
    const unobserve = vi.fn();
    const disconnect = vi.fn();
    globalThis.IntersectionObserver = vi.fn(() => ({
      observe,
      unobserve,
      disconnect,
      takeRecords: () => [],
      root: null,
      rootMargin: "",
      thresholds: [],
    })) as unknown as typeof IntersectionObserver;

    const el = document.createElement("div");
    const cleanup = observeElement(el, () => {});
    expect(observe).toHaveBeenCalledWith(el);
    expect(cleanup).toBeTypeOf("function");

    cleanup?.();
    expect(unobserve).toHaveBeenCalledWith(el);
    expect(disconnect).toHaveBeenCalled();
  });
});

describe("IMAGE_SIZES", () => {
  it("exposes responsive presets", () => {
    expect(IMAGE_SIZES.hero.desktop).toBe(1600);
    expect(IMAGE_SIZES.teamCard.mobile).toBe(400);
    expect(IMAGE_SIZES.thumbnail.size).toBe(200);
  });
});
