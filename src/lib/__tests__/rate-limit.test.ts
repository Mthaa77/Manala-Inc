import { describe, it, expect, vi, afterEach } from "vitest";
import { rateLimit, getClientIp } from "@/lib/rate-limit";

afterEach(() => {
  vi.useRealTimers();
});

describe("rateLimit", () => {
  it("allows requests up to the max within the window", () => {
    const ip = `ip-${Math.random()}`;
    expect(rateLimit(ip, 3)).toBe(true);
    expect(rateLimit(ip, 3)).toBe(true);
    expect(rateLimit(ip, 3)).toBe(true);
  });

  it("blocks the request that exceeds the max", () => {
    const ip = `ip-${Math.random()}`;
    expect(rateLimit(ip, 2)).toBe(true);
    expect(rateLimit(ip, 2)).toBe(true);
    expect(rateLimit(ip, 2)).toBe(false);
  });

  it("tracks each IP independently", () => {
    const ipA = `a-${Math.random()}`;
    const ipB = `b-${Math.random()}`;
    expect(rateLimit(ipA, 1)).toBe(true);
    expect(rateLimit(ipA, 1)).toBe(false);
    expect(rateLimit(ipB, 1)).toBe(true);
  });

  it("allows again once old timestamps fall outside the window", () => {
    const ip = `ip-${Math.random()}`;
    const start = 1_000_000;
    vi.useFakeTimers();
    vi.setSystemTime(start);

    expect(rateLimit(ip, 2, 1000)).toBe(true);
    expect(rateLimit(ip, 2, 1000)).toBe(true);
    expect(rateLimit(ip, 2, 1000)).toBe(false);

    // Advance beyond the window so earlier timestamps expire.
    vi.setSystemTime(start + 2000);
    expect(rateLimit(ip, 2, 1000)).toBe(true);
  });
});

describe("getClientIp", () => {
  it("uses the first entry of x-forwarded-for", () => {
    const req = new Request("https://example.com", {
      headers: { "x-forwarded-for": "203.0.113.1, 70.41.3.18" },
    });
    expect(getClientIp(req)).toBe("203.0.113.1");
  });

  it("falls back to x-real-ip", () => {
    const req = new Request("https://example.com", {
      headers: { "x-real-ip": "198.51.100.7" },
    });
    expect(getClientIp(req)).toBe("198.51.100.7");
  });

  it('returns "unknown" when no IP headers are present', () => {
    const req = new Request("https://example.com");
    expect(getClientIp(req)).toBe("unknown");
  });
});
